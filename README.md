# 🎬 AI-Powered Movie Recommendation System

![Movie Recommendation System Banner](https://via.placeholder.com/1200x400.png?text=Movie+Recommendation+System)

A complete, full-stack, production-ready Movie Recommendation platform built with React, FastAPI, PostgreSQL, and Machine Learning. Designed to solve the "what to watch" problem using Content-Based Filtering and the TMDB API.

## ✨ Features

- **Personalized Recommendations**: A hybrid recommendation engine combining cold-start fallbacks with Content-Based Filtering (TF-IDF & Cosine Similarity) based on your favorite movies.
- **Modern UI/UX**: A responsive, "minimalist glassmorphism" design built with React, Vite, and Tailwind CSS v4.
- **Robust Authentication**: Secure JWT-based user authentication.
- **User Dashboard**: Save movies to your Watchlist and Favorites.
- **Live Search**: Instantly query the TMDB database for real-time movie details.

## 🚀 Technology Stack

### Frontend
- **Framework**: React 18 (via Vite)
- **Styling**: Tailwind CSS v4 (Glassmorphism aesthetics)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **API Client**: Axios

### Backend & ML
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL (SQLAlchemy ORM)
- **Machine Learning**: `scikit-learn` (TF-IDF Vectorization, Cosine Similarity), `pandas`, `numpy`
- **Authentication**: JWT, passlib, bcrypt
- **External Data**: TMDB API Integration

### DevOps
- **Containerization**: Docker & Docker Compose
- **Web Server**: Nginx (Frontend delivery)

## 📦 Local Development

### Prerequisites
- Docker and Docker Compose
- TMDB API Key (Get one free at [themoviedb.org](https://www.themoviedb.org/documentation/api))

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/movie-rec-system.git
   cd movie-rec-system
   ```

2. **Set Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   TMDB_API_KEY=your_actual_tmdb_api_key_here
   ```

3. **Run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

4. **Access the Application**
   - Frontend Web App: `http://localhost`
   - Backend API Docs (Swagger): `http://localhost:8000/docs`

## 🧠 Recommendation Engine Architecture

The recommendation engine tackles two main scenarios:
1. **The Cold Start Problem**: When a new user signs up without any history, the system dynamically queries the TMDB API for the week's highest trending movies globally to guarantee immediate engagement.
2. **Content-Based Filtering**: As soon as a user adds movies to their "Favorites", the ML pipeline extracts textual metadata (Overviews and Genres). We convert this raw text into a mathematical space using `TfidfVectorizer` (Term Frequency-Inverse Document Frequency) and compute the `cosine_similarity` between the user's combined profile and real-time candidate pools.

## 🛠 Deployment Strategy
- **Frontend**: Designed to be deployed on **Vercel** or **Netlify** for edge delivery.
- **Backend**: Containerized FastAPI app, ideal for **Render**, **Railway**, or **AWS ECS**.
- **Database**: Managed PostgreSQL instance (e.g., Supabase, Neon, or Render).

---
*Developed for portfolio demonstration purposes.*
