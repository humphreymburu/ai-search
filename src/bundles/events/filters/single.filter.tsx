import { pick } from "lodash";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import type { FilterObject } from "@unep/bundles/events/builder/v2";
import { BaseFieldPicks } from "@unep/bundles/events/filters/data";
import { convertFilterObjectToUrl } from "@unep/bundles/events/filters/utils";
import CheckBox from "@unep/bundles/events/Form/Checkbox";
import type { QueryFilter } from "@unep/utils/types/query-parameter.type";
import withSearchParameters from "../withSearchParameters";

export type SingleFilterProps = {
  filter: QueryFilter;
  filterObject?: FilterObject;
};

function SingleFilter({ filter, filterObject }: SingleFilterProps) {
  const { t } = useTranslation();

  const router = useRouter();

  const updateFilters = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;

    const { fields } = filter;

    if (fields) {
      let filterObjectsToApply = { ...filterObject };

      fields.forEach((field) => {
        const updatedFilterObjectsToApply = { ...filterObjectsToApply }; // Create a new copy

        if (checked) {
          // If checked, add the value to the filterObject
          if (!updatedFilterObjectsToApply[field.field_name]) {
            updatedFilterObjectsToApply[field.field_name] = [value];
          } else if (
            !Array.isArray(updatedFilterObjectsToApply[field.field_name])
          ) {
            updatedFilterObjectsToApply[field.field_name] = [
              updatedFilterObjectsToApply[field.field_name],
              value,
            ];
          } else {
            // Check if the value doesn't already exist in the array
            if (
              !updatedFilterObjectsToApply[field.field_name].includes(value)
            ) {
              updatedFilterObjectsToApply[field.field_name] = [
                ...updatedFilterObjectsToApply[field.field_name],
                value,
              ];
            }
          }
        } else {
          // If unchecked, remove the value from the filterObject
          let values = updatedFilterObjectsToApply[field.field_name] || [];

          if (!Array.isArray(values)) {
            values = [values];
          }

          const valuesArray = values[0].split(","); // Split the string into an array

          const updatedValuesArray = valuesArray.filter(
            (item) => item !== value
          ); // Remove the value

          // Join the updatedValuesArray into a single string
          updatedFilterObjectsToApply[field.field_name] =
            updatedValuesArray.join(",");

          // Remove the field if it has no values
          if (updatedFilterObjectsToApply[field.field_name].length === 0) {
            delete updatedFilterObjectsToApply[field.field_name];
          }
        }
        filterObjectsToApply = updatedFilterObjectsToApply; // Update the main state after changes
      });

      const newPath = { ...filterObject, ...filterObjectsToApply };

      // keep only the base fields and the filter fields
      const pickedItems = pick(newPath, [
        ...BaseFieldPicks,
        ...Object.keys(filterObjectsToApply),
      ]);

      router.push(
        `/events/filter/${convertFilterObjectToUrl(pickedItems).join("/")}`,
        undefined,
        {
          shallow: true,
        }
      );
    } else {
      // pick items from the filter object
      const filteredItems = pick(filterObject, BaseFieldPicks);

      router.push(
        `/events/filter/${convertFilterObjectToUrl(filteredItems).join("/")}`,
        undefined,
        {
          shallow: true,
        }
      );
    }
  };

  return (
    <>
      {filter.fields?.map((field) => (
        <CheckBox
          key={field.value.toString()}
          label={t(filter.name)}
          value={field.value} // Use the field_name as the name for the checkbox
          checked={
            filterObject &&
            (filterObject[field.field_name]?.includes(field.value.toString()) ||
              false) // Ensure checked is always defined
          } // Check if the filter is active
          onChange={updateFilters}
        />
      ))}
    </>
  );
}

export { SingleFilter as SingleFilterPureComponent };
export default withSearchParameters(SingleFilter);
