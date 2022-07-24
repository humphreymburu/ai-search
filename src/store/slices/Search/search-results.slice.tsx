import {createSlice} from '@reduxjs/toolkit';

export const searchResultsSlice = createSlice({
    name: 'search_results',
    initialState: {
        data: [],
        resources: [],
        people: []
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
        }
    },
});

export const {
    setSearchResults,
    setSearchResources,
    setPeopleResults
} = searchResultsSlice.actions;

export default searchResultsSlice.reducer;
