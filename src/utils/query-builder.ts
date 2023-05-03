/**
 * Unep speficic query builder for ES.
 *
 */
import {QueryFilter, QueryParameterType} from "./types/query-parameter.type";

class QueryBuilder {
    private payload: QueryParameterType;

    private must: any[];

    private must_not: any[];

    private should: any[];

    private filter: any[];

    private sort: any[];

    constructor(queryParameters: QueryParameterType) {
        this.payload = queryParameters;

        // Helps avoid immediately created articles without an nid from drupal
        this.must = [
            {
                range: {
                    "nid": {
                        "gt": 0,
                    }
                }
            }
        ];

        this.filter = [];

        this.must_not = [];

        this.should = [];

        this.sort = [];
    }

    /**
     * Build an elastic search query
     */
    public build() {
        return this.searchByKeywords()
            .processFilters()
            .compile();

    }

    /**
     * Hack for building search.
     */
    public buildForSearch() {
        return this.resetBuild()
            .searchByKeywords()
            .processFilters()
            .setLangcode()
            .setContentSort()
            .setTags()
            .setTopic()
            .setRegion()
            .setStoryType()
            .setType()
            .setResourceType()
            .compileSortedSearch();
    }

    /**
     * Reset the parameters for the ES query.
     *
     * @private
     */
    private resetBuild() {
        this.must = [];
        this.should = [];
        this.filter = [];
        this.sort = [];

        return this;
    }

    private compile() {
        return {
            from: this.payload.offset || 0,
            query: {
                bool: {
                    must: this.must,
                    should: this.should,
                    must_not: this.must_not,
                },
            },
            sort: [
                {
                    // In the future will have to use one date field to sort
                    _script: {
                        type: "number",
                        script: {
                            lang: "painless",
                            source: "if (!doc.containsKey('event_start_date')) { return doc['publication_date'].value.getMillis(); } else { return doc['event_start_date'].value.getMillis(); }"
                        },
                        order: "desc"
                    }

                }
            ],
        };
    }

    private compileSortedSearch() {
        return {
            from: this.payload.offset * 25 || 0,
            size: 25,
            query: {
                bool: {
                    filter: this.filter,
                    must: this.must,
                    should: this.should,
                   // This prevents events with date that is greater than current day to displayon results
                    must_not: [{
                        range: {
                            "event_start_date": { "gt": "now-1d/d" }
                        },          
                    },{
                        match: {
                            "nid": 0
                        }
                    }
                   ]
                }
            },

            sort: this.sort

        };
    }

    /**
     * If keywords are provided search in the title and body for relevant content.
     *
     * @private
     */
    private searchByKeywords() {
        if (this.payload.keywords !== "") {
            this.must.push({
                    "bool": {
                        should: [
                            {
                                multi_match: {
                                    "query": this.payload.keywords,
                                    "type": "cross_fields",
                                    "analyzer": "standard",
                                    "operator": "and",
                                    "auto_generate_synonyms_phrase_query": true,
                                    "minimum_should_match": "75%",
                                    "slop": 100,
                                    "fields": [
                                        "title^55",
                                        "body^10",
                                        "speech_details.person_name"
                                    ],
                                },
                            }
                        ]
                    }
                }
            )

            this.should.push({
                "bool": {
                    must: [
                        {
                            multi_match: {
                                "query": this.payload.keywords,
                                "type": "phrase",
                                "slop": 100,
                                "analyzer": "standard",
                                "zero_terms_query": "none",
                                "fields": ["title^55", "body^15"],
                                "auto_generate_synonyms_phrase_query": true,
                                "minimum_should_match": "75%",
                            }
                        }
                    ],

                    should: [
                        {
                            multi_match: {
                                "query": this.payload.keywords,
                                "fields": ["title", "body", "speech_details.person_name"],
                                "operator": "and",
                                "fuzziness": 3,
                                "prefix_length": 2,
                                "max_expansions": 3,
                                "minimum_should_match": "75%",
                            }
                        },
                        {
                            simple_query_string: {
                                "fields": ["title^55", "body^15"],
                                "query": this.payload.keywords
                            }
                        }
                    ],
                }
            })
        }

        return this;
        console.log(this);
    }

