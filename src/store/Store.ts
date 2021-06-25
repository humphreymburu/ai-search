import { configureStore } from '@reduxjs/toolkit';

import searchReducer from '@unep/store/slices/Search/search-slice';

const store = configureStore({
  reducer: {
    search: searchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export default store;
