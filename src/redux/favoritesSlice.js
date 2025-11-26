import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favorites: [], 
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      const student = action.payload;
      const isDuplicate = state.favorites.some(fav => fav.id === student.id);
      
      if (!isDuplicate) {
        state.favorites.push(student);
      }
    },
    
    removeFavorite: (state, action) => {
      const studentId = action.payload; 
      state.favorites = state.favorites.filter(
        (student) => student.id !== studentId
      );
    },
    
    clearFavorites: (state) => {
      state.favorites = [];
    },
  },
});

export const { addFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions;

export default favoritesSlice.reducer;