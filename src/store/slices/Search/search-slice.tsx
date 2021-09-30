import { createSlice } from '@reduxjs/toolkit';

export type SearchSliceState = {
  keywords: string;
  langcode: string;
  category: string;
  pagination: {
    offset: number;
    limit: number;
    total?: number
  }
}

export const searchSlice = createSlice({
  name: 'search',
  initialState: {
    keywords: '',
    langcode: "en",
    category: '',
    pagination: {
      offset: 0,
      limit: 25,
      total: 0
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
    },
    setContentCategory: (state, action) => {
      state.category = action.payload;
    }
  },
});

export const {
  setKeyword,
  setPaginationPayload,
  setContentCategory,
} = searchSlice.actions;

export default searchSlice.reducer;
