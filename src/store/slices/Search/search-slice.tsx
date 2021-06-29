import { createSlice } from '@reduxjs/toolkit';

export const searchSlice = createSlice({
  name: 'search',
  initialState: {
    keywords: '',
    langcode: "en",
    pagination: {
      offset: 0
    }
  },
  reducers: {
    setKeyword: (state, action) => {
      state.keywords = action.payload;
    },
  },
});

export const {
  setKeyword,
} = searchSlice.actions;

export default searchSlice.reducer;
