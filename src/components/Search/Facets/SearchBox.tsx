import { FC } from "react";
import { useDispatch, useSelector } from "react-redux";

import { RootState } from "@unep/store/Store";
import {setKeyword} from "@unep/store/slices/Search/search-slice";

const SearchBox: FC = () => {
  const dispatch = useDispatch();

  const { keywords } = useSelector((state: RootState) => state.search);

  return (
      <div className={'w-full'}>
        <div>Keyword(s)</div>

        <input
            type={'search'}
            className={'form-input h-10 w-full'}
            value={keywords}
            onChange={(e) => {
              dispatch(setKeyword(e.target.value))
            }}
        />
      </div>
  )
}

export default SearchBox;
