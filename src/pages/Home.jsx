import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchPopularMovies, fetchMoviesBySearch, fetchGenres } from '../api/tmdb'
import MovieCard from '../components/MovieCard'

function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [movies, setMovies] = useState([])
  const [query, setQuery] = useState(searchParams.get('search') || '')
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('')
  const [sortBy, setSortBy] = useState('')
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)

  const page = Number(searchParams.get('page')) || 1

  useEffect(() => {
    fetchGenres().then(res => setGenres(res.data.genres))
  }, [])

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => {
      const fetcher = query
        ? fetchMoviesBySearch(query, page)
        : fetchPopularMovies(page)

      fetcher.then(res => {
        setMovies(res.data.results)
        setTotalPages(res.data.total_pages > 500 ? 500 : res.data.total_pages)
        setLoading(false)
      })
    }, 500)
    return () => clearTimeout(timer)
  }, [query, page])

  const handleSearch = (e) => {
    const value = e.target.value
    setQuery(value)
    setSearchParams(value ? { search: value, page: 1 } : { page: 1 })
  }

  const handlePageChange = (newPage) => {
    setSearchParams(query ? { search: query, page: newPage } : { page: newPage })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const filteredMovies = movies
    .filter(m => selectedGenre ? m.genre_ids.includes(Number(selectedGenre)) : true)
    .sort((a, b) => {
      if (sortBy === 'rating') return b.vote_average - a.vote_average
      if (sortBy === 'year') return b.release_date?.localeCompare(a.release_date)
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return 0
    })

  return (
    <div className="p-6">
      {/* Search & Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="🔍 Search movies..."
          value={query}
          onChange={handleSearch}
          className="border rounded px-4 py-2 flex-1 min-w-[200px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
        />
        <select
          value={selectedGenre}
          onChange={e => setSelectedGenre(e.target.value)}
          className="border rounded px-3 py-2 dark:bg-gray-800 dark:text-white dark:border-gray-600"
        >
          <option value="">All Genres</option>
          {genres.map(g => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="border rounded px-3 py-2 dark:bg-gray-800 dark:text-white dark:border-gray-600"
        >
          <option value="">Sort By</option>
          <option value="rating">⭐ Rating</option>
          <option value="year">📅 Year</option>
          <option value="title">🔤 Title</option>
        </select>
      </div>

      {/* Movie Grid */}
      {loading ? (
        <p className="text-center text-gray-500">Loading movies...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={() => handlePageChange(1)}
          disabled={page === 1}
          className="bg-gray-300 dark:bg-gray-700 dark:text-white px-3 py-2 rounded disabled:opacity-40"
        >
          «
        </button>
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          className="bg-gray-300 dark:bg-gray-700 dark:text-white px-4 py-2 rounded disabled:opacity-40"
        >
          ← Prev
        </button>
        <span className="dark:text-white font-semibold">Page {page} of {totalPages}</span>
        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
          className="bg-gray-300 dark:bg-gray-700 dark:text-white px-4 py-2 rounded disabled:opacity-40"
        >
          Next →
        </button>
        <button
          onClick={() => handlePageChange(totalPages)}
          disabled={page === totalPages}
          className="bg-gray-300 dark:bg-gray-700 dark:text-white px-3 py-2 rounded disabled:opacity-40"
        >
          »
        </button>
      </div>
    </div>
  )
}

export default Home