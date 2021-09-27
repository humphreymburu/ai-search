import { FC, useEffect, useCallback, useState } from "react";
import { useDispatch } from "react-redux";
import { debounce } from 'lodash';

import {setKeyword, setPaginationPayload} from "@unep/store/slices/Search/search-slice";

const SearchBox: FC = () => {
  const dispatch = useDispatch();

  const [query, setQuery] = useState('');

  const changeHandler = () => {
    dispatch(setKeyword(query))
    dispatch(setPaginationPayload({offset: 0}))
  }

  const keywordHandler = useCallback(debounce(changeHandler, 500), [query])

  useEffect(() => {
    keywordHandler();

    return keywordHandler.cancel;
  },[query])

  return (
      <div className={'w-full mb-4'}>
        <div>Keyword(s)</div>

        <input
            type={'search'}
            className={'form-input h-10 w-full'}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
            }}
        />
      </div>
  )
}

export default SearchBox;
