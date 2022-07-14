import {createSlice} from '@reduxjs/toolkit';
import Regions from '@unep/components/Search/Facets/Regions';


export type SearchSliceState = {
  keywords: string;
  langcode: string;
  type: string;
  category: string[];
  storyType: String[];
  postType: String[];
  reportType: string[];
  resourceType: string[],
  countries: string[];
  topics: string[];
  title: string[];
  index: string;
  regions: string[];
  tags: string[];
  pagination: {
    offset: number;
    limit: number;
    total?: number
  },
  pageSize: number;
  status: string;
  error: any;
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
    reportType: [],
    storyType: [],
    postType: [],
    topics: [],
    title: [],
    tags: [],
    index: '',
    regions: [],
    countries: [],
    pagination: {
      offset: 0,
      limit: 25,
      total: 0
    },
    status: 'idle',
    error: null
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
    setReportType: (state, action) => {
      const { reportType: currentReportTypes } = state;

      // Add items to array
      state.reportType = [...currentReportTypes, ...[action.payload]];
    },
    unsetReportType: (state, action) => {
      const { reportType: currentReportTypes } = state;

      // Find the value in the array and remove
      state.reportType = currentReportTypes.filter((reportType) => {
        return reportType !== action.payload
      });
    },
    setStoryType: (state, action) => {
      const { storyType: currentStoryTypes } = state;

      // Add items to array
      state.storyType = [...currentStoryTypes, ...[action.payload]];
    },
    unsetStoryType: (state, action) => {
      const { storyType: currentStoryTypes } = state;

      // Find the value in the array and remove
      state.storyType = currentStoryTypes.filter((storyType) => {
        return storyType !== action.payload
      });
    },

    setPostType: (state, action) => {
      const { postType: currentPostTypes } = state;

      // Add items to array
      state.postType = [...currentPostTypes, ...[action.payload]];
    },
    unsetPostType: (state, action) => {
      const { postType: currentPostTypes } = state;

      // Find the value in the array and remove
      state.postType = currentPostTypes.filter((postType) => {
        return postType !== action.payload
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
    },
    setContentTag: (state, action) => {
      const { tags: currentTags } = state;
    
      // Add items to array
      state.tags = [...[action.payload]];
    },
    unsetContentTag: (state, action) => {
      const { tags: currentTags } = state;

      // Find the value in the array and remove
      state.tags =  [...action.payload];

    },
    setContentCountry: (state, action) => {
      const { countries: currentCountries } = state;

      // Add items to array
      state.countries = [...[action.payload]];
    },
    unsetContentCountry: (state, action) => {
      const { countries: currentCountries } = state;

      // Find the value in the array and remove
      state.countries = [...action.payload]
    },
    setContentRegion: (state, action) => {
      const { regions: currentRegions } = state;

      // Add items to array
      state.regions = [...[action.payload]];
    },
    unsetContentRegion: (state, action) => {
      const { regions: currentRegions } = state;

      // Find the value in the array and remove
      state.regions = [...action.payload];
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
    },
    setFullFilled: (state, action) => {
      state.status = action.payload
    },
    setRejected: (state, action) => {
      const {error } = action.payload;
      error ? state.error = error : state.error = null
    }
  },
  
});



export const {
  setKeyword,
  setLangcode,
  setPaginationPayload,
  setContentCategory,
  unsetContentCategory,
  setPageSize,
  setStoryType,
  unsetStoryType,
  setReportType,
  unsetReportType,
  setResourceType,
  unsetResourceType,
  setContentTopic,
  unsetContentTopic,
  setContentTag,
  unsetContentTag,
  setContentCountry,
  unsetContentCountry,
  setPostType,
  unsetPostType,
  setContentRegion,
  unsetContentRegion,
  setTitle,
  unsetTitle,
  setFullFilled,
  setRejected,
  setResourcesContent,
} = searchSlice.actions;

export default searchSlice.reducer;
