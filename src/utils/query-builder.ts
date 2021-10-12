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

    this.must_not = [];

    this.should = [

    ];

    this.aggs = {};
  }

  /**
   * Build an elastic search query
   */
  public build() {
    return this.searchByKeywords().setLangcode().compile();
  }

  /**
   * Hack for building search.
   */
  public buildForSearch() {
    return this.resetBuild()
        .searchByKeywords()
        .setLangcode()
        .setContentCategory()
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
      // sort: [
      //   {
      //     "publication_date": {
      //       "order": "desc"
      //     }
      //   }
      // ],
      aggs: {
        publication_date: {
          terms: {
            field: "publication_date",
            order: {
              _term: "desc"
            }
          }
        },
        topics: {
          "nested": {
            "path": "topics"
          },
          aggs: {
            topics: {
              "terms": {
                "field": "topics.name.keyword",
                 size: 50,
              },
            },
          },
        },
        languages: {
          "terms": {
            "field": "langcode.keyword",
          },
        },
        type: {
          "terms": {
            "field": "type.keyword",
          },
        },
        regions: {
          "terms": {"field": "regions.name.keyword"},
        },
        tags: {
          nested: {
            "path": "tags"
          },
          aggs: {
            tags: {
              terms: {
                field: "tags.name.keyword",
                size: 70,
              },
            },
          },
        },
        story_type: {
          terms: {
            field: "story_type.name.keyword",
            size: 20,
          },
        },
      }
    };
  }


  private compileSortedSearch() {
    return {
      from: this.payload.pagination.offset * 25 || 0,
      size: 25,
      query: {
        bool: {
          must: this.must,
          should: this.should,
        }
      },
      sort: [
        {
          "publication_date": {
            "order": "desc"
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
        // multi_match:{
        //   "query": this.payload.keywords,
        //   "type": "phrase",
        //   "fields": [
        //       "title",
        //       "title.original",
        //       "title.shingle",
        //       "title.phonetic",
        //   ],
        //   boost: 2
        // }
        multi_match:{
          "query": this.payload.keywords,
          "type": "phrase",
          "fields": ["title^3","body"]
        }
      });

      // this.should.push({
      //   multi_match:{
      //     "query": this.payload.keywords,
      //     "type": "phrase",
      //     "fields": [
      //       "title",
      //       "title.original",
      //       "title.shingle",
      //       "title.phonetic"
      //     ]
      //   }
      // });
      //
      // this.should.push({
      //   multi_match:{
      //     "query": this.payload.keywords,
      //     "type": "most_fields",
      //     "fields": [
      //         "title",
      //       "body"
      //     ]
      //   }
      // });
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
    this.must.push({ match: { langcode: 'en' } });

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
    const categories = availableCategories;

    const selectedCategories = this.payload.category;

    if (selectedCategories.length > 0) {
      console.log(this.payload)
      console.log(selectedCategories);

      const should = []



      for (let i = 0; i < selectedCategories.length; i += 1) {
        // Hunt for the item in the available categories
        const availableCategory = Find(availableCategories, (option) => {
          return option.name === selectedCategories[i]
        })

        // get the types
        if (availableCategory) {
          const { types } = availableCategory;
          console.log(types)
          types.forEach((type) => {
            // @ts-ignore
            should.push({term: {type} })
          })
        }

        const baseQuery = {
          bool: {
            should
          }
        }

      this.must.push(baseQuery)

      console.log(JSON.stringify(baseQuery))
      }
    }

    return this;
  }
}

export default QueryBuilder;
