import React, { useRef, useLayoutEffect } from "react";

import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {useTranslation} from 'react-i18next';

function Search() {
  //const ref = useRef(null);
  const inputRef = useRef<HTMLInputElement>(null);


  useLayoutEffect(() => {
    //object can be null
    if (inputRef.current !== null) {
      inputRef.current.focus();
    }
  });

  const {t} = useTranslation();

  return (
    <div className='h-full mt-1 px-1.5	py-0 text-gray-500 text-sm italic min-w-100'>

      <form className="flex flex-row content-center items-center">


        <FontAwesomeIcon icon='search' className="inline-block text-white font-hairline text-base mr-1 leading-10"/>

        <input
          placeholder={t('Search')}
          type="text"
          ref={inputRef}

          onFocus={(ref) => {
ref.currentTarget.className
             = "text-white	delay-0.1 bg-darkgray inline-block shadow appearance-none w-32	py-2 px-3 leading-tight  h-full flex items-center px-2 py-2 italic";
          }}
          onBlur={(ref) => {
            ref.currentTarget.className = "text-white	 bg-darkgray inline-blockshadow appearance-none w-24.5 py-2 px-3 leading-tight focus:outline-none italic";
          }}


          onChange={(ref) => {
            ref.currentTarget.className = "text-white bg-darkgray inline-block shadow appearance-none  w-24.5 py-2 px-3 leading-tight focus:outline-none  h-full flex items-center px-2 py-2 italic";
          }}


          className="bg-darkgray inline-block shadow appearance-none w-24.5 py-2 px-3 leading-tight h-full flex items-center px-2 py-2 italic"
        />

      </form>


    </div>
  );
}

export default Search;
