// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { z } from "zod";
import { QueryBuilder } from "..";

export { OpenSearchDslBuilder } from "./dsl";

export const ConcreteFilterObject = z.strictObject({
  keywords: z.string().optional(),
  langcode: z.string().optional(),
  page: z.number().optional(),
  tags: z.string().optional(),
  main_tag: z.string().optional(),
  alltags: z.string().optional(),
  secondary_topics: z.string().optional(),
  topics: z.string().optional(),
  resource_type: z.string().optional(),
  story_type: z.string().optional(),
  type: z.string().optional(),
  sort_by: z.string().default("publication_date"),
  sort_order: z.string().default("desc"),
  country: z.string().optional(),
  regions: z.string().optional(),
  ai: z.string().optional(),
  mode: z.string().optional(),
});

export type FilterObject = z.infer<typeof ConcreteFilterObject>;

/**
 * Actual search query with a few hardcoded elements meant for this apecific application.
 *
 * With a more settled DSL this will keep improving on readability and usability.
 */
const query = (filterObject: FilterObject) => {
  const allTags = () => {
    if ("alltags" in filterObject) {
      return filterObject.alltags.split(",").map((tag) => {
        return {
          bool: {
            should: [
              {
                match: {
                  "tags.id": tag,
                },
              },
              {
                match: {
                  "main_tag.id": tag,
                },
              },
            ],
          },
        };
      });
    }

    return [];
  };

  const tags = () => {
    if ("tags" in filterObject) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      return filterObject.tags.split(",").map((tag) => {
        return {
          match: {
            "tags.id": tag,
          },
        };
      });
    }

    return [];
  };

  const mainTag = () => {
    if ("main_tag" in filterObject) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      return filterObject.main_tag.split(",").map((tag) => {
        return {
          match: {
            "main_tag.id": tag,
          },
        };
      });
    }

    return [];
  };

  const main_topic = () => {
    if ("topics" in filterObject) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      return filterObject.topics.split(",").map((tag) => {
        return {
          match: {
            "topics.id": tag,
          },
        };
      });
    }

    return [];
  };

  const secondary_topic = () => {
    if ("secondary_topics" in filterObject) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      return filterObject.secondary_topics.split(",").map((tag) => {
        return {
          match: {
            "secondary_topics.id": tag,
          },
        };
      });
    }

    return [];
  };

  const resource_type = () => {
    if ("resource_type" in filterObject) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      return filterObject.resource_type.split(",").map((tag) => {
        return {
          match: {
            "resource_type.id": tag,
          },
        };
      });
    }

    return [];
  };

  const regions = () => {
    if ("regions" in filterObject) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      return filterObject.regions.split(",").map((tag) => {
        return {
          match: {
            "regions.id": tag,
          },
        };
      });
    }

    return [];
  };

  const story_type = () => {
    if ("story_type" in filterObject) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      return filterObject.story_type.split(",").map((tag) => {
        return {
          match: {
            "story_type.id": tag,
          },
        };
      });
    }

    return [];
  };

  const keywords = () => {
    if ("keywords" in filterObject && filterObject.keywords) {
      const keywordArray = filterObject.keywords.toLowerCase().split(" ");

      return [
        {
          bool: {
            must: [
              {
                multi_match: {
                  query: filterObject.keywords,
                  fields: [
                    "title^50",
                    "body^15",
                    "tags.name",
                    "speech_details.person_name",
                    "topic.name",
                  ],
                  operator: "or",
                  minimum_should_match: "75%",
                  type: "cross_fields",
                },
              },
            ],
            should: [
              {
                match_phrase: {
                  title: {
                    query: filterObject.keywords,
                    slop: 1,
                    boost: 2,
                  },
                },
              },
              ...keywordArray.map((word) => ({
                multi_match: {
                  query: word,
                  fields: [
                    "title^3",
                    "body",
                    "tags.name",
                    "speech_details.person_name",
                    "topic.name",
                  ],
                  boost: 1.5,
                },
              })),
            ],
          },
        },
      ];
    }

    return [];
  };

  const filterByType = () => {
    if ("type" in filterObject) {
      return [
        {
          terms: {
            type: filterObject.type.split(","),
          },
        },
      ];
    }

    return [];
  };

  // const searchReports = () => {
  //   if ("keywords" in filterObject) {
  //
  //     const typeFilters = [];
  //
  //       typeFilters.push({ match: { type: "report_flagship" } });
  //
  //       typeFilters.push({ match: { type: "resource" } });
  //
  //     return typeFilters;
  //   }
  //
  //   return [];
  // };

  const sort_by = () => {
    if ("sort_by" in filterObject) {
      const sortOptions = filterObject.sort_by.split(",").map((desc) => {
        if (desc === "publication_date") {
          return {
            publication_date: {
              order: "desc",
            },
          };
        } else if (desc === "relevance") {
          return {
            _score: {
              order: "desc",
            },
          };
        } else {
          return {
            publication_date: {
              order: "desc",
            },
          };
        }
      });

      return sortOptions.filter((option) => option !== null);
    }

    return;
  };

  return QueryBuilder()
    .index("v5")
    .query({
      from: filterObject.page ? filterObject.page * 20 : 0,
      size: 20,
      query: {
        bool: {
          // minimum_should_match: 1,
          must: [
            ...keywords(),
            ...mainTag(),
            ...resource_type(),
            ...story_type(),
            ...filterByType(),
            ...tags(),
            ...main_topic(),
            ...secondary_topic(),
            ...regions(),
            ...allTags(),
            {
              match: {
                langcode: filterObject.langcode ?? "en",
              },
            },
            {
              match: {
                status: true,
              },
            },
          ],
          should: [],
          must_not: [],
        },
      },
      sort: sort_by(),
    })

    .query({
      from: 0,
      size: 20,
      query: {
        bool: {
          must: [
            {
              multi_match: {
                query: "keywords" in filterObject ? filterObject.keywords : "",
                type: "cross_fields",
                operator: "and",
                analyzer: "standard",
                auto_generate_synonyms_phrase_query: true,
                fields: ["title^50"],
              },
            },
            {
              match_phrase: {
                title: {
                  query:
                    "keywords" in filterObject ? filterObject.keywords : "",
                  analyzer: "standard",
                },
              },
            },
            {
              bool: {
                should: [
                  {
                    match: { type: "report_flagship" },
                  },
                  {
                    match: { type: "resource" },
                  },
                ],
              },
            },
          ],
          should: [
            {
              multi_match: {
                query: "keywords" in filterObject ? filterObject.keywords : "",
                type: "phrase",
                fields: ["title^50", "body^15"],
                analyzer: "standard",
              },
            },

            {
              match: { langcode: "en" },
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
              },
            },
          ],
        },
      },
      sort: sort_by(),
    })

    .query({
      from: 0,
      size: 20,
      query: {
        bool: {
          must: [
            {
              multi_match: {
                query: "keywords" in filterObject ? filterObject.keywords : "",
                fields: ["name"],
                operator: "and",
                fuzziness: 3,
                fuzzy_transpositions: false,
                prefix_length: 2,
                max_expansions: 3,
              },
            },
            {
              match: { langcode: "en" },
            },
            {
              match: { include_profile: "true" },
            },
          ],
          should: [
            {
              multi_match: {
                query: "keywords" in filterObject ? filterObject.keywords : "",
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
    })

    .query({
      query: {
        bool: {
          must: [
            {
              multi_match: {
                query: "keywords" in filterObject ? filterObject.keywords : "",
                type: "cross_fields",
                //"fuzziness": "AUTO",
                //"fuzzy_transpositions": true,
                analyzer: "standard",
                auto_generate_synonyms_phrase_query: true,
                operator: "or",
                minimum_should_match: "1",
                fields: [
                  "title^55",
                  "body^5",
                  "speech_details.person_name",
                  "synopsis^10",
                ],
              },
            },
            {
              match: { "story_type.name": "Speech" },
            },
            {
              match: { langcode: "en" },
            },
          ],
          should: [
            {
              match_phrase: {
                title: {
                  query:
                    "keywords" in filterObject ? filterObject.keywords : "",
                  analyzer: "standard",
                },
              },
            },
          ],
        },
      },
      sort: sort_by(),
    })

    .build();
};

export { query as UnepSearchQuery };
