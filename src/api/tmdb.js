import axios from 'axios'

const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
})

export const fetchPopularMovies = (page = 1) =>
  tmdb.get(`/movie/popular?page=${page}`)

export const fetchMoviesBySearch = (query, page = 1) =>
  tmdb.get(`/search/movie?query=${query}&page=${page}`)

export const fetchGenres = () =>
  tmdb.get('/genre/movie/list')

export const fetchMovieDetails = (id) =>
  tmdb.get(`/movie/${id}`)

export default tmdb