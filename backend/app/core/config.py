import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Movie Recommendation API"
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/movie_rec")
    SECRET_KEY: str = os.getenv("SECRET_KEY", "supersecretkeythatyoushouldchange")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    TMDB_API_KEY: str = os.getenv("TMDB_API_KEY", "")

    class Config:
        env_file = ".env"

settings = Settings()
