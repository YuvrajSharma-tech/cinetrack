import { useSelector, useDispatch } from 'react-redux'
import { removeMovie } from '../store/watchlistSlice'

function Watchlist() {
  const movies = useSelector(state => state.watchlist.movies)
  const dispatch = useDispatch()

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">🎞️ My Watchlist</h2>
      {movies.length === 0 ? (
        <p className="text-gray-500 text-center mt-20">No movies added yet. Go explore! 🎬</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {movies.map(movie => (
            <div key={movie.id} className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow">
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                className="w-full"
              />
              <div className="p-3">
                <h3 className="font-semibold text-sm dark:text-white truncate">{movie.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  ⭐ {movie.vote_average?.toFixed(1)}
                </p>
                <button
                  onClick={() => dispatch(removeMovie(movie.id))}
                  className="w-full py-1 rounded text-sm font-semibold bg-red-500 text-white"
                >
                  ❌ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Watchlist