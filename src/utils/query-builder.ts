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
                                "minimum_should_match": 3,
                                "fields": [
                                    "title^55",
                                    "body^10",
                                ],
                            },

                        },
                        {
                            multi_match: {
                                "query": this.payload.keywords,
                                "type": "most_fields",
                                "analyzer": "standard",
                                "operator": "and", //all terms must be present or match
                               // "fuzziness": "AUTO",
                                "auto_generate_synonyms_phrase_query": true,
                                "minimum_should_match": 3,
                                "fields": [
                                    "title^55",
                                    "body^10",
                                ],
                            },
                        },
                        {
                            multi_match: {
                                "query": this.payload.keywords,
                                "type": "most_fields",
                                "analyzer": "standard",
                                "operator": "OR", // atleast one term should match
                                "fuzziness": "3",
                                "prefix_length": 2,
                                "max_expansions": 3,
                                "auto_generate_synonyms_phrase_query": true,
                                "minimum_should_match": 3,
                                "fields": [
                                    "title^55",
                                    "body^10",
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
                        }
                    ]
                }
            }
            )

            this.should.push({
                "bool": {
                    should: [          
                        {
                            multi_match: {
                                "query": this.payload.keywords,
                                "type": "phrase",
                                "fields": ["title^50", "body^15"]
                            }
                        },
                        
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
        * Sort
        *
        * @private
        */
    private setContentSort() {
        
        let selectedSort = this.payload.sort;

        const sortType = [];

        if(selectedSort !== ''){
            
            switch(selectedSort) {
                case 'date':
                    
                sortType.push(
                        {
                            // @ts-ignore
                            "publication_date": { order: "desc"}
                        }
                    )

                    this.sort = sortType;

                    break;
                    
                case 'relevance':
                    sortType.push(
                        {
                            // @ts-ignore
                            "_score": { order: "desc"}
                        } 
                    )
                    this.sort = sortType;

                    break;

                default:
                    sortType.push(
                        {
                            // @ts-ignore
                            "publication_date": { order: "desc" }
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
                            match: {
                                "name": {
                                    "query": this.payload.keywords,
                                    "operator": "and",
                                    "fuzziness": "AUTO",
                                    "analyzer": "standard",
                                    "boost": 2.,
                                    "fuzzy_transpositions": true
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
                                "fuzziness": "AUTO",
                                "fuzzy_transpositions": true,
                                "analyzer": "standard",
                                "auto_generate_synonyms_phrase_query": true,
                                "fields": [
                                    "title^55",
                                    "body^10"
                                ],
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

    public searchReports() {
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
                            match: { type: "report_flagship" }
                        },
                        {
                            match: { type: "resource" }
                        }
                    ]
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

export default QueryBuilder;
