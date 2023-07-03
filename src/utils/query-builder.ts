/**
 * Unep speficic query builder for ES.
 *
 */
import type { QueryParameterType } from "./types/query-parameter.type";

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
          nid: {
            gt: 0,
          },
        },
      },
    ];

    this.filter = [];

    this.must_not = [];

    this.should = [];

    this.sort = [];
  }

  /**
   * Hack for building search.
   */
  public buildForSearch() {
    return this.resetBuild()
      .setLangcode()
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
          // _script: {
          //     type: "number",
          //     script: {
          //         lang: "painless",
          //         source: "if (!doc.containsKey('event_start_date')) { return doc['publication_date'].value.getMillis(); } else { return doc['event_start_date'].value.getMillis(); }"
          //     },
          //     order: "desc"
          // }
        },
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
          must_not: [
            {
              range: {
                event_start_date: { gt: "now-1d/d" },
              },
            },
            {
              match: {
                nid: 0,
              },
            },
          ],
        },
      },

      sort: this.sort,
    };
  }

  /**
   * empty query
   *
   * @private
   */
  private setReset() {
    return {
      query: {},
    };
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
                  query: this.payload.keywords,
                  fields: ["name"],
                  operator: "and",
                  fuzziness: 3,
                  fuzzy_transpositions: false,
                  prefix_length: 2,
                  max_expansions: 3,
                },
              },
              {
                match: { langcode: this.payload.langcode },
              },
              {
                match: { include_profile: "true" },
              },
            ],
            should: [
              {
                multi_match: {
                  query: this.payload.keywords,
                  fields: ["name"],
                  operator: "or",
                  fuzzy_transpositions: false,
                  fuzziness: 3,
                  prefix_length: 2,
                  max_expansions: 3,
                },
              },
            ],
          },
        },
      };
    }

    return {
      query: {
        bool: {
          must: [
            {
              multi_match: {
                query: this.payload.keywords,
                fields: ["name"],
                operator: "and",
                fuzziness: 3,
                fuzzy_transpositions: false,
                prefix_length: 2,
                max_expansions: 3,
              },
            },
            {
              match: { langcode: this.payload.langcode },
            },
            {
              match: { include_profile: "true" },
            },
          ],
          should: [
            {
              multi_match: {
                query: this.payload.keywords,
                fields: ["name"],
                operator: "or",
                fuzzy_transpositions: false,
                fuzziness: 3,
                prefix_length: 2,
                max_expansions: 3,
              },
            },
          ],
        },
      },
    };
  }

  public searchSpeeches() {
    if (this.payload.keywords !== "") {
      return {
        query: {
          bool: {
            must: [
              {
                multi_match: {
                  query: this.payload.keywords,
                  type: "cross_fields",
                  analyzer: "standard",
                  auto_generate_synonyms_phrase_query: true,
                  fields: ["title^55", "body^10", "speech_details.person_name"],
                },
              },
              {
                nested: {
                  path: "story_type",
                  query: {
                    match: { "story_type.name": "Speech" },
                  },
                  ignore_unmapped: true,
                },
              },
              {
                match: { langcode: this.payload.langcode },
              },
            ],
          },
        },
        sort: [
          {
            publication_date: {
              order: "desc",
            },
          },
        ],
      };
    }

    return {};
  }

  public searchReports() {
    if (this.payload.keywords !== "") {
      return {
        query: {
          bool: {
            must: [
              {
                multi_match: {
                  query: this.payload.keywords,
                  type: "cross_fields",
                  analyzer: "standard",
                  operator: "and",
                  auto_generate_synonyms_phrase_query: true,
                  fields: ["title^50", "body^15"],
                },
              },
              {
                match_phrase: {
                  title: {
                    query: this.payload.keywords,
                    analyzer: "standard",
                  },
                },
              },
              {
                match: { langcode: this.payload.langcode },
              },
            ],
            should: [
              {
                multi_match: {
                  query: this.payload.keywords,
                  type: "phrase",
                  fields: ["title^50", "body^15"],
                },
              },
              {
                match: { type: "report_flagship" },
              },
              {
                match: { type: "resource" },
              },
            ],
            must_not: [
              {
                wildcard: {
                  title: {
                    value: "CPR*",
                    boost: 1.0,
                    rewrite: "constant_score",
                  },
                  //"nid": {
                  //   "value": 0
                  //}
                },
              },
              {
                match: {
                  nid: 0,
                },
              },
            ],
          },
        },
        sort: [
          {
            publication_date: {
              order: "desc",
            },
          },
          {
            _score: {
              order: "desc",
            },
          },
        ],
      };
    }
  }

  private setResourceType() {
    const selectedResource = this.payload.resource_type!;
    const resources = selectedResource || [];

    if (resources && Array.isArray(resources) && resources.length > 0) {
      const typeQuery = {
        nested: {
          path: "resource_type",
          query: {
            match: { "resource_type.id": resources[0] },
          },
          ignore_unmapped: true,
        },
      };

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
            match: { "story_type.id": stories[0] },
          },
          ignore_unmapped: true,
        },
      };

      this.must.push(typeQuery);
    }
    return this;
  }

  private setType() {
    const contentType = this.payload.type;

    if (contentType && contentType.length > 0) {
      this.must.push({ match: { type: this.payload.type } });
    }

    return this;
  }
}

export default QueryBuilder;
