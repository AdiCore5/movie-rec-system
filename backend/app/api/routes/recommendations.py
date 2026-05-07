from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api import deps
from app.models.user import User
from app.models.movie import Favorite
from app.services import tmdb
from app.ml.recommend import get_content_based_recommendations

router = APIRouter()

@router.get("/")
async def get_recommendations(db: Session = Depends(deps.get_db), current_user: User = Depends(deps.get_current_user)):
    """
    Hybrid Recommendation Engine:
    1. Cold Start: If the user has no favorites, recommend trending movies + preferred genres.
    2. Content-Based: If the user has favorites, calculate TF-IDF Cosine Similarity against trending/popular movies.
    """
    favorites = db.query(Favorite).filter(Favorite.user_id == current_user.id).all()
    
    # Fetch trending movies as candidate pool
    trending_data = await tmdb.get_trending_movies("week")
    candidate_movies = trending_data.get("results", [])
    
    # Cold Start Problem handling
    if not favorites:
        # Simple fallback to trending
        return {"type": "cold_start", "results": candidate_movies[:10]}
        
    # Fetch details for favorites to get overviews and genres
    user_favorite_movies = []
    for fav in favorites[:5]: # limit to recent 5 for speed
        try:
            details = await tmdb.get_movie_details(fav.movie_id)
            user_favorite_movies.append(details)
        except Exception:
            continue
            
    # Apply Content-Based Filtering
    recommendations = get_content_based_recommendations(user_favorite_movies, candidate_movies, top_n=10)
    
    return {
        "type": "content_based", 
        "results": recommendations
    }
