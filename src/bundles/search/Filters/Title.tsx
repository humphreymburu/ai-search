import React from 'react'
import { RootState } from "@unep/store/Store";
import { useSelector } from "react-redux";


function Title() {


const { search, search_results } = useSelector((state: RootState) => state);

  return (
      <div className="flex flex-wrap pb-6">
          <h6 className="text-3xl leading-7 font-bold">
              {search.filter?.name !== 'All' && search.filter?.name}
          </h6>
      </div>
  )
}


export default Title