from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class WatchlistCreate(BaseModel):
    movie_id: int

class WatchlistResponse(WatchlistCreate):
    id: int
    user_id: int
    added_at: datetime
    class Config:
        from_attributes = True

class FavoriteCreate(BaseModel):
    movie_id: int

class FavoriteResponse(FavoriteCreate):
    id: int
    user_id: int
    added_at: datetime
    class Config:
        from_attributes = True

class RatingCreate(BaseModel):
    movie_id: int
    rating: float
    review_text: Optional[str] = None

class RatingResponse(RatingCreate):
    id: int
    user_id: int
    created_at: datetime
    class Config:
        from_attributes = True
