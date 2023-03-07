import React from 'react';
import { useDispatch, useSelector, batch } from 'react-redux';
import { RootState } from "@unep/store/Store";
import { setPaginationPayload } from "@unep/store/slices/Search/search-slice";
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

  const dispatch = useDispatch();

  //const { search: searchParameters } = useSelector((state: RootState) => state);

  const offset = useSelector((state: RootState) => state.search.pagination?.offset);

  const search = useSelector((state: RootState) => state.search);

  const totalPages = () => {
    const total =search.pagination?.total

    if (total) {
      return Math.ceil(total / 25);
    }
    return 1;
  }


  const handleNext = (offset) => {
    dispatch(setPaginationPayload({ offset: offset }));
  }

  const handlePrev = (offset) => {
    dispatch(setPaginationPayload({ offset: offset }));
  }


  return (
    <div className={'flex'}>
      <div
        className={'w-1/2 md:w-2/12 border-2 h-8 hover:text-unep-blue border-blue-100 flex px-2 text-sm uppercase justify-center items-center cursor-pointer'}
        onClick={() => {
          const total = totalPages();
          const newOffset = offset! - 1;
          const prev = (newOffset > 0) ? newOffset : 0;
          handlePrev(prev);
        }}
      >
        {t('Previous')}
      </div>

      <div className={'md:flex md:w-8/12 flex-grow flex items-center justify-center px-4'}>
        <div className={'mx-auto'}>
          {`Page ${offset! + 1} of ${totalPages()}`}
        </div>
      </div>

      <div
        className={'w-1/2 md:w-2/12 border-2 h-8 hover:text-unep-blue border-blue-100 flex flex-row-reverse justify-center px-2 text-sm uppercase items-center cursor-pointer'}

        onClick={() => {

          const total = totalPages();
          const newOffset = offset! + 1;
          const offSetValue = (newOffset < (total - 1)) ? newOffset : total - 1;
          handleNext(offSetValue);
        }}
      >
        {t('Next')}
      </div>
    </div>
  )
}
