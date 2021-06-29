/**
 * Unep speficic query builder for ES.
 *
 * Many of these implemen
 */
import {QueryParameterType} from "./types/query-parameter.type";

class QueryBuilder {
  private payload: QueryParameterType;

  private must: any[];

  private should: any[];

  private aggs: {};

  constructor(queryParameters: QueryParameterType) {
    this.payload = queryParameters;

    this.must = [];

    this.should = [];

    this.aggs = {};
  }

  /**
   * Build an elastic search query
   */
  public build() {
    return this.searchByKeywords().setLangcode().compile();
  }

  private compile(){
    return {
      query: {
        bool: {
          must: this.must,
          should: this.should,
        }
      },
      aggs: {
        topics: {
          "nested": {
            "path": "topics"
          },
          aggs: {
            topics: {
              "terms": {"field": "topics.name.keyword"},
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

  /**
   * If keywords are provided search in the title and body for relevant content.
   *
   * @private
   */
  private searchByKeywords() {
    if (this.payload.keywords !== "") {
      this.should.push({
        match: {
          title: this.payload.keywords
        }
      });

      this.should.push({
        match: {
          body: this.payload.keywords
        }
      });
    }

    return this;
  }

  /**
   * All searches are run within the context of a specific language.
   *
   * @private
   */
  private setLangcode() {
    this.must.push({ match: { langcode: this.payload.langcode } });

    return this;
  }
}

export default QueryBuilder;
