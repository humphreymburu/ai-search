import {createSlice} from '@reduxjs/toolkit';
import Regions from '@unep/components/Search/Facets/Regions';

export type SearchSliceState = {
  keywords: string;
  langcode: string;
  type: string;
  category: string[];
  resourceType: string[];
  countries: string[];
  topics: string[];
  title: string[];
  regions: string[];
  tags: string[];
  pagination: {
    offset: number;
    limit: number;
    total?: number
  },
  pageSize: number;
}

export const searchSlice = createSlice({
  name: 'search',
  initialState: {
    keywords: '',
    pageSize: 3,
    message: '',
    type: '',
    langcode: "en",
    category: [],
    resourceType: [],
    topics: [],
    title: [],
    tags: [],
    regions: [],
    countries: [],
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
    setResources: (state, action) => {
            // Add items to array
      state.type= action.payload;

      //console.log("checki", state.type)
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
    },
    setContentTag: (state, action) => {
      const { tags: currentTags } = state;

      // Add items to array
      state.tags = [...currentTags, ...[action.payload]];
    },
    unsetContentTag: (state, action) => {
      const { tags: currentTags } = state;

      // Find the value in the array and remove
      state.tags = currentTags.filter((tags) => {
        return tags !== action.payload
      });
    },
    setContentCountry: (state, action) => {
      const { countries: currentCountries } = state;

      // Add items to array
      state.countries = [...currentCountries, ...[action.payload]];
    },
    unsetContentCountry: (state, action) => {
      const { countries: currentCountries } = state;

      // Find the value in the array and remove
      state.countries = currentCountries.filter((countries) => {
        return countries !== action.payload
      });
    },
    setContentRegion: (state, action) => {
      const { regions: currentRegions } = state;

      // Add items to array
      state.regions = [...currentRegions, ...[action.payload]];
    },
    unsetContentRegion: (state, action) => {
      const { regions: currentRegions } = state;

      // Find the value in the array and remove
      state.regions = currentRegions.filter((regions) => {
        return regions !== action.payload
      });
    },

    setTitle: (state, action) => {
      const { title: currentTitles } = state;

      // Add items to array
      state.title = [...currentTitles, ...[action.payload]];
    },
    setPageSize: (state, action) => {
      state.pageSize = action.payload + 22;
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
  setContentCategory,
  unsetContentCategory,
  setResources,
  setPageSize,
  setResourceType,
  unsetResourceType,
  setContentTopic,
  unsetContentTopic,
  setContentTag,
  unsetContentTag,
  setContentCountry,
  unsetContentCountry,
  setContentRegion,
  unsetContentRegion,
  setTitle,
  unsetTitle
} = searchSlice.actions;

export default searchSlice.reducer;
