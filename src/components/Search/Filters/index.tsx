import type { FC } from "react";
import {QueryFilter} from "@unep/utils/types/query-parameter.type";
import Filter from "@unep/components/Search/Filters/Filter";
import Link from 'next/link'


const filters: QueryFilter[] = [
    {
        name: 'All',
        field_name: ''
    },
    {
        name: 'Publications',
        field_name: 'resource_type',
        value: 'Publication'
    },
    {
        name: 'Reports',
        field_name: 'resource_type',
        value: 'Report'
    },
    {
        name: 'Press Releases',
        field_name: 'type',
        value: 'press_release'
    },
    {
        name: 'Stories',
        field_name: 'story_type',
        value: 'Story'
    },
    {
        name: 'Statements',
        field_name: 'story_type',
        value: 'Statements'
    },
    {
        name: 'Speeches',
        field_name: 'story_type',
        value: 'Speech'
    },
    {
        name: 'Events',
        field_name: 'type',
        value: 'event_item'
    },
    {
        name: 'Videos',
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
          <div className={'font-semibold uppercase text-sm my-4'}>
              <Link href="https://www.unep.org/data-resources">
                  <a>VIEW DATA RESOURCES</a>
              </Link>
          </div>
      </div>
  )
}

export default FiltersWrapper;
