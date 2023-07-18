import { configureStore } from "@reduxjs/toolkit";

import searchResultsReducer from "@unep/store/slices/Search/search-results.slice";
import searchReducer from "@unep/store/slices/Search/search-slice";

const store = configureStore({
  reducer: {
    search: searchReducer,
    search_results: searchResultsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export default store;
