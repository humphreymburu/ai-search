import { createSlice } from '@reduxjs/toolkit';

export const searchSlice = createSlice({
  name: 'search',
  initialState: {
    keywords: '',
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
