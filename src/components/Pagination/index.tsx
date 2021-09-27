import React from 'react';
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@unep/store/Store";
import {setPaginationPayload} from "@unep/store/slices/Search/search-slice";

/**
 * Pagination component.
 *
 * Hopefully we get a reusable component for all other use cases from here.
 *
 * @constructor
 */
export default function Pagination() {
  const dispatch = useDispatch();

  const {search:searchParameters} = useSelector((state: RootState) => state);

  const offset = searchParameters.pagination.offset;

  const totalPages = () => {
    const total = searchParameters.pagination.total;

    if(total) {
      return Math.ceil(total/25);
    }

    return 1;
  }

  return (
      <div className={'flex'}>
        <div className={'w-1/2 md:w-2/12'}>Previous</div>
        <div className={'hidden md:block flex-grow'}>
          {`Page ${offset + 1 } of ${totalPages()}`}
        </div>
        <div
            className={'w-1/2 md:w-2/12 border-2 h-8 border-blue-100 flex flex-row-reverse px-2 text-sm uppercase items-center'}
            onClick={() => {
              const total = totalPages();

              const newOffset = offset + 1;

              console.log(newOffset)

              dispatch(setPaginationPayload({offset: (newOffset < (total -1)) ? newOffset : total -1}))
            }}
        >
          Next
        </div>
      </div>
  )
}