    /**
    * empty query 
    * 
    * @private
   */
    private setReset() {
        return {
            query: {}
        }
    }

    /**
     * All searches are run within the context of a specific language.
     *
     * @private
     */
    private setLangcode() {
        this.must.push({match: {status: true}});
        this.must.push({match: {langcode: this.payload.langcode}});

        return this;
    }

    /**
     * Sort
     *
     * @private
     */
    private setContentSort() {
        let selectedSort = this.payload.sort;

        const sortType: string[] | any = [];


        if (selectedSort !== '') {

            switch (selectedSort) {
                case 'date':

                    sortType.push(
                        {
                            // @ts-ignore
                            _script: {
                                type: "number",
                                script: {
                                    lang: "painless",
                                    source: "if (!doc.containsKey('event_start_date')) { return doc['publication_date'].value.getMillis(); } else { return doc['event_start_date'].value.getMillis(); }"
                                },
                                order: "desc"
                            }
                        }
                    )

                    this.sort = sortType;

                    break;

                case 'relevance':
                    sortType.push(
                        {
                            // @ts-ignore
                            "_score": { order: "desc" }
                        }
                    )
                    this.sort = sortType;

                    break;

                default:
                    sortType.push(
                        {
                            // @ts-ignore
                            _script: {
                                type: "number",
                                script: {
                                    lang: "painless",
                                    source: "if (!doc.containsKey('event_start_date')) { return doc['publication_date'].value.getMillis(); } else { return doc['event_start_date'].value.getMillis(); }"
                                },
                                order: "desc"
                            }
                        },
                        {
                            // @ts-ignore
                            "_score": { order: "desc" }
                        }
                    )

                    this.sort = sortType;
            }
        }
        return this;
    }

    /**
     * Process all filters and adjust the query accordingly
     */
    private processFilters() {
        let selectedFilter: QueryFilter = this.payload.filter

        const should: string[] | any = [];

        console.log("dream",selectedFilter);

        if (selectedFilter) {
            switch (selectedFilter.field_name) {
                case 'type':

                    should.push(
                        {
                            match: {"type": selectedFilter.value},
                        },
                        {
                            // @ts-ignore
                            match: {"type": selectedFilter.multi_value[0]},

                        },
                        {
                            // @ts-ignore
                            match: {"type": selectedFilter.multi_value[1]},
                        }
                    )

                    const baseType = {
                        bool: {
                            should
                        }
                    }

                    this.must.push(baseType);

                    break;
                
                case 'other_type':

                    should.push(
                        {
                            match: { "type": selectedFilter.value },
                        },
                        {
                            // @ts-ignore
                            match: { "type": selectedFilter.multi_value[0] },

                        },
                        {
                            // @ts-ignore
                            match: { "type": selectedFilter.multi_value[1] },
                        },
                        {
                            // @ts-ignore
                            match: { "type": selectedFilter.multi_value[2] },
                        },
                        {
                            // @ts-ignore
                            match: { "type": selectedFilter.multi_value[3] },
                        }
                    )

                    const baseOtherType = {
                        bool: {
                            should
                        }
                    }

                    this.must.push(baseOtherType);

                    break;

                case 'category_type':

                    should.push(
                        {
                            // @ts-ignore
                            match: {"type": selectedFilter.value},
                        }
                    )

                    const baseCategoryType = {
                        bool: {
                            should
                        }
                    }

                    this.must.push(baseCategoryType);

                    break

                case 'story_type':

                    // @ts-ignore
                    should.push({match: {"story_type.name": selectedFilter.value}})

                    const baseStory = {
                        nested: {
                            path: "story_type",
                            query: {
                                bool: {
                                    should
                                }
                            },
                            "ignore_unmapped": true
                        }
                    }
                    this.must.push(baseStory);
                    break;

                default:
                    this.must.push({match: {status: true}});
            }
        }

        return this;
    }

