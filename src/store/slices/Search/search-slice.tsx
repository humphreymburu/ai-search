import { createSlice } from '@reduxjs/toolkit';
import { QueryFilter } from "@unep/utils/types/query-parameter.type";

export type SearchSliceState = {
    keywords: string;
    topbar_keywords?: string;
    keywords_read?: boolean;
    prefetch?: boolean;
    loading?: boolean;
    reset?: any;
    langcode: string;
    type?: string;
    sort?: string;
    offset?: number;
    // Document this state
    default?: any;
    story_type?: number[] | any;
    resource_type?: number[] | any;
    // @todo why do we have a title and keyword?
    title?: string[];
    tag?: number[];
    topic?: number[];
    region?: number[];
    index?: string;
    filter?: QueryFilter,
    pagination: {
        offset?: number;
        limit?: number;
        total?: number
    }
}

export const searchSlice = createSlice({
    name: 'search',
    initialState: {
        keywords: '',
        topbar_keywords: '',
        keywords_read: false,
        prefetch: false,
        loading: true,
        reset: '',
        type: '',
        offset: 0,
        langcode: "en",
        sort: 'date',
        resource_type: [],
        topic: [],
        default: '',
        region: [],
        story_type: [],
        title: [],
        tag: [],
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
        setTopbarKeywords: (state, action) => {
            state.topbar_keywords = action.payload;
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
        setPrefetch: (state, action) => {
            state.prefetch = action.payload;
        },
        unsetPrefetch: (state, action) => {
            state.prefetch = action.payload
        },
        setLoading: (state, action) => {
            state.loading = action.payload.loading;
        },
        setReset: (state, action) => {
            state.reset = action.payload;
        },
        unsetStoryType: (state, action) => {
            state.story_type = '';
        },
        unsetResourceType: (state, action) => {
            state.resource_type = '';
        },
        unsetType: (state, action) => {
            state.type = ''
        },
        updateSearchParameters: (state, action) => {
            state.keywords = action.payload.keywords
            state.tag = action.payload.tag
            state.resource_type = action.payload.resource_type
            state.story_type = action.payload.story_type
            state.type = action.payload.type
            state.region = action.payload.region
            state.topic = action.payload.topic;
            state.keywords_read = action.payload.keywords_read;
        }
    },

});

export const {
    setLangcode,
    setContentSort,
    unsetContentSort,
    setPaginationPayload,
    setFilters,
    setTopbarKeywords,
    updateSearchParameters,
    setPrefetch,
    unsetPrefetch,
    setLoading,
    setReset,
    setStoryType,
    unsetStoryType,
    unsetResourceType,
    unsetType
} = searchSlice.actions;

export default searchSlice.reducer;
