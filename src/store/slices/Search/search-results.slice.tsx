import { createSlice } from '@reduxjs/toolkit';

export const searchResultsSlice = createSlice({
  name: 'search_results',
  initialState: {
    data: [],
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
      }
    }
  },
  reducers: {
    setSearchResults: (state, action) => {
      state.data = action.payload;
    },
    setAggregationData: (state, action) => {
      state.aggregations = action.payload;
    }
  },
});

export const {
  setSearchResults,
  setAggregationData,
} = searchResultsSlice.actions;

export default searchResultsSlice.reducer;