    /**
     * Search for people. We only try to match stuff on the name field.
     *
     * @todo this is a hack to get past an mvp release. Integrate with the keyword search
     */
    public searchForPeople() {
        if (this.payload.keywords !== "") {
            return {
                query: {
                    bool: {
                        must: [
                            {
                                multi_match: {
                                    "query": this.payload.keywords,
                                    "fields": ["name"],
                                    "operator": "and",
                                    "fuzziness": 3,
                                    "fuzzy_transpositions": false,
                                    "prefix_length": 2,
                                    "max_expansions": 3
                                }
                            },
                            {
                                match: {langcode: this.payload.langcode}
                            },
                            {
                                match: {'include_profile': "true"}
                            }
                        ],
                        should: [
                            {
                                multi_match: {
                                    "query": this.payload.keywords,
                                    "fields": ["name"],
                                    "operator": "or",
                                    "fuzzy_transpositions": false,
                                    "fuzziness": 3,
                                    "prefix_length": 2,
                                    "max_expansions": 3
                                }
                            }
                        ]

                    }
                }
            }
        }

        return {
            query: {
                bool: {
                    must: [
                        {
                            multi_match: {
                                "query": this.payload.keywords,
                                "fields": ["name"],
                                "operator": "and",
                                "fuzziness": 3,
                                "fuzzy_transpositions": false,
                                "prefix_length": 2,
                                "max_expansions": 3
                            }
                        },
                        {
                            match: { langcode: this.payload.langcode }
                        },
                        {
                            match: { 'include_profile': "true" }
                        }
                    ],
                    should: [
                        {
                            multi_match: {
                                "query": this.payload.keywords,
                                "fields": ["name"],
                                "operator": "or",
                                "fuzzy_transpositions": false,
                                "fuzziness": 3,
                                "prefix_length": 2,
                                "max_expansions": 3
                            }
                        }
                    ]

                }
            }
        }

    }


    public searchSpeeches() {
        if (this.payload.keywords !== "") {
            return {
                query: {
                    bool: {
                        must: [
                            {
                                multi_match: {
                                    "query": this.payload.keywords,
                                    "type": "cross_fields",
                                    "analyzer": "standard",
                                    "auto_generate_synonyms_phrase_query": true,
                                    "fields": [
                                        "title^55",
                                        "body^10",
                                        "speech_details.person_name"
                                    ],
                                },
                            },
                            {
                                nested: {
                                    path: "story_type",
                                    query: {
                                        match: {"story_type.name": "Speech"}
                                    },
                                    "ignore_unmapped": true
                                }
                            },
                            {
                                match: {langcode: this.payload.langcode}
                            },
                        ]
                    }
                },
                sort: [
                    {
                        publication_date: {
                            order: "desc"
                        }
                    }
                ],
            };
        }

        return {}
    }

    public searchReports() {
        if (this.payload.keywords !== "") {
            return {
                query: {
                    bool: {
                        must: [
                            {
                                multi_match: {
                                    "query": this.payload.keywords,
                                    "type": "cross_fields",
                                    "analyzer": "standard",
                                    "operator": "and",
                                    "auto_generate_synonyms_phrase_query": true,
                                    "fields": [
                                        "title^50",
                                        "body^15",
                                    ],
                                },
                            },
                            {
                                match_phrase: {
                                    "title": {
                                        "query": this.payload.keywords,
                                        "analyzer": "standard",
                                    }
                                }
                            },
                            {
                                match: {langcode: this.payload.langcode}
                            },
                        ],
                        should: [
                            {
                                multi_match: {
                                    "query": this.payload.keywords,
                                    "type": "phrase",
                                    "fields": ["title^50", "body^15"]
                                }
                            },
                            {
                                match: {type: "report_flagship"}
                            },
                            {
                                match: {type: "resource"}
                            },
                        ],
                        must_not: [
                            {
                                wildcard: {
                                    "title": {
                                        "value": "CPR*",
                                        "boost": 1.0,
                                        "rewrite": "constant_score"
                                    },
                                    //"nid": {
                                     //   "value": 0
                                    //}
                                }
                                
                            },
                            {
                                "match": {
                                    "nid": 0
                                }
                            }
                        ],
                    }
                },
                sort: [
                    {
                        publication_date: {
                            order: "desc"
                        }
                    },
                    {
                        _score: {
                            order: "desc"
                        }
                    },
                ],
            };
        }
    }

