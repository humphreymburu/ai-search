/**
 * Unep speficic query builder for ES.
 *
 */
import { QueryFilter, QueryParameterType } from "./types/query-parameter.type";

class QueryBuilder {
    private payload: QueryParameterType;

    private must: any[];

    private must_not: any[];

    private should: any[];

    private filter: any[];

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
            // .setStoryType()
            // .filterByResourceType()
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
                    publication_date: {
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
                }
            },
            sort: [
                {
                    _score: {
                        order: "desc"
                    }
                },
                {
                    publication_date: {
                        order: "desc"
                    }
                },
                {
                    _index: {
                        order: "desc"
                    }
                } 
            ],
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
                        must: [
                            {
                                multi_match: {
                                    "query": this.payload.keywords,
                                    "type": "most_fields",
                                    "analyzer": "standard",
                                    "auto_generate_synonyms_phrase_query": true,
                                    "fields": [
                                        "title^100",
                                        "body^10",
                                        "topics^3",
                                        "country^1",
                                        "tags^5",
                                        "region^2",
                                        "type"
                                    ],
                                },
                            },
                            {
                                multi_match: {
                                    "query": this.payload.keywords,
                                    "type": "cross_fields",
                                    "analyzer": "standard",
                                    "operator": "OR",
                                    "fields": [
                                        "title^100",
                                        "body^10",
                                        "topics^3",
                                        "country^1",
                                        "tags^5",
                                        "region^2",
                                        "type"
                                    ]
                                },
                            },
                        ]
                    }
                }
            )

            this.should.push({
                "bool": {
                    should: [
                        {
                            "bool": {
                                must: [
                                    {
                                        match: {
                                            "title": {
                                                "query": this.payload.keywords,
                                                "operator": "and",
                                                "analyzer": "standard",
                                            }
                                        },
                                    }, {
                                        match_phrase: {
                                            "title": {
                                                "query": this.payload.keywords,
                                                "analyzer": "standard",
                                            }
                                        },
                                    },
                                    {
                                        match: {
                                            "title": {
                                                "query": this.payload.keywords,
                                                "minimum_should_match": 2,
                                                "analyzer": "standard",
                                            }
                                        },
                                    }
                                ],
                            }
                        }
                    ],
                }
            })
        }

        return this;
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
     * Process all filters and adjust the query accordingly
     */
    private processFilters() {
        let selectedFilter: QueryFilter = this.payload.filter

        const should = [];

        if (selectedFilter) {
            switch (selectedFilter.field_name) {
                case 'type':
                 
                    should.push(  
                        {
                             // @ts-ignore
                            match: {"type": selectedFilter.value},
                        },
                        {
                            // @ts-ignore
                            match: { "type": selectedFilter.multi_value[0] },

                        },
                        {
                            // @ts-ignore
                            match: { "type": selectedFilter.multi_value[1] },
                        },

                    )

                    const baseType = {
                        bool: {
                            should                
                        }
                    }
                    
                    this.must.push(baseType);

                    break;
                
                    case 'category_type':
                    
                    should.push(
                        {
                            // @ts-ignore
                            match: { "type": selectedFilter.value },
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
        return {
            from: 0,
            size: 1,
            query: {
                bool: {
                    must: [
                        {
                            match_phrase: {
                                "name": this.payload.keywords,
                                // "analyzer": "simple",
                            }
                        },
                        {
                            match: {
                                "name": {
                                    "query": this.payload.keywords,
                                    "operator": "and",
                                    "boost": 2.0
                                }
                            }
                        },
                        {
                            match: {
                                "name": {
                                    "query": this.payload.keywords,
                                    "operator": "or",
                                    "boost": 1.8
                                }
                            }
                        }
                    ]
                }
            }
        };
    }

    public searchSpeeches() {
        return {
            query: {
                bool: {
                    must: [
                        {
                            multi_match: {
                                "query": this.payload.keywords,
                                "type": "most_fields",
                                "analyzer": "standard",
                                "auto_generate_synonyms_phrase_query": true,
                                "fields": [
                                    "title^10",
                                    "body^100"
                                ],
                            },
                        },
                        {
                            multi_match: {
                                "query": this.payload.keywords,
                                "type": "cross_fields",
                                "analyzer": "standard",
                                "operator": "OR",
                                "fields": [
                                    "title^10",
                                    "body^100",
                                ]
                            },
                        },
                        {
                            nested: {
                                path: "story_type",
                                query: {
                                    match: { "story_type.name": "Speech" } 
                                },
                                "ignore_unmapped": true
                            }
                        }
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
}

export default QueryBuilder;
