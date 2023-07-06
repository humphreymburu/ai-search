import type { FilterObject } from "@unep/bundles/search/builder/v2";
import type {
  QueryFilter,
  QueryFilterField,
} from "@unep/utils/types/query-parameter.type";
import { sidebarFilters } from "../data";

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
