import React from 'react';
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@unep/store/Store";
import {setPaginationPayload} from "@unep/store/slices/Search/search-slice";
import axios from "axios";
import { useState } from "react";
import { useTranslation } from 'next-i18next';


/**
 * Pagination component.
 *
 * Hopefully we get a reusable component for all other use cases from here.
 *
 * @constructor
 */
export default function Pagination() {

  const { t } = useTranslation();

  const { data, aggregations} = useSelector((state: RootState) => state.search_results);

  const { search } = useSelector((state: RootState) => state);

console.log("data", data)
  // Get the topics from the aggregations
  //const { topics } = data;
  const { topics } = aggregations;

  console.log("aggregations", topics.topics.buckets)

  const dispatch = useDispatch();

  const {search:searchParameters} = useSelector((state: RootState) => state);
  
  const fetcher = async () => axios.post('/api/search', searchParameters)


  //const [totals, setTotal] = useState('');


  async function fetchSearchResults() {
    const { data } = await fetcher();
    console.log("the data", data);
    if (data !== undefined) {
      dispatch(setPaginationPayload({ total: data.searchResults.hits.total.value
}))


    }
  }

 
  //setPaginationPayload

  //dispatch(setPaginationPayload({ total: total }))


  const offset = searchParameters.pagination.offset;

  //console.log(offset);


  console.log("total pages", searchParameters.pagination.total);

  const totalPages = () => {
    const total = searchParameters.pagination.total

    if(total) {
      console.log(Math.ceil(total / 25))
      return Math.ceil(total/25);
    }

   
    return 1;
  }

  return (
      <div className={'flex'}>
        <div
            className={'w-1/2 md:w-2/12 border-2 h-8 border-blue-100 flex px-2 text-sm uppercase items-center cursor-pointer'}
            onClick={() => {
              

              const total = totalPages();

              const newOffset = offset - 1;
              
              dispatch(setPaginationPayload({offset: (newOffset > 0) ? newOffset : 0}))
            }}
        >
          {t('Previous')}
        </div>

        <div className={'hidden md:block md:w-8/12 flex-grow flex items-center justify-center px-4'}>
          <div className={'mx-auto'}>
            {`Page ${offset + 1 } of ${totalPages()}`}
          </div>
        </div>

        <div
            className={'w-1/2 md:w-2/12 border-2 h-8 border-blue-100 flex flex-row-reverse px-2 text-sm uppercase items-center cursor-pointer'}
            
            onClick={() => {

              const total = totalPages();

              const newOffset = offset + 1;

              const offSetValue = (newOffset < (total - 1)) ? newOffset : total - 1;

              dispatch(setPaginationPayload({offset: offSetValue}))
            }}
        >
          {t('Next')}
        </div>
      </div>
  )
}
