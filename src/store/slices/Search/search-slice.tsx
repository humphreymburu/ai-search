import {createSlice} from '@reduxjs/toolkit';

export type SearchSliceState = {
  keywords: string;
  langcode: string;
  category: string[];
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
    category: [],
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
      const { category: currentCategories } = state;

      // Add items to array
      state.category = [...currentCategories, ...[action.payload]];
    },
    unsetContentCategory: (state, action) => {
      const { category: currentCategories } = state;

      // Find the value in the array and remove
      state.category = currentCategories.filter((category) => {
        return category !== action.payload
      });
    }
  },
});

export const {
  setKeyword,
  setPaginationPayload,
  setContentCategory,
    unsetContentCategory,
} = searchSlice.actions;

export default searchSlice.reducer;
