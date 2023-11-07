import type { FilterObject } from "../builder/v2";

export const setDefaultSortCriteriaIfNotSet = (
  filterObject: Partial<FilterObject>
) => {
  if ("sort_by" in filterObject !== true) {
    return {
      ...filterObject,
      ...{ sort_by: "publication_date", sort_order: "desc" },
    };
  }

  return filterObject;
};
