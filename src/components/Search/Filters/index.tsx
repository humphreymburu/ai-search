import type { FC } from "react";
import {QueryFilter} from "@unep/utils/types/query-parameter.type";
import Filter from "@unep/components/Search/Filters/Filter";

const filters: QueryFilter[] = [
    {
        name: 'All',
        field_name: ''
    },
    {
        name: 'Publication',
        field_name: 'resource_type',
        value: 'Publication'
    },
    {
        name: 'Report',
        field_name: 'resource_type',
        value: 'Report'
    },
    {
        name: 'Press Release',
        field_name: 'type',
        value: 'press_release'
    },
    {
        name: 'Story',
        field_name: 'story_type',
        value: 'Story'
    },
    {
        name: 'Statements',
        field_name: 'story_type',
        value: 'Statements'
    },
    {
        name: 'Speech',
        field_name: 'story_type',
        value: 'Speech'
    },
    {
        name: 'Event',
        field_name: 'type',
        value: 'event_item'
    },
    {
        name: 'Video',
        field_name: 'story_type',
        value: 'Video'
    }
]

const FiltersWrapper: FC = () => {
  return (
      <div className={'mx-auto w-11/12 md:w-80 mt-4 bg-grey-100 px-5 py-3'}>
          <div className={'font-semibold uppercase text-sm mb-4'}>
              Filter by Type
          </div>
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
