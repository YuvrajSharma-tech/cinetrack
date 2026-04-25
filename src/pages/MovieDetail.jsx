import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchMovieDetails } from '../api/tmdb'
import { useDispatch, useSelector } from 'react-redux'
import { addMovie, removeMovie } from '../store/watchlistSlice'

function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const dispatch = useDispatch()
  const watchlist = useSelector(state => state.watchlist.movies)
  const isInWatchlist = watchlist.some(m => m.id === Number(id))

  useEffect(() => {
    fetchMovieDetails(id).then(res => setMovie(res.data))
  }, [id])

  if (!movie) return <p className="text-center mt-20 dark:text-white">Loading...</p>

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          alt={movie.title}
          className="rounded-lg w-64 mx-auto md:mx-0"
        />
        <div>
          <h1 className="text-3xl font-bold dark:text-white mb-2">{movie.title}</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-1">
            📅 {movie.release_date} | ⭐ {movie.vote_average?.toFixed(1)} | 🕐 {movie.runtime} min
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genres?.map(g => (
              <span key={g.id} className="bg-yellow-400 text-black text-xs px-2 py-1 rounded-full">
                {g.name}
              </span>
            ))}
          </div>
          <p className="text-gray-700 dark:text-gray-300 mb-6">{movie.overview}</p>
          <button
            onClick={() =>
              isInWatchlist
                ? dispatch(removeMovie(movie.id))
                : dispatch(addMovie(movie))
            }
            className={`px-6 py-2 rounded font-semibold ${
              isInWatchlist ? 'bg-red-500 text-white' : 'bg-yellow-400 text-black'
            }`}
          >
            {isInWatchlist ? '❌ Remove from Watchlist' : '+ Add to Watchlist'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default MovieDetail