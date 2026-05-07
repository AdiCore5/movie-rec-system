import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import client from '../api/client';
import { Star } from 'lucide-react';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSearch = async () => {
      if (!query) return;
      setLoading(true);
      try {
        const res = await client.get(`/movies/search?query=${encodeURIComponent(query)}`);
        setMovies(res.data.results);
      } catch (error) {
        console.error("Failed to search movies", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSearch();
  }, [query]);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Search Results for "{query}"</h1>
      
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
            <div key={i} className="glass-card aspect-[2/3]"></div>
          ))}
        </div>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map(movie => (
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
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No movies found matching your criteria.</p>
      )}
    </div>
  );
}
