import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@unep/store/Store";


function PaginationNumber() {

  const { data } = useSelector((state: RootState) => state.search_results);

  const { search } = useSelector((state: RootState) => state);

   return (
     <p className="leading-8 text-base">Showing {data.length} of 25 of {search.pagination.total!} records</p>
  )
}


export default PaginationNumber;