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
  topics: z.string().optional(),
  resource_type: z.string().optional(),
  story_type: z.string().optional(),
  type: z.string().optional(),
  sort_by: z.string().default("publication_date"),
  sort_order: z.string().default("desc"),
  country: z.string().optional(),
  region: z.string().optional(),
});

export type FilterObject = z.infer<typeof ConcreteFilterObject>;

/**
 * Actual search query with a few hardcoded elements meant for this apecific application.
 *
 * With a more settled DSL this will keep improving on readability and usability.
 */
const query = (filterObject: FilterObject) => {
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
    if ("main_topic" in filterObject) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      return filterObject.main_topic.split(",").map((tag) => {
        return {
          match: {
            "main_topic.id": tag,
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
    if ("keywords" in filterObject) {
      return [
        {
          multi_match: {
            query: "keywords" in filterObject ? filterObject.keywords : "",
            type: "cross_fields",
            operator: "and",
            minimum_should_match: "75%",
            slop: 100,
            analyzer: "standard",
            fields: [
              "title^50",
              "body^15",
              "tags.name",
              "speech_details.person_name",
              "topic.name",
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
      console.log(sortOptions.filter((option) => option !== null));

      return sortOptions.filter((option) => option !== null);
    }

    return;
  };

  return QueryBuilder()
    .index("v5")
    .query({
      from: "page" in filterObject ? filterObject.page! * 20 + 1 : 0,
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
              match: {
                body: "keywords" in filterObject ? filterObject.keywords : "",
              },
            },
          ],
        },
      },
    })
    .build();
};

export { query as UnepSearchQuery };
