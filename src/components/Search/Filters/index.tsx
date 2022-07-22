import type { FC } from "react";
import {QueryFilter} from "@unep/utils/types/query-parameter.type";
import Filter from "@unep/components/Search/Filters/Filter";

const filters: QueryFilter[] = [
    {
        name: 'All',
    },
    {
        name: 'Publications',
        field_name: 'resource.type',
        value: 'Publications'
    }
]

const FiltersWrapper: FC = () => {
  return (
      <div className={'mx-auto w-11/12 md:w-80 mt-4 bg-grey-100 px-5 py-3'}>
          {
              filters.map((singleFilter, key) => (
                  <Filter
                      singleFilter={singleFilter}
                      key={key}
                  />
              ))
          }
      </div>
  )
}

export default FiltersWrapper;
