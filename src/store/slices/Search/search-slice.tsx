import {createSlice} from '@reduxjs/toolkit';

export type SearchSliceState = {
  keywords: string;
  langcode: string;
  category: string[];
  resourceType: string[];
  topics: string[];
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
    resourceType: [],
    topics: [],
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
    },
    setResourceType: (state, action) => {
      const { resourceType: currentTypes } = state;

      // Add items to array
      state.resourceType = [...currentTypes, ...[action.payload]];
    },
    unsetResourceType: (state, action) => {
      const { resourceType: currentTypes } = state;

      // Find the value in the array and remove
      state.resourceType = currentTypes.filter((type) => {
        return type !== action.payload
      });
    },
    setContentTopic: (state, action) => {
      const { topics: currentTopics } = state;

      // Add items to array
      state.topics = [...currentTopics, ...[action.payload]];
    },
    unsetContentTopic: (state, action) => {
      const { topics: currentTopics } = state;

      // Find the value in the array and remove
      state.topics = currentTopics.filter((topic) => {
        return topic !== action.payload
      });
    }
  },
});

export const {
  setKeyword,
  setPaginationPayload,
  setContentCategory,
  unsetContentCategory,
  setResourceType,
  unsetResourceType,
  setContentTopic,
  unsetContentTopic,
} = searchSlice.actions;

export default searchSlice.reducer;
