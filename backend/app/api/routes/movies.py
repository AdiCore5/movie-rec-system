from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.api import deps
from app.models.user import User
from app.models.movie import Watchlist, Favorite, Rating
from app.schemas.movie import (
    WatchlistCreate, WatchlistResponse,
    FavoriteCreate, FavoriteResponse,
    RatingCreate, RatingResponse
)
from app.services import tmdb

router = APIRouter()

# TMDB Proxy Routes
@router.get("/trending")
async def get_trending():
    return await tmdb.get_trending_movies()

@router.get("/search")
async def search(query: str, page: int = 1):
    return await tmdb.search_movies(query, page)

@router.get("/{movie_id}/details")
async def get_details(movie_id: int):
    return await tmdb.get_movie_details(movie_id)

@router.get("/{movie_id}/recommendations")
async def get_movie_recommendations(movie_id: int):
    return await tmdb.get_movie_recommendations(movie_id)

@router.get("/{movie_id}/similar")
async def get_similar_movies(movie_id: int):
    return await tmdb.get_similar_movies(movie_id)

# User Engagement Routes
@router.post("/watchlist", response_model=WatchlistResponse)
def add_to_watchlist(
    item: WatchlistCreate, 
    db: Session = Depends(deps.get_db), 
    current_user: User = Depends(deps.get_current_user)
):
    existing = db.query(Watchlist).filter(
        Watchlist.user_id == current_user.id, 
        Watchlist.movie_id == item.movie_id
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Movie already in watchlist")
    
    db_item = Watchlist(user_id=current_user.id, movie_id=item.movie_id)
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/watchlist/{movie_id}")
def remove_from_watchlist(
    movie_id: int, 
    db: Session = Depends(deps.get_db), 
    current_user: User = Depends(deps.get_current_user)
):
    existing = db.query(Watchlist).filter(
        Watchlist.user_id == current_user.id, 
        Watchlist.movie_id == movie_id
    ).first()
    if not existing:
        raise HTTPException(status_code=404, detail="Movie not in watchlist")
    
    db.delete(existing)
    db.commit()
    return {"message": "Removed from watchlist"}

@router.get("/watchlist/contains/{movie_id}")
def check_watchlist(
    movie_id: int, 
    db: Session = Depends(deps.get_db), 
    current_user: User = Depends(deps.get_current_user)
):
    existing = db.query(Watchlist).filter(
        Watchlist.user_id == current_user.id, 
        Watchlist.movie_id == movie_id
    ).first()
    return {"contains": existing is not None}

@router.post("/favorites", response_model=FavoriteResponse)
def add_to_favorites(
    item: FavoriteCreate, 
    db: Session = Depends(deps.get_db), 
    current_user: User = Depends(deps.get_current_user)
):
    existing = db.query(Favorite).filter(
        Favorite.user_id == current_user.id, 
        Favorite.movie_id == item.movie_id
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Movie already in favorites")
    
    db_item = Favorite(user_id=current_user.id, movie_id=item.movie_id)
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/favorites/{movie_id}")
def remove_from_favorites(
    movie_id: int, 
    db: Session = Depends(deps.get_db), 
    current_user: User = Depends(deps.get_current_user)
):
    existing = db.query(Favorite).filter(
        Favorite.user_id == current_user.id, 
        Favorite.movie_id == movie_id
    ).first()
    if not existing:
        raise HTTPException(status_code=404, detail="Movie not in favorites")
    
    db.delete(existing)
    db.commit()
    return {"message": "Removed from favorites"}

@router.get("/favorites/contains/{movie_id}")
def check_favorite(
    movie_id: int, 
    db: Session = Depends(deps.get_db), 
    current_user: User = Depends(deps.get_current_user)
):
    existing = db.query(Favorite).filter(
        Favorite.user_id == current_user.id, 
        Favorite.movie_id == movie_id
    ).first()
    return {"contains": existing is not None}

@router.post("/ratings", response_model=RatingResponse)
def add_rating(
    item: RatingCreate, 
    db: Session = Depends(deps.get_db), 
    current_user: User = Depends(deps.get_current_user)
):
    existing = db.query(Rating).filter(
        Rating.user_id == current_user.id, 
        Rating.movie_id == item.movie_id
    ).first()
    
    if existing:
        existing.rating = item.rating
        existing.review_text = item.review_text
        db.commit()
        db.refresh(existing)
        return existing
        
    db_item = Rating(
        user_id=current_user.id, 
        movie_id=item.movie_id, 
        rating=item.rating, 
        review_text=item.review_text
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.get("/watchlist")
async def get_watchlist(db: Session = Depends(deps.get_db), current_user: User = Depends(deps.get_current_user)):
    items = db.query(Watchlist).filter(Watchlist.user_id == current_user.id).all()
    results = []
    for item in items:
        try:
            details = await tmdb.get_movie_details(item.movie_id)
            results.append(details)
        except Exception:
            continue
    return results

@router.get("/favorites")
async def get_favorites(db: Session = Depends(deps.get_db), current_user: User = Depends(deps.get_current_user)):
    items = db.query(Favorite).filter(Favorite.user_id == current_user.id).all()
    results = []
    for item in items:
        try:
            details = await tmdb.get_movie_details(item.movie_id)
            results.append(details)
        except Exception:
            continue
    return results
