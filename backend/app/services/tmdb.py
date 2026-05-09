import httpx
from app.core.config import settings
from fastapi import HTTPException

TMDB_BASE_URL = "https://api.themoviedb.org/3"

async def fetch_from_tmdb(endpoint: str, params: dict = None):
    if not params:
        params = {}
    params["api_key"] = settings.TMDB_API_KEY
    
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{TMDB_BASE_URL}{endpoint}", params=params)
        
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail="Error fetching data from TMDB")
        
        return response.json()

async def get_trending_movies(time_window: str = "week"):
    return await fetch_from_tmdb(f"/trending/movie/{time_window}")

async def search_movies(query: str, page: int = 1):
    return await fetch_from_tmdb("/search/movie", {"query": query, "page": page})

async def get_movie_details(movie_id: int):
    return await fetch_from_tmdb(f"/movie/{movie_id}")

async def get_movie_recommendations(movie_id: int):
    return await fetch_from_tmdb(f"/movie/{movie_id}/recommendations")

async def get_similar_movies(movie_id: int):
    return await fetch_from_tmdb(f"/movie/{movie_id}/similar")
