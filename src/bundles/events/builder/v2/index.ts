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
  secondary_topics: z.string().optional(),
  topics: z.string().optional(),
  resource_type: z.string().optional(),
  story_type: z.string().optional(),
  event_type: z.string().optional(),
  type: z.string().optional(),
  sort_by: z.string().default("publication_date"),
  filter_by: z.string().default("now"),
  sort_order: z.string().default("desc"),
  country: z.string().optional(),
  regions: z.string().optional(),
  event_month: z.string().default(),
});

export type FilterObject = z.infer<typeof ConcreteFilterObject>;

/**
 * Actual search query with a few hardcoded elements meant for this apecific application.
 *
 * With a more settled DSL this will keep improving on readability and usability.
 */
const query = (filterObject: FilterObject) => {
  const entityTypesExclude = ["Working Group", "Working Group Meeting"];

  const mustNotEntityTypes = entityTypesExclude.map((entityType) => ({
    match: {
      "event_type.name": entityType,
    },
  }));

  const getMonthFilter = (targetMonth, targetYear) => {
    const monthMap = {
      January: "01",
      February: "02",
      March: "03",
      April: "04",
      May: "05",
      June: "06",
      July: "07",
      August: "08",
      September: "09",
      October: "10",
      November: "11",
      December: "12",
    };

    const targetMonthNumeric = monthMap[targetMonth];
    const startDate = `${targetYear}-${targetMonthNumeric}-01T00:00:00+03:00`;

    const end = new Date(startDate);
    const endDateTimestamp = end.setMonth(end.getMonth() + 1);
    const endDateFinal = new Date(endDateTimestamp).toISOString();

    return [
      {
        bool: {
          filter: {
            range: {
              event_start_date: {
                gte: startDate,
                lte: endDateFinal,
              },
            },
          },
        },
      },
    ];
  };

  const getYearFilter = (targetYear) => {
    const startDate = `${targetYear}-01-01T00:00:00+03:00`;
    const endDate = `${targetYear}-12-31T23:59:59+03:00`;

    return [
      {
        bool: {
          filter: {
            range: {
              event_start_date: {
                gte: startDate,
                lte: endDate,
              },
            },
          },
        },
      },
    ];
  };

  const regions = () => {
    if ("region" in filterObject) {
      const regionIds = filterObject.region.split(",");

      return [
        {
          match: {
            "regions.id": regionIds.join(""),
          },
        },
      ];
    }

    return []; // Return an empty array when there are no tag IDs
  };

  const event_type = () => {
    if ("event_type" in filterObject) {
      const eventTypes = filterObject.event_type.split(",");

      return [
        {
          match: {
            "event_type.id": eventTypes.join(" "),
          },
        },
      ];
    }

    return []; // Return an empty array when there are no tag IDs
  };

  const keywords = () => {
    if ("keywords" in filterObject) {
      return [
        {
          multi_match: {
            query: "keywords" in filterObject ? filterObject.keywords : "",
            analyzer: "standard",
            type: "cross_fields",
            operator: "and",
            minimum_should_match: "75%",
            slop: 100,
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

  const dateFilterPast = () => {
    if ("filter_by" in filterObject) {
      const filterOptions = filterObject.filter_by.split(",").map((filter) => {
        if (filter === "past") {
          return {
            bool: {
              should: [
                {
                  range: {
                    event_end_date: {
                      lte: "now-2d/d",
                    },
                  },
                },
                {
                  bool: {
                    must_not: {
                      exists: {
                        field: "event_end_date",
                      },
                    },
                    filter: {
                      range: {
                        event_start_date: {
                          lte: "now-2d/d",
                        },
                      },
                    },
                  },
                },
              ],
            },
          };
        }
      });

      return filterOptions.filter((option) => option !== null);
    }

    return [];
  };

  const dateFilterByMonth = () => {
    if ("event_month" in filterObject) {
      const [month, year] = filterObject.event_month.split("&");
      return getMonthFilter(month, year);
    }

    return [];
  };

  const dateFilterByYear = () => {
    if ("year" in filterObject) {
      const year = filterObject.year;
      return getYearFilter(year);
    }

    return [];
  };

  const dateFilterLatest = () => {
    if ("filter_by" in filterObject) {
      const filterOptions = filterObject.filter_by.split(",").map((filter) => {
        if (filter === "latest") {
          return {
            bool: {
              should: [
                {
                  range: {
                    event_end_date: {
                      gte: "now-1d/d",
                    },
                  },
                },
                {
                  range: {
                    event_start_date: {
                      gte: "now-2d/d",
                    },
                  },
                },
              ],
              // minimum_should_match: 1,
            },
          };
        }
      });

      return filterOptions.filter((option) => option !== null);
    }

    return [];
  };

  const sort_by = () => {
    if ("sort_by" in filterObject) {
      if (filterObject.sort_by === "publication_date") {
        return [
          {
            event_start_date: {
              order: filterObject.filter_by === "past" ? "desc" : "asc",
            },
          },
        ];
      } else if (filterObject.sort_by === "relevance") {
        return [
          {
            _score: {
              order: "desc",
            },
          },
        ];
      }
    }

    return [];
  };

  return QueryBuilder()
    .index("v5")
    .query({
      from: "page" in filterObject ? filterObject.page! * 20 : 0,
      size: 20,
      query: {
        bool: {
          // minimum_should_match: 1,
          must: [
            ...keywords(),
            ...event_type(),
            ...regions(),
            ...dateFilterPast(),
            ...dateFilterLatest(),
            ...dateFilterByMonth(),
            ...dateFilterByYear(),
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
            {
              match: {
                type: "event_item",
              },
            },
          ],
          should: [],
          must_not: mustNotEntityTypes, //excludes the entity types we don't want to show
        },
      },
      aggs: {
        event_types: {
          terms: {
            field: "event_type.name.keyword", // Use the keyword field for exact matching
            size: 10, // Adjust the size as needed
          },
        },
        regions: {
          terms: {
            field: "regions.name.keyword", // Replace with the actual field name in your index
            size: 10, // Adjust the size as needed
          },
        },
        event_months: {
          date_histogram: {
            field: "event_start_date",
            interval: "month", // Aggregate by month
            format: "yyyy-MM-dd", // Format the month as "MM-yyyy"
            min_doc_count: 0, // Include months with no events
            order: {
              _key: "asc", // Order by month in ascending order
            },
          },
        },
      },
      sort: sort_by(),
    })

    .query({
      from: 0,
      size: 20,
      query: {
        bool: {
          // minimum_should_match: 1,
          must: [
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
    })

    .build();
};

export { query as EventSearchQuery };
