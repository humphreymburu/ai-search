import React, { useRef, useLayoutEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'next-i18next';
import { FC, useEffect, useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@unep/store/Store";
import { setKeyword, setPaginationPayload } from "@unep/store/slices/Search/search-slice";
import { debounce } from 'lodash';
import { useRouter } from 'next/router'



function Search() {


  const { aggregations } = useSelector((state: RootState) => state.search_results);

  const { search } = useSelector((state: RootState) => state);
  
  

  const dispatch = useDispatch();

  const [query, setQuery] = useState('');

  const changeHandler = () => {
    dispatch(setKeyword(query))
    dispatch(setPaginationPayload({ offset: 0 }))
  }

  const keywordHandler = useCallback(debounce(changeHandler, 500), [query])

  useEffect(() => {
    keywordHandler();

    return keywordHandler.cancel;
  }, [query])


  //const ref = useRef(null);
  const inputRef = useRef<HTMLInputElement>(null);


  useLayoutEffect(() => {
    //object can be null
    if (inputRef.current !== null) {
      //inputRef.current.focus();
    }
  });

  const { t } = useTranslation();


  return (
    <div className='h-full mt-1 px-1.5	py-0 text-gray-500 text-sm italic min-w-100'>

      <form className="flex flex-row content-center items-center">


        <FontAwesomeIcon icon='search' className="inline-block text-white font-hairline text-base mr-1 leading-10" />

        <input
          placeholder={t('Search...')}
          type="text"
          ref={inputRef}

          onFocus={(ref) => {
            ref.currentTarget.className
              = "text-white	delay-0.1 bg-darkgray border-transparent leading-tight focus:border-transparent focus:ring-0 inline-block shadow outline-0 appearance-none w-32	py-2 px-3 leading-tight  h-full flex items-center px-2 py-1.6 italic";
          }}
          onBlur={(ref) => {
            ref.currentTarget.className = "text-white	 border-transparent focus:border-transparent focus:ring-0 bg-darkgray  outline-0 inline-blockshadow border-transparent appearance-none w-24.5 py-1.6 px-3 leading-tight italic";
          }}

          onChange={(e) => {
            //ref.currentTarget.className = "text-white bg-darkgray inline-block shadow appearance-none  w-24.5 py-2 px-3 leading-tight focus:outline-none  h-full flex items-center px-2 py-2 italic";
            setQuery(e.target.value)

          }}

          className="bg-darkgray shadow border-transparent focus:border-transparent focus:ring-0
          appearance-none w-24.5 py-1.6 px-3 leading-tight h-full flex items-center italic"
        />


      </form>


    </div>
  );
}

export default Search;
