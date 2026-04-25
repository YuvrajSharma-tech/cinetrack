import { createSlice } from '@reduxjs/toolkit'

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: {
    movies: [],
    darkMode: true,
  },
  reducers: {
    addMovie: (state, action) => {
      const exists = state.movies.find(m => m.id === action.payload.id)
      if (!exists) {
        state.movies.push(action.payload)
      }
    },
    removeMovie: (state, action) => {
      state.movies = state.movies.filter(m => m.id !== action.payload)
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
    },
  },
})

export const { addMovie, removeMovie, toggleDarkMode } = watchlistSlice.actions
export default watchlistSlice.reducer