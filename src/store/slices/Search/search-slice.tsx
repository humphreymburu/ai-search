import { createSlice } from '@reduxjs/toolkit';

export type SearchSliceState = {
  keywords: string
}

export const searchSlice = createSlice({
  name: 'search',
  initialState: {
    keywords: '',
    langcode: "en",
    pagination: {
      offset: 0,
      limit: 25,
      total: null
    },
  } as SearchSliceState,
  reducers: {
    setKeyword: (state, action) => {
      state.keywords = action.payload;
    },
    setPaginationPayload: (state, action) => {
      const pagination = state.pagination;

      const obj = {...pagination, ...action.payload}
      state.pagination = obj;
    }
  },
});

export const {
  setKeyword,
  setPaginationPayload,
} = searchSlice.actions;

export default searchSlice.reducer;
