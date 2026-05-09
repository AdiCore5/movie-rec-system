from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import auth, movies, recommendations
from app.database import engine, Base
# Import models to ensure tables are created
from app.models import user, movie

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Movie Recommendation API",
    description="Backend API for the Movie Recommendation System",
    version="1.0.0",
)

# Set up CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the frontend URL
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(movies.router, prefix="/api/movies", tags=["movies"])
app.include_router(recommendations.router, prefix="/api/recommendations", tags=["recommendations"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Movie Recommendation System API!"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
