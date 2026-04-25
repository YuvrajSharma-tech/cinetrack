import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleDarkMode } from '../store/watchlistSlice'

function Navbar() {
  const dispatch = useDispatch()
  const darkMode = useSelector(state => state.watchlist.darkMode)

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">🎬 CineTrack</Link>
      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-yellow-400">Home</Link>
        <Link to="/watchlist" className="hover:text-yellow-400">Watchlist</Link>
        <Link to="/dashboard" className="hover:text-yellow-400">Dashboard</Link>
        <button
          onClick={() => dispatch(toggleDarkMode())}
          className="bg-yellow-400 text-black px-3 py-1 rounded font-semibold"
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  )
}

export default Navbar