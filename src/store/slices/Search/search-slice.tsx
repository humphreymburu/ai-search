import { createSlice } from '@reduxjs/toolkit';
import { QueryFilter } from "@unep/utils/types/query-parameter.type";

export type SearchSliceState = {
    keywords: string;
    langcode: string;
    type: string;
    sort: string;
    offset: number;
    story_type: number[];
    resource_type: number[];
    title: string[];
    tags?: number[];
    topic?: number[];
    region?: number[];
    index: string;
    filter?: QueryFilter,
    pagination: {
        offset: number;
        limit: number;
        total?: number
    }
}

export const searchSlice = createSlice({
    name: 'search',
    initialState: {
        keywords: '',
        type: '',
        offset: 0,
        langcode: "en",
        sort: 'date',
        resource_type: [],
        topic: [],
        region: [],
        story_type: [],
        title: [],
        tags: [],
        index: '',
        filter: {
            name: 'All'
        },
        pagination: {
            offset: 0,
            limit: 25,
            total: 0
        }
    } as SearchSliceState,
    reducers: {
        setLangcode: (state, action) => {
            state.langcode = action.payload;
        },
        setResourcesContent: (state, action) => {
            state.index = action.payload;
        },
        setOffset: (state, action) => {
            state.offset = action.payload;
        },
        setPaginationPayload: (state, action) => {
            const pagination = state.pagination;
            const obj = { ...pagination, ...action.payload }
            state.pagination = obj;
        },
        setStoryType: (state, action) => {
            state.story_type = action.payload;
        },
        setResourceType: (state, action) => {
            state.resource_type = action.payload;
        },
        setFilters: (state, action) => {
            state.filter = action.payload;
        },
        setContentSort: (state, action) => {
            state.sort = action.payload;
        },
        unsetContentSort: (state, action) => {
            state.sort = '';
        },
        updateSearchParameters: (state, action) => {
            state.keywords = action.payload.keywords
            state.tags = action.payload.tags
            state.resource_type = action.payload.resource_type
            state.story_type = action.payload.story_type
            state.region = action.payload.region
            state.topic= action.payload.topic
        }
    },

});

export const {
    setLangcode,
    setContentSort,
    unsetContentSort,
    setPaginationPayload,
    setFilters,
    setOffset,
    updateSearchParameters,
} = searchSlice.actions;

export default searchSlice.reducer;
