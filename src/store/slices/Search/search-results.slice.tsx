import { createSlice } from "@reduxjs/toolkit";

export const searchResultsSlice = createSlice({
  name: "search_results",
  initialState: {
    data: [],
    resources: [],
    people: [],
    speeches: [],
    aggregations: {
      event_types: {
        buckets: [],
      },
      regions: {
        buckets: [],
      },
      event_months: {
        buckets: [],
      },
    },
  },
  reducers: {
    setSearchResults: (state, action) => {
      state.data = action.payload;
    },
    setSearchResources: (state, action) => {
      state.resources = action.payload;
    },
    setPeopleResults: (state, action) => {
      state.people = action.payload;
    },
    setSpeeches: (state, action) => {
      state.speeches = action.payload;
    },
    setAggregations: (state, action) => {
      state.aggregations = action.payload;
    },
  },
});

export const {
  setSearchResults,
  setSearchResources,
  setPeopleResults,
  setSpeeches,
  setAggregations,
} = searchResultsSlice.actions;

export default searchResultsSlice.reducer;
