import React from 'react';
import { useDispatch, useSelector, batch } from 'react-redux';
import { RootState } from "@unep/store/Store";
import {setOffset, setPaginationPayload} from "@unep/store/slices/Search/search-slice";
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

  const { offset, pagination } = useSelector((state: RootState) => state.search);

  const totalPages = () => {
    const total = pagination.total

    if (total) {
      return Math.ceil(total / 25);
    }

    return 1;
  }


  const handleNext = () => {
    dispatch(setOffset(offset + 1));
  }

  const handlePrev = () => {
    dispatch(setOffset(offset - 1));
  }


  return (
    <div className={'flex'}>
      <div
        className={'w-1/2 md:w-2/12 border-2 h-8 border-blue-100 flex px-2 text-sm uppercase items-center cursor-pointer'}
        onClick={handlePrev}
      >
        {t('Previous')}
      </div>

      <div className={'hidden md:block md:w-8/12 flex-grow flex items-center justify-center px-4'}>
        <div className={'mx-auto'}>
          {`Page ${offset + 1} of ${totalPages()}`}
        </div>
      </div>

      <div
        className={'w-1/2 md:w-2/12 border-2 h-8 border-blue-100 flex flex-row-reverse px-2 text-sm uppercase items-center cursor-pointer'}
        onClick={handleNext}
      >
        {t('Next')}
      </div>
    </div>
  )
}
