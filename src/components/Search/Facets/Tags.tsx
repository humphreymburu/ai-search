import {useSelector, useDispatch} from "react-redux";
import {RootState} from "@unep/store/Store";
import {AggregationBucket} from "@unep/utils/types/search-result.type";
import SelectBox from "@unep/components/Form/SelectBox";
import React, { useState } from "react"

import {
  setContentTag,
  unsetContentTag
} from "@unep/store/slices/Search/search-slice";

import { useTranslation } from 'next-i18next';


function Tags() {

  const { t } = useTranslation();

  const dispatch = useDispatch();

  const [selected, setSelected] = useState('')


  const {aggregations} = useSelector((state: RootState) => state.search_results);
  const { search } = useSelector((state: RootState) => state);


  // Get the topics from the aggregations
  const {tags} =aggregations;

  const mapOptions = () => {
    const q = tags.tags.buckets.map((bucket: AggregationBucket) => {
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
   // console.log(e.label)
  }

  return (
    <div className={'mb-4'}>
        <div className={'font-semibold uppercase text-sm'}>{t('Tags')}</div>
        <div className={'pt-2'}>
                  <SelectBox 
                      dark={false}
                      options={mapOptions()}
                      
                      defaultValue={{ label: t('Tags'), value: t('Tags') }}
                      checked={search.tags.includes(selected)}
                      onChange={(e) => {

console.log("e", e)

handleSelect(e.value)

                        if (e) {
                          dispatch(setContentTag(e.label))
                        } else {
                          dispatch(unsetContentTag(e.label))
                        }
                       
                      }}
                  />
          
                 
                  
        </div>
      </div>
  )
}

export default Tags;
