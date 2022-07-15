/**
 * Unep speficic query builder for ES.
 *
 */
import {find as Find} from 'lodash';

import {QueryParameterType} from "./types/query-parameter.type";
import {availableCategories} from "@unep/utils/facets";

class QueryBuilder {
  private payload: QueryParameterType;

  private must: any[];

  private must_not: any[];

  private should: any[];

  private aggs: {};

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

    this.aggs = {};


  }

  /**
   * Build an elastic search query
   */
  public build() {
    return this.searchByKeywords()
        .setLangcode()
        .setContentCategory()
        .setResources()
        .setReportType()
        .setStoryType()
      .setPostType()
        //.setReports()
        .filterByResourceType()
        .filterByTopics()
        .filterByTags()
        .filterByCountries()
        .filterByRegions()
        //.setResourcesContent()
        //.setResources()
        .compile();
        
  }

  /**
   * Hack for building search.
   */
  public buildForSearch() {
    return this.resetBuild()
        .searchByKeywords()
        .setResources()
        .setLangcode()
        .setContentCategory()
        .setReportType()
        .setStoryType()
        .setPostType()
        //.setReports()
        .filterByResourceType()
        .filterByTopics()
        .filterByTags()
        .filterByCountries()
        .filterByRegions()
     // .setResourcesContent()
        //.setResources()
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
      console.log(this.payload.keywords);
      const firstChar = this.payload.keywords?.charAt(0);
      const lastChar = this.payload.keywords?.split('').pop();

      // if((firstChar === lastChar) && firstChar === '"' && lastChar === '"') {
      //   this.must.push({
      //     multi_match:{
      //       "query": this.payload.keywords,
      //       "type": "phrase",
      //       "fields": [
      //           "title",
      //           "title.original",
      //           "title.shingle",
      //           "title.phonetic",
      //       ],
      //     }
      //   });
      // } else {
      //   this.must.push({
      //     multi_match:{
      //       "query": this.payload.keywords,
      //       "type": "phrase",
      //       "fields": ["title^3","body"]
      //     }
      //   });
      // }
      //this.filter.push({
       // match: {
       //   "tags": this.payload.keywords
        //}
      ///}),
      
      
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
                //"boost": 10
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

  /**
   * Filter content based on a given category.
   *
   * A user can select more than one category
   *
   * @private
   */
  private setContentCategory() {
    const selectedCategories = this.payload.category;

    if (selectedCategories.length > 0) {
      const should = []

      for (let i = 0; i < selectedCategories.length; i += 1) {
        // Hunt for the item in the available categories
        const availableCategory = Find(availableCategories, (option) => {
          return option.name === selectedCategories[i]
        })

        // get the types
        if (availableCategory) {
          const { types } = availableCategory;
       
          types.forEach((type) => {

            console.log("needs", type)
            // @ts-ignore
            should.push({term: {type} })
          })
        }


        console.log(should, "should")

        const baseQuery = {
          bool: {
            should
          }
        }

      this.must.push(baseQuery)
      }
    }

    return this;
  }





  /**
 * Filter content based on a given category.
 *
 * A user can select more than one category
 *
 * @private
 */
  private setResources() {

    const selectedCategories = this.payload.category;

    if (selectedCategories.length > 0) {
      const should = []

      for (let i = 0; i < selectedCategories.length; i += 1) {
        // Hunt for the item in the available categories
        const availableCategory = Find(availableCategories, (option) => {
          return option.name === selectedCategories[i]
        })


        
        // get the types
        if (availableCategory) {
          const { types } = availableCategory;
       
          types.forEach((type) => {

            console.log("needs", type)
            // @ts-ignore
            should.push({term: {type} })
          })
        }


        console.log(should, "should")

        const baseQuery = {
          bool: {
            should
          }
        }

      this.must.push(baseQuery)
      }
    }

    return this;
  }

  /**
   * A resource type is best understood as a subcategory.
   *
   * More than one subcategory can be selected.
   *
   * @private
   */
  private filterByResourceType() {
    const selectedSubCategories = this.payload.resourceType;

    if (selectedSubCategories.length > 0) {
      const should = [];

      for (let i = 0; i < selectedSubCategories.length; i += 1) {
        // @ts-ignore
        //should.push({match: {"story_type.name": selectedSubCategories[i]} })
        // @ts-ignore
        should.push({match: {"resource_type.name": selectedSubCategories[i]} })
        // @ts-ignore
        should.push({ match: {"event_type.name": selectedSubCategories[i]} })
      }

      const baseQuery = {
        bool: {
          should
        }
      }

      this.must.push(baseQuery);
    }

    return this;
  }


  private setReportType() {
    const selectedTypes = this.payload.reportType;

    if (selectedTypes.length > 0) {
      const shouldTypes = [];

      //const shouldSecondaryTypes = [];

      for (let i = 0; i < selectedTypes.length; i += 1) {

        console.log("selected types", selectedTypes[i])
        // @ts-ignore
        const selectedType: string = selectedTypes[i];
        // @ts-ignore
        shouldTypes.push({ match: { "resource_type.name": selectedType } })

        
        // @ts-ignore
       // shouldSecondaryTypes.push({ match: { "secondary_t.name": selectedTopics[i] } })
      }

      const baseQuery = {
        nested: {
          path: "resource_type",
          query: {
            bool: {
              should: shouldTypes
            }
          }
        }
      }

      this.must.push(baseQuery);
      //this.should.push(baseQuerySecondaryTopics)
    }

    return this;

  }

  private setPostType() {
    const selectedTypes = this.payload.postType;

    if (selectedTypes.length > 0) {
      const shouldTypes = [];

      //const shouldSecondaryTypes = [];

      for (let i = 0; i < selectedTypes.length; i += 1) {

        console.log("selected types", selectedTypes[i])
        // @ts-ignore
        const selectedType: string = selectedTypes[i];
        // @ts-ignore
        shouldTypes.push({ match: { "story_type.name": selectedType } })

        // @ts-ignore
        // shouldSecondaryTypes.push({ match: { "secondary_t.name": selectedTopics[i] } })
      }

      const baseQuery = {
        nested: {
          path: "story_type",
          query: {
            bool: {
              should: shouldTypes
            }
          },
          "ignore_unmapped": true 
        }
      }



      this.must.push(baseQuery);

      console.log("ola", this.must)
      //this.should.push(baseQuerySecondaryTopics)
    }

    return this;
  }


  private setStoryType() {
    const selectedTypes = this.payload.storyType;

    if (selectedTypes.length > 0) {
      const should = [];

      //const shouldSecondaryTypes = [];

      for (let i = 0; i < selectedTypes.length; i += 1) {

        console.log("selected types", selectedTypes[i])
        // @ts-ignore
        const selectedType: string = selectedTypes[i];
        // @ts-ignore
        should.push({ match: { "type": selectedType } })
        

        // @ts-ignore
        // shouldSecondaryTypes.push({ match: { "secondary_t.name": selectedTopics[i] } })
      }
     // @ts-ignore
      const baseQuery = {
        bool: {
          should
        }
      }
      this.must.push(baseQuery);
      //this.should.push(baseQuerySecondaryTopics)
    }
    return this;
  }


  /**
   * Filter content by topic
   *
   * @private
   */
  private filterByTopics() {
    const selectedTopics = this.payload.topics;

    if (selectedTopics.length > 0) {
      const shouldTopics = [];

      const shouldSecondaryTopics = [];

      for (let i = 0; i < selectedTopics.length; i += 1) {
        // @ts-ignore
        shouldTopics.push({match: {"topics.name": selectedTopics[i]} })
        // @ts-ignore
        shouldSecondaryTopics.push({match: {"secondary_topics.name": selectedTopics[i]} })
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

      const baseQuerySecondaryTopics = {
        nested: {
          path: "secondary_topics",
          query: {
            bool: {
              should: shouldSecondaryTopics
            }
          }
        }
      }

      this.must.push(baseQuery);
      this.should.push(baseQuerySecondaryTopics)
    }

    return this;
  }

  private filterByTags() {
    const selectedTags = this.payload.tags;

    if (selectedTags.length > 0) {
      const shouldTags = [];

      const shouldSecondaryTags = [];

      for (let i = 0; i < selectedTags.length; i += 1) {
        // @ts-ignore
        shouldTags.push({ match: { "tags.name": selectedTags[i] } })
        // @ts-ignore
        shouldSecondaryTags.push({ match: { "main_tag.name": selectedTags[i] } })
      }

      const baseQuery = {
        nested: {
          path: "tags",
          query: {
            bool: {
              should: shouldTags
            }
          }
        }
      }

      const baseQuerySecondaryTags = {
        nested: {
          path: "main_tag",
          query: {
            bool: {
              should: shouldSecondaryTags
            }
          }
        }
      }

      this.must.push(baseQuery);
      this.should.push(baseQuerySecondaryTags)
    }

    return this;
  }

  private filterByCountries() {
    const selectedCountries = this.payload.countries;

    if (selectedCountries.length > 0) {
      const shouldCountries = [];

      //const shouldSecondaryTags = [];

      for (let i = 0; i < selectedCountries.length; i += 1) {
        // @ts-ignore
        shouldCountries.push({ match: { "countries.name": selectedCountries[i] } })
        // @ts-ignore
       // shouldSecondaryTags.push({ match: { "main_tag.name": selectedTags[i] } })
      }

      const baseQuery = {
        nested: {
          path: "countries",
          query: {
            bool: {
              should: shouldCountries
            }
          }
        }
      }

      this.must.push(baseQuery);
    }

    return this;
  }

  private filterByRegions() {
    const selectedRegions = this.payload.regions;

    if (selectedRegions.length > 0) {
      const shouldRegions = [];

      for (let i = 0; i < selectedRegions.length; i += 1) {
        // @ts-ignore
        shouldRegions.push({ match: { "regions.name": selectedRegions[i] } })
        // @ts-ignore
        // shouldSecondaryTags.push({ match: { "main_tag.name": selectedTags[i] } })
      }

      const baseQuery = {
        nested: {
          path: "regions",
          query: {
            bool: {
              should: shouldRegions
            }
          }
        }
      }

      this.must.push(baseQuery);
    }

    return this;
  }
}

export default QueryBuilder;
