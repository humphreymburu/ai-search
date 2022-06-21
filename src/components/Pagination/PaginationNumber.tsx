import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@unep/store/Store";

function PaginationNumber() {

  const { data } = useSelector((state: RootState) => state.search_results);


   return (
     <p className="leading-8	text-base">Showing {data.length} of 25</p>
  )
}


export default PaginationNumber;