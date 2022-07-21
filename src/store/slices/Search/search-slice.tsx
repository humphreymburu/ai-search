import {createSlice} from '@reduxjs/toolkit';
import {QueryFilter} from "@unep/utils/types/query-parameter.type";

export type SearchSliceState = {
  keywords: string;
  langcode: string;
  type: string;
  story_type: string;
  resource_type: string;
  countries: string[];
  topics: string[];
  title: string[];
  index: string;
  regions: string[];
  tags: string[];
  filter: QueryFilter,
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
    message: '',
    type: '',
    langcode: "en",
    resource_type: '',
    story_type: '',
    topics: [],
    title: [],
    tags: [],
    index: '',
    regions: [],
    countries: [],
    filter: {
      name: 'All'
    },
    pagination: {
      offset: 0,
      limit: 25,
      total: 0
    }
  } as SearchSliceState,
  reducers: {
    setKeyword: (state, action) => {
      state.keywords = action.payload;
    },
    setLangcode: (state, action) => {
      state.langcode = action.payload;
    },

    setResourcesContent: (state, action) => {
      state.index = action.payload;
    },
    setPaginationPayload: (state, action) => {
      const pagination = state.pagination;

      const obj = {...pagination, ...action.payload}

      state.pagination = obj;
    },
    setStoryType: (state, action) => {
      state.story_type = action.payload;
    },
    setResourceType: (state, action) => {
      state.resource_type = action.payload;
    },
    setTitle: (state, action) => {
      const { title: currentTitles } = state;

      // Add items to array
      state.title = [...currentTitles, ...[action.payload]];
    },
    unsetTitle: (state, action) => {
      const { title: currentTitles } = state;

      // Find the value in the array and remove
      state.title = currentTitles.filter((titles) => {
        return titles !== action.payload
      });
    }
  },

});

export const {
  setKeyword,
  setLangcode,
  setPaginationPayload,
  setStoryType,
  setResourceType,
  setTitle,
  unsetTitle,
} = searchSlice.actions;

export default searchSlice.reducer;
