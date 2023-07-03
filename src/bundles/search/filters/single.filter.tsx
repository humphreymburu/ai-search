import { pick } from "lodash";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import type { FilterObject } from "@unep/bundles/search/builder/v2";
import { BaseFieldPicks } from "@unep/bundles/search/filters/data";
import { convertFilterObjectToUrl } from "@unep/bundles/search/filters/utils";
import type { QueryFilter } from "@unep/utils/types/query-parameter.type";

import withSearchParameters from "../withSearchParameters";

export type SingleFilterProps = {
  filter: QueryFilter;
  filterObject?: FilterObject;
};

function SingleFilter({ filter, filterObject }: SingleFilterProps) {
  const { t } = useTranslation();

  const router = useRouter();

  const isFilterActive = (): boolean => {
    return false;
  };

  const updateFilters = () => {
    // Get the current fields
    const { fields } = filter;

    if (fields) {
      const filterItems = fields.map((field) => {
        return {
          [field.field_name]: field.value,
        };
      });

      const filterObjectsToApply = {};

      filterItems.forEach((filter) => {
        const k = Object.keys(filter)[0];

        filterObjectsToApply[k] = filter[k];
      });

      const newPath = { ...filterObject, ...filterObjectsToApply };

      // keep only the base fields and the filter fields
      const pickedItems = pick(newPath, [
        ...BaseFieldPicks,
        ...Object.keys(filterObjectsToApply),
      ]);

      router.push(
        `/resources/filters/${convertFilterObjectToUrl(pickedItems).join("/")}`,
        undefined,
        {
          shallow: true,
        }
      );
    } else {
      // pick items from the filter object
      const filteredItems = pick(filterObject, BaseFieldPicks);

      router.push(
        `/resources/filters/${convertFilterObjectToUrl(filteredItems).join(
          "/"
        )}`,
        undefined,
        {
          shallow: true,
        }
      );
    }
  };

  return (
    <button
      type="button"
      onClick={() => updateFilters()}
      className={`cursor-pointer inline-flex relative items-center py-2 px-4 w-full text-sm font-medium hover:bg-gray-100 hover:text-unep-blue focus:z-10 focus:ring-2 focus:text-unep-blue dark:border-gray-600 dark:hover:bg-gray-600 
            dark:hover:text-white dark:focus:ring-gray-500 dark:focus:text-white ${
              isFilterActive()
                ? "text-unep-blue ring-1 dark:active:ring-blue-500"
                : ""
            }`}
    >
      {t(filter.name)}
    </button>
  );
}

export { SingleFilter as SingleFilterPureComponent };
export default withSearchParameters(SingleFilter);
