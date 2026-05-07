import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Star } from 'lucide-react';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  release_date: string;
  similarity_score?: number;
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        if (isAuthenticated) {
          const res = await client.get('/recommendations/');
          setMovies(res.data.results);
        } else {
          const res = await client.get('/movies/trending');
          setMovies(res.data.results);
        }
      } catch (error) {
        console.error("Failed to fetch movies", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [isAuthenticated]);

  return (
    <div className="space-y-8">
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          {isAuthenticated ? "Your Personalized Picks" : "Discover Your Next Favorite Movie"}
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          {isAuthenticated 
            ? "Powered by advanced machine learning algorithms tailored to your taste." 
            : "Sign in to get personalized recommendations based on what you love."}
        </p>
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          {isAuthenticated ? "Recommended for You" : "Trending Now"}
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {loading ? (
            // Skeletons
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
              <div key={i} className="glass-card aspect-[2/3] animate-pulse"></div>
            ))
          ) : (
            movies.map(movie => (
              <Link to={`/movie/${movie.id}`} key={movie.id} className="glass-card flex flex-col overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="aspect-[2/3] relative bg-white/5">
                  {movie.poster_path ? (
                    <img 
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">No Image</div>
                  )}
                  {movie.similarity_score && (
                    <div className="absolute top-2 right-2 bg-primary/90 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded">
                      {Math.round(movie.similarity_score * 100)}% Match
                    </div>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h3 className="font-semibold line-clamp-1" title={movie.title}>{movie.title}</h3>
                  <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
                    <span>{movie.release_date?.substring(0, 4)}</span>
                    <span className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      {movie.vote_average?.toFixed(1)}
                    </span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
