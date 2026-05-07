import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';
import { Star, Heart, Bookmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchData = async () => {
      try {
        const [favRes, watchRes] = await Promise.all([
          client.get('/movies/favorites'),
          client.get('/movies/watchlist')
        ]);
        setFavorites(favRes.data);
        setWatchlist(watchRes.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [isAuthenticated]);

  const renderMovieGrid = (movies: any[], title: string, icon: React.ReactNode) => (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
        {icon} {title}
      </h2>
      {movies.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map(movie => (
            <Link to={`/movie/${movie.id}`} key={movie.id} className="glass-card flex flex-col overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="aspect-[2/3] relative bg-white/5">
                {movie.poster_path ? (
                  <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">No Image</div>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <h3 className="font-semibold line-clamp-1">{movie.title}</h3>
                <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
                  <span>{movie.release_date?.substring(0, 4)}</span>
                  <span className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    {movie.vote_average?.toFixed(1)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="p-8 text-center border border-white/10 rounded-xl bg-white/5">
          <p className="text-gray-400">No movies found in this list yet.</p>
        </div>
      )}
    </section>
  );

  if (!isAuthenticated) return <div className="text-center py-20 text-xl text-red-400">Please login to view your dashboard.</div>;
  if (loading) return <div className="text-center py-20 animate-pulse text-xl">Loading your lists...</div>;

  return (
    <div className="space-y-8">
      <div className="pb-8 border-b border-white/10">
        <h1 className="text-4xl font-bold text-primary">Your Dashboard</h1>
        <p className="text-gray-400 mt-2">Manage your favorite movies and watchlist.</p>
      </div>

      {renderMovieGrid(favorites, "Favorites", <Heart className="w-6 h-6 text-red-500 fill-current" />)}
      {renderMovieGrid(watchlist, "Watchlist", <Bookmark className="w-6 h-6 text-blue-500 fill-current" />)}
    </div>
  );
}
