import {FC} from "react";
import SearchBox from "./SearchBox";
import Categories from "@unep/components/Search/Facets/Categories";
import Topics from "@unep/components/Search/Facets/Topics";
import Tags from "@unep/components/Search/Facets/Tags";

const FacetWrapper: FC = () => {
  return (
      <div className={'mx-auto w-11/12 md:w-80 mt-4 bg-grey-100 px-5 py-3'}>
        <SearchBox/>
        <Categories/>
        <Topics/>
        <Tags/>
      </div>
  )
}

export default FacetWrapper;
