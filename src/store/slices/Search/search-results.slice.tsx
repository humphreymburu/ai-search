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
    setSearchResources: (state, action) => {
      state.resources = action.payload;
    }

  },
});

export const {
  setSearchResults,
  setSearchResources,
} = searchResultsSlice.actions;

export default searchResultsSlice.reducer;
