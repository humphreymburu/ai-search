import { createSlice } from '@reduxjs/toolkit';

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
      story_type: {
        buckets: []
      },
      resource_type: {
        buckets: []
      },
      type: {
        buckets: []
      }
    }
  },
  reducers: {
    setSearchResults: (state, action) => {
      state.data = action.payload;
    },
    setSearchResources: (state, action) => {
      state.resources = action.payload;
    },
    setResourcesAggregationData: (state, action) => {
      state.aggregations = action.payload;
    },
    setAggregationData: (state, action) => {
      state.aggregations = action.payload;
    }
  },
});

export const {
  setSearchResults,
  setAggregationData,
  setSearchResources,
  setResourcesAggregationData
} = searchResultsSlice.actions;

export default searchResultsSlice.reducer;
