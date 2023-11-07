import { pick, omit } from "lodash";
import type { FilterObject } from "@unep/bundles/events/builder/v2";
import type {
  QueryFilter,
  QueryFilterField,
} from "@unep/utils/types/query-parameter.type";
import { BaseFieldPicks, eventTypeFilter, regionFilter } from "../data";

/**
 * Convert filter object to url.
 *
 * This needs to be improved to support an internal DSL. The DSL will be build around a url
 * shortener.
 *
 * @todo support internal DSL
 */
export const convertFilterObjectToUrl = (
  filterObject: Partial<FilterObject>
) => {
  return Object.keys(filterObject).map((key) => {
    return `${key}=${filterObject[key]}`;
  });
};

/**
 * Generate page title from filter object.
 *
 * @todo support translations
 * @returns string
 */
export const getPageTitleFromFilterObject = (filterObject: FilterObject) => {
  const activeFilter = getActiveFilter(filterObject);

  if (activeFilter.length > 0 && activeFilter[0].name !== "All") {
    return `: ${activeFilter[0].name.toLowerCase()}`;
  }

  return "";
};

/**
 * Detect the active filter
 *
 * @param filterObject
 */
export const getActiveFilter = (filterObject: FilterObject) => {
  const queries: QueryFilterField[] = [];

  // Handle All filter
  if (Object.keys(omit(filterObject, BaseFieldPicks)).length === 0) {
    return [eventTypeFilter[0]];
  }

  for (const key in pick(filterObject, ["regions", "event_type"])) {
    queries.push({
      field_name: key,
      value: filterObject[key].split(","),
    });
  }

  const eventQueries: QueryFilter[] = eventTypeFilter.filter((query) => {
    if (JSON.stringify(query.fields) === JSON.stringify(queries)) {
      return query;
    }
  });

  const regionQueries: QueryFilter[] = regionFilter.filter((query) => {
    if (JSON.stringify(query.fields) === JSON.stringify(queries)) {
      return query;
    }
  });

  const filteredQueries = [...eventQueries, ...regionQueries];
  return filteredQueries;
};
