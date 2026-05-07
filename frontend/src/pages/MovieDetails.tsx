import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import client from '../api/client';
import { Star, Clock, Calendar, Heart, Bookmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await client.get(`/movies/${id}/details`);
        setMovie(res.data);
      } catch (error) {
        console.error("Failed to fetch movie details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  const handleAction = async (action: 'favorites' | 'watchlist') => {
    if (!isAuthenticated) return alert("Please login to save movies.");
    try {
      await client.post(`/movies/${action}`, { movie_id: parseInt(id!) });
      alert(`Added to ${action}!`);
    } catch (error: any) {
      alert(error.response?.data?.detail || `Failed to add to ${action}`);
    }
  };

  if (loading) return <div className="text-center py-20 text-xl animate-pulse">Loading movie details...</div>;
  if (!movie) return <div className="text-center py-20 text-xl text-red-400">Movie not found</div>;

  return (
    <div className="glass-card overflow-hidden">
      <div 
        className="h-96 w-full bg-cover bg-center relative"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent"></div>
      </div>
      
      <div className="px-8 pb-8 -mt-32 relative z-10 flex flex-col md:flex-row gap-8">
        <img 
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
          alt={movie.title}
          className="w-64 rounded-xl shadow-2xl border border-white/10"
        />
        
        <div className="flex-1 mt-auto">
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <p className="text-xl text-gray-300 italic mb-4">{movie.tagline}</p>
          
          <div className="flex flex-wrap gap-4 mb-6 text-sm">
            <div className="flex items-center gap-1 text-yellow-500 bg-yellow-500/10 px-3 py-1 rounded-full">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-bold">{movie.vote_average?.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-300 bg-white/5 px-3 py-1 rounded-full border border-white/10">
              <Clock className="w-4 h-4" />
              <span>{movie.runtime} min</span>
            </div>
            <div className="flex items-center gap-1 text-gray-300 bg-white/5 px-3 py-1 rounded-full border border-white/10">
              <Calendar className="w-4 h-4" />
              <span>{movie.release_date}</span>
            </div>
          </div>
          
          <div className="mb-6 flex gap-4">
            <button 
              onClick={() => handleAction('favorites')}
              className="flex items-center gap-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 px-4 py-2 rounded-full font-medium transition-colors border border-red-500/30"
            >
              <Heart className="w-5 h-5" /> Favorite
            </button>
            <button 
              onClick={() => handleAction('watchlist')}
              className="flex items-center gap-2 bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 px-4 py-2 rounded-full font-medium transition-colors border border-blue-500/30"
            >
              <Bookmark className="w-5 h-5" /> Watchlist
            </button>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Overview</h3>
            <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
          </div>
          
          <div className="flex gap-2">
            {movie.genres?.map((g: any) => (
              <span key={g.id} className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full border border-primary/30">
                {g.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
