import { pick, omit } from "lodash";
import type { FilterObject } from "@unep/bundles/search/builder/v2";
import type {
  QueryFilter,
  QueryFilterField,
} from "@unep/utils/types/query-parameter.type";
import { BaseFieldPicks, sidebarFilters } from "../data";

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
  const queries: QueryFilterField[] = [];

  for (const key in filterObject) {
    queries.push({
      field_name: key,
      value: filterObject[key].split(","),
    });
  }

  const filteredQueries: QueryFilter[] = sidebarFilters.filter((query) => {
    if (JSON.stringify(query.fields) === JSON.stringify(queries)) {
      return query;
    }
  });

  if (filteredQueries.length === 1) {
    return `: ${filteredQueries[0].name.toLowerCase()}`;
  }

  return "";
};

/**
 * Detect the active filter
 *
 * @param filterObject
 * @todo reduce code duplication with getPageTitleFromFilterObject
 */
export const getActiveFilter = (filterObject: FilterObject) => {
  const queries: QueryFilterField[] = [];

  // Handle All filter
  if (Object.keys(omit(filterObject, BaseFieldPicks)).length === 0) {
    return [sidebarFilters[0]];
  }

  for (const key in pick(filterObject, ["type", "story_type"])) {
    queries.push({
      field_name: key,
      value: filterObject[key].split(","),
    });
  }

  const filteredQueries: QueryFilter[] = sidebarFilters.filter((query) => {
    if (JSON.stringify(query.fields) === JSON.stringify(queries)) {
      return query;
    }
  });

  return filteredQueries;
};
