import {useSelector, useDispatch} from "react-redux";
import {RootState} from "@unep/store/Store";
import {AggregationBucket} from "@unep/utils/types/search-result.type";
import SelectBox from "@unep/components/Form/SelectBox";
import React, { useState } from "react"

import {
  setContentCountry,
  unsetContentCountry
} from "@unep/store/slices/Search/search-slice";

function Countries() {

  const dispatch = useDispatch();

  const [selected, setSelected] = useState('')


  const {aggregations} = useSelector((state: RootState) => state.search_results);
  const { search } = useSelector((state: RootState) => state);


  // Get the countries from the aggregations
  const {countries} =aggregations;

  console.log("countries", countries)

  const mapOptions = () => {
    const q = countries.countries.buckets.map((bucket: AggregationBucket) => {
      const obj = {
        label: '',
        value: ''
      };

      obj.label = bucket.key;
      obj.value = bucket.key;

      return obj;
    })

    return q;
  }

  const options = mapOptions();




  function handleSelect(e) {
    setSelected(e.label)
    console.log(e.label)
  }

  return (
    <div className={'mb-4'}>
        <div className={'font-semibold uppercase text-sm'}>Country</div>
        <div className={'pt-2'}>
                  <SelectBox 
                      dark={false}
                      options={mapOptions()}
                      defaultValue={{ label: 'Country', value: 'Country' }}
                      checked={search.countries.includes(selected)}
                      onChange={(e) => {

console.log("e", e)

handleSelect(e.value)

                        if (e) {
                          dispatch(setContentCountry(e.label))
                        } else {
                          dispatch(unsetContentCountry(e.label))
                        }
                       
                      }}
                  />
          
                 
                  
        </div>
      </div>
  )
}

export default Countries;
