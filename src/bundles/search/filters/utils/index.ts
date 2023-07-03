import type { FilterObject } from "@unep/bundles/search/builder/v2";

export const convertFilterObjectToUrl = (
  filterObject: Partial<FilterObject>
) => {
  return Object.keys(filterObject).map((key) => {
    return `${key}=${filterObject[key]}`;
  });
};
