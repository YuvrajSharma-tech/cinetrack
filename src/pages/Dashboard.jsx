import { useSelector } from 'react-redux'
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts'

const COLORS = ['#FBBF24', '#60A5FA', '#34D399', '#F87171', '#A78BFA', '#FB923C']

function Dashboard() {
  const movies = useSelector(state => state.watchlist.movies)

  const genreCount = {}
  movies.forEach(movie => {
    movie.genres?.forEach(g => {
      genreCount[g.name] = (genreCount[g.name] || 0) + 1
    })
  })

  const genreData = Object.entries(genreCount).map(([name, value]) => ({ name, value }))

  const ratingData = movies.map(m => ({
    name: m.title.slice(0, 15),
    rating: Number(m.vote_average?.toFixed(1)),
  }))

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">📊 Dashboard</h2>

      {movies.length === 0 ? (
        <p className="text-gray-500 text-center mt-20">Add movies to your watchlist to see stats! 🎬</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Stats */}
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
            <h3 className="font-semibold mb-2 dark:text-white">📈 Quick Stats</h3>
            <p className="dark:text-gray-300">Total Movies: <strong>{movies.length}</strong></p>
            <p className="dark:text-gray-300">
              Avg Rating: <strong>
                {(movies.reduce((sum, m) => sum + m.vote_average, 0) / movies.length).toFixed(1)}
              </strong>
            </p>
          </div>

          {/* Pie Chart */}
          {genreData.length > 0 && (
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
              <h3 className="font-semibold mb-2 dark:text-white">🎭 Genre Breakdown</h3>
              <PieChart width={300} height={250}>
                <Pie data={genreData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                  {genreData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </div>
          )}

          {/* Bar Chart */}
          {ratingData.length > 0 && (
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 col-span-1 md:col-span-2">
              <h3 className="font-semibold mb-2 dark:text-white">⭐ Ratings</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={ratingData}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Bar dataKey="rating" fill="#FBBF24" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Dashboard