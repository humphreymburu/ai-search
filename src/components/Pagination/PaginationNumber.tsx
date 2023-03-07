import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@unep/store/Store";


function PaginationNumber() {

  const { data } = useSelector((state: RootState) => state.search_results);  
  
  const total = useSelector((state: RootState) => state.search.pagination?.total);

   return (
     <p className="leading-8 text-base">Showing {data.length} of {total!.toLocaleString("en-US")} records</p>
  )
}


export default PaginationNumber;