import {FC} from "react";
import SearchBox from "./SearchBox";
import Categories from "@unep/components/Search/Facets/Categories";
import Topics from "@unep/components/Search/Facets/Topics";
import Tags from "@unep/components/Search/Facets/Tags";
import Countries from "@unep/components/Search/Facets/Countries";
import Regions from "@unep/components/Search/Facets/Regions";
import PaginationNumber from '@unep/components/Pagination/PaginationNumber';


const FacetWrapper: FC = () => {
  return (
      <div className={'mx-auto w-11/12 md:w-80 mt-4 bg-grey-100 px-5 py-3'}>
        <Categories/>
        <Topics/>
        <Tags/>
        <Countries />
        <Regions />
      </div>
  )
}

/**
 *  <div className={'uppercase font-semibold pb-3 mt-2'}>Refine your search</div>
 */

export default FacetWrapper;
