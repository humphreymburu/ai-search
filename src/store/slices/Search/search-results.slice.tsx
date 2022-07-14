import { createSlice } from '@reduxjs/toolkit';
import StateManager from 'react-select';

export const searchResultsSlice = createSlice({
  name: 'search_results',
  initialState: {
    data: [],
    resources: [],
    aggregations: {
      topics: {
        topics: {
          buckets: []
        }
      },
      title: {
          buckets: []
      },
      tags: {
        tags: {
          buckets: []
        }
      },
      countries: {
        countries: {
          buckets: []
        }
      },
      regions: {
        regions: {
          buckets: []
        }
      },
      stories: {
        story_type: {
          buckets: []
        }
      },
      story_type: {
        buckets: []
      },
      post_type: {
        buckets: []
      },
      event_type: {
        buckets: []
      },
      resource_type: {
        buckets: []
      },
      type: {
        buckets: []
      },
      
     resource_docs: {
        buckets: []
      }
    }
  },
  reducers: {
    setSearchResults: (state, action) => {
      state.data = action.payload;
    },
    setSearchResc: (state, action) => {
      //state.res = action.payload;
    },
    setSearchResources: (state, action) => {
      state.resources = action.payload;
    },
    setAggregationData: (state, action) => {
      state.aggregations = action.payload;
    },
    setResourcesAggregationData: (state, action) => {
      return state
    },

  },
});

export const {
  setSearchResults,
  setAggregationData,
  setSearchResources,
  setSearchResc,
  setResourcesAggregationData
} = searchResultsSlice.actions;

export default searchResultsSlice.reducer;