    private setTags() {
        const tags = this.payload.tag;

        if (tags && Array.isArray(tags) && tags.length > 0) {
            const shouldTags = [];

            for (let i = 0; i < tags.length; i += 1) {
                const selectedTag = tags[i];
                // @ts-ignore
                // shouldTags.push({match: {"tags.id": selectedTag}})
                // @ts-ignore
                shouldTags.push({match: {"main_tag.id": selectedTag}})
            }

            const baseQuery = {
                nested: {
                    path: "main_tag",
                    query: {
                        bool: {
                            should: shouldTags
                        }
                    },
                    "ignore_unmapped": true
                }
            }

            this.must.push(baseQuery);
        }
        return this;
    }

    private setTopic() {
        const selectedTopics = this.payload.topic!;

        const topics = selectedTopics || [];

        if (topics && Array.isArray(topics) && topics.length > 0) {
            const shouldTopics = [];

            for (let i = 0; i < topics.length; i += 1) {
                const selectedTopic = topics[i]

                if (selectedTopic !== null) {
                    // @ts-ignore
                    shouldTopics.push({match: {"topics.id": selectedTopic}})
                } else {
                    break
                }
            }

            const baseQuery = {
                nested: {
                    path: "topics",
                    query: {
                        bool: {
                            should: shouldTopics
                        }
                    }
                }
            }

            this.must.push(baseQuery);
        }
        return this;
    }

    private setRegion() {
        const selectedRegions = this.payload.region!;

        const regions = selectedRegions || [];

        if (regions && Array.isArray(regions) && regions.length > 0) {
            const shouldRegions = [];

            for (let i = 0; i < regions.length; i += 1) {
                const selectedRegion = regions[i]
                // @ts-ignore
                shouldRegions.push({match: {"regions.id": selectedRegion}})

            }
            const regionQuery = {
                nested: {
                    path: "regions",
                    query: {
                        bool: {
                            should: shouldRegions
                        }
                    },
                    "ignore_unmapped": true
                }
            }

            this.must.push(regionQuery);
        }

        return this;
    }

    private setResourceType() {
        const selectedResource = this.payload.resource_type!;
        const resources = selectedResource || [];

        if (resources && Array.isArray(resources) && resources.length > 0) {
            const typeQuery = {
                nested: {
                    path: "resource_type",
                    query: {
                        match: {"resource_type.id": resources[0]}
                    },
                    "ignore_unmapped": true
                }

            }

            this.must.push(typeQuery);
        }
        return this;
    }

    private setStoryType() {
        const selectedStories = this.payload.story_type!;
        const stories = selectedStories || [];

        if (stories && Array.isArray(stories) && stories.length > 0) {
            const typeQuery = {
                nested: {
                    path: "story_type",
                    query: {
                        match: {"story_type.id": stories[0]}
                    },
                    "ignore_unmapped": true
                }
            }

            this.must.push(typeQuery);
        }
        return this;
    }

    private setType() {
        const contentType = this.payload.type;

        if (contentType && contentType.length > 0) {
            this.must.push({match: {type: this.payload.type}});
        }

        return this;
    }




}

export default QueryBuilder;
