import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date?: string;
  vote_average?: number;
}

interface MovieCarouselProps {
  movies: Movie[];
  title: string;
}

export default function MovieCarousel({ movies, title }: MovieCarouselProps) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold mb-6 border-l-4 border-primary pl-4">{title}</h2>
      
      <div className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory hide-scrollbar">
        {movies.map(movie => (
          <Link 
            to={`/movie/${movie.id}`} 
            key={movie.id} 
            className="snap-start flex-none w-40 md:w-48 lg:w-56 glass-card flex flex-col overflow-hidden group hover:scale-105 hover:z-10 transition-transform duration-300 relative"
          >
            <div className="aspect-[2/3] relative bg-white/5">
              {movie.poster_path ? (
                <img 
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                  alt={movie.title} 
                  loading="lazy"
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500 text-sm text-center p-2">No Image</div>
              )}
            </div>
            
            {/* Hover overlay with details */}
            <div className="absolute inset-0 bg-black/80 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="font-semibold text-white line-clamp-2 text-sm md:text-base">{movie.title}</h3>
              <div className="flex justify-between items-center mt-2 text-xs md:text-sm text-gray-300">
                <span>{movie.release_date?.substring(0, 4)}</span>
                <span className="flex items-center gap-1 text-yellow-500 font-medium">
                  <Star className="w-3 h-3 fill-current" />
                  {movie.vote_average?.toFixed(1)}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
