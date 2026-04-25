import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { useSelector } from 'react-redux'
import store from './store/store'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Watchlist from './pages/Watchlist'
import Dashboard from './pages/Dashboard'
import MovieDetail from './pages/MovieDetail'

function AppContent() {
  const darkMode = useSelector(state => state.watchlist.darkMode)

  return (
    <div className={darkMode ? 'dark' : 'light'}>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
        </Routes>
      </div>
    </div>
  )
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </Provider>
  )
}

export default App