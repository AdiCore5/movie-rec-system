from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def get_content_based_recommendations(user_favorites: list[dict], candidate_movies: list[dict], top_n: int = 5):
    """
    Generates recommendations using Content-Based Filtering with TF-IDF and Cosine Similarity.
    
    1. We combine the 'overview' and 'genres' of each movie into a single text document.
    2. We use TF-IDF to vectorize these documents.
    3. We calculate the Cosine Similarity between the user's favorites and the candidate movies.
    """
    if not user_favorites or not candidate_movies:
        return []
        
    # Prepare documents
    def create_soup(movie):
        genres = " ".join([g['name'] for g in movie.get('genres', [])]) if isinstance(movie.get('genres'), list) else ""
        return f"{movie.get('title', '')} {genres} {movie.get('overview', '')}"

    user_docs = [create_soup(m) for m in user_favorites]
    candidate_docs = [create_soup(m) for m in candidate_movies]
    
    # TF-IDF Vectorization
    vectorizer = TfidfVectorizer(stop_words='english')
    
    # Fit on all documents to ensure same feature space
    all_docs = user_docs + candidate_docs
    tfidf_matrix = vectorizer.fit_transform(all_docs)
    
    user_tfidf = tfidf_matrix[:len(user_docs)]
    candidate_tfidf = tfidf_matrix[len(user_docs):]
    
    # Calculate cosine similarity
    similarity_scores = cosine_similarity(user_tfidf, candidate_tfidf)
    
    # Average the similarity scores across all user favorite movies
    avg_scores = similarity_scores.mean(axis=0)
    
    # Rank candidates
    ranked_indices = avg_scores.argsort()[::-1]
    
    recommendations = []
    for idx in ranked_indices[:top_n]:
        rec = candidate_movies[idx].copy()
        rec['similarity_score'] = round(avg_scores[idx], 4)
        recommendations.append(rec)
        
    return recommendations
