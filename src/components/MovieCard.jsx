import { useDispatch, useSelector } from 'react-redux'
import { addMovie, removeMovie } from '../store/watchlistSlice'
import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  const dispatch = useDispatch()
  const watchlist = useSelector(state => state.watchlist.movies)
  const isInWatchlist = watchlist.some(m => m.id === movie.id)

  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow hover:scale-105 transition-transform">
      <Link to={`/movie/${movie.id}`}>
        <img
          src={
            movie.poster_path
                ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                : `https://placehold.co/300x450/1f2937/FBBF24?text=${encodeURIComponent(movie.title)}`
            }
          alt={movie.title}
          className="w-full"
        />
      </Link>
      <div className="p-3">
        <h3 className="font-semibold text-sm dark:text-white truncate">{movie.title}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
          ⭐ {movie.vote_average?.toFixed(1)} | {movie.release_date?.slice(0, 4)}
        </p>
        <button
          onClick={() =>
            isInWatchlist
              ? dispatch(removeMovie(movie.id))
              : dispatch(addMovie(movie))
          }
          className={`w-full py-1 rounded text-sm font-semibold ${
            isInWatchlist
              ? 'bg-red-500 text-white'
              : 'bg-yellow-400 text-black'
          }`}
        >
          {isInWatchlist ? '❌ Remove' : '+ Watchlist'}
        </button>
      </div>
    </div>
  )
}

export default MovieCard