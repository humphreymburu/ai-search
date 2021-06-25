import {FC} from "react";
import SearchBox from "./SearchBox";

const FacetWrapper: FC = () => {
  return (
      <div className={'mx-auto w-11/12 mt-4 bg-grey-100 px-5 py-3'}>
        <SearchBox/>
      </div>
  )
}

export default FacetWrapper;
