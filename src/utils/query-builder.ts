/**
 * Unep speficic query builder for ES.
 *
 */
import {QueryParameterType} from "./types/query-parameter.type";

class QueryBuilder {
  private payload: QueryParameterType;

  private must: any[];

  private must_not: any[];

  private should: any[];

  private filter: any[];

  constructor(queryParameters: QueryParameterType) {
    this.payload = queryParameters;

    this.must = [
      {
        range: {
          "nid" : {
            "gt" : 0,
          }
        }
      }
    ];
    this.filter= [];

    this.must_not = [];

    this.should = [

    ];


  }

  /**
   * Build an elastic search query
   */
  public build() {
    const query = this.searchByKeywords()
        .compile();

    return query;
  }

  /**
   * Hack for building search.
   */
  public buildForSearch() {
    return this.resetBuild()
        .searchByKeywords()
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

  private compile(){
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

       /** {
          publication_date: {
            order: "desc"
          }
        }, */


        {
          _score: {
            order: "desc"
          }
        },
        {
          type: {
            order: "desc"
          }
        }
     ],
     aggs: {
       //publication_date: {
       //   terms: {
           // field: "publication_date",
          //  order: {
          //    "_term": "desc"
          //  }
         // }
        //},{
       _score: {
          terms: {
            field: "_score",
            order: {
              "_term": "desc"
            }
          }
       },
        topics: {
          nested: {
            path: "topics"
          },
          aggs: {
            topics: {
              terms: {
                field: "topics.name",
                 size: 50,
              },
            },
          },
        },
       report_type: {
         nested: {
           path: "resource_type"
         },
         aggs: {
           resource_type: {
             terms: {
               field: "resource_type.name",
               size: 50,
             },
           },
         },
       },
       story_type: {
         nested: {
           path: "story_type"
         },
         aggs: {
           story_type: {
             terms: {
               field: "story_type.name",
               size: 100,
             },
           },
         },
       },
        countries: {
          nested: {
            path: "countries"
          },
          aggs: {
            countries: {
              terms: {
                field: "countries.name",
                size: 50,
              },
            },
          },
        },
        languages: {
          terms: {
            field: "langcode.keyword",
          },
        },
        regions: {
          nested: {
            path: "regions"
          },
          aggs: {
            regions: {
              terms: {
                field: "regions.name",
                size: 70,
              },
            },
          },
        },
        tags: {
          nested: {
            path: "tags"
          },
          aggs: {
            tags: {
              terms: {
                field: "tags.name",
                size: 70,
              },
            },
          },
        },
       // aggs:{
         // title: {
           // terms: {
            //  field: "title.keyword",
            //  size: 10
           // }
         // }
       // },
        main_tag: {
          nested: {
            path: "main_tag"
          },
          aggs: {
            main_tag: {
              terms: {
                field: "main_tag.name",
                size: 70,
              },
            },
          },
        },
      /**   stor_type: {
          terms: {
            field: "story_type.name.keyword",
            size: 20,
          },
        },*/
       resource_type: {
         terms: {
           field: "resource_type.name.keyword",
           size: 20,
         },
       },
       event_type: {
         terms: {
           field: "event_type.name.keyword",
           size: 20,
         },
       },
        title: {
          terms: {
            field: "title.keyword",
            size: 20,
          },
        },
        type: {
         terms: {
           field: "type.keyword",
           size: 20,
         },
       },
       indices: {
           terms: {
             field: "_index"
           }
        },


      },




    };
  }



  private compileSortedSearch() {
    return {
      from: this.payload.pagination.offset * 25 || 0,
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
          type: {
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
                "fuzziness": "AUTO",
                "analyzer": "standard",
                "auto_generate_synonyms_phrase_query": true,
                "fuzzy_transpositions": true,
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
                must: [{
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
                  }],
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
    this.must.push({ match: { status: true } });
    this.must.push({ match: { langcode: this.payload.langcode } });

    return this;
  }
}

export default QueryBuilder;
