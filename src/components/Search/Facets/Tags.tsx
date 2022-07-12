import {useSelector, useDispatch} from "react-redux";
import {RootState} from "@unep/store/Store";
import {AggregationBucket} from "@unep/utils/types/search-result.type";
import SelectBox from "@unep/components/Form/SelectBox";
import React, { useState } from "react"
import Select, { ValueType } from 'react-select';

import {
  setContentTag,
  unsetContentTag
} from "@unep/store/slices/Search/search-slice";

import { useTranslation } from 'next-i18next';


function Tags() {

  const { t } = useTranslation();

  const dispatch = useDispatch();

  const [selected, setSelected] = useState('')


  const {tags } = useSelector((state: RootState) => state.search_results.aggregations.tags);
  const { search } = useSelector((state: RootState) => state);

  console.log("states",useSelector((state: RootState) => state))


  // Get the topics from the aggregations

  console.log("tagg aggre", tags)

  const mapOptions = () => {
    const q = tags.buckets.map((bucket: AggregationBucket) => {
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


console.log("optionss", mapOptions)



  interface StringOption {
    label: string;
    value: string;
  }

  const [setOption, setSelectedOption] = useState<any>([]);
  
  
  const unique = (uniqueOptions) => {
    
    uniqueOptions.forEach((element) => {
      if (!uniqueOptions.includes(element)) {
        uniqueOptions.push(element);
      }
    });

    return uniqueOptions

  }



  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);

    console.log("ol", selectedOption.value)

    selectedOption = unique(selectedOption)

    const selected = selectedOption.length > 0 ? selectedOption.map(x => x.value) : []
    

    console.log(selected.toString(), "seloo")

    const selectedStrings = selected.toString();

    console.log(selectedStrings.length, "lengthy")

    selectedStrings ? dispatch(setContentTag(selectedStrings)) : dispatch(unsetContentTag(selectedStrings)) 

    console.log(`sel:`, setOption);
  };

  

  /**  working
  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);

    console.log("ol", selectedOption.value)

    setOption === 'tags' ? dispatch(unsetContentTag(selectedOption.value)) : dispatch(setContentTag(selectedOption.value))
    
    console.log(`Option selectedz:`, setOption);
  };
*/

  return (
    <div className={'mb-4'}>
        <div className={'font-semibold uppercase text-sm'}>{t('Tags')}</div>
        <div className={'pt-2'}>
                  <SelectBox 
                      dark={false}
          isMulti={true}
                      backspaceRemovesValue={true}
                      isClearable={true}
          value={setOption || ""}
          isSearchable={false}
                      options={mapOptions()}
                      defaultValue={{ label: t('Tags'), value: t('Tags') }}
          //defaultValue={selectedOption}
          checked={search.tags.includes(selected)}

        
     
          onChange={(e) => {
            let option = {};
            option = e === null ? 'tags' : e;
            //selectedLabelList: e && e.length > 0 ? e.map(x => x.label) : []
            console.log("opto", option)
            handleChange(option)
          }}


          /** working
          onChange={(e) => {
            let option = e === null ? 'tags' : e;
            handleChange(option)
          }}
*/
        /**
          onChange={(selectedOption) => {
            //const value = (selectedOption as Option).value;

            const defaultTags = 'tags';

            let option = selectedOption === null ? defaultTags : selectedOption.value;
            
            handleChange(option);

            console.log(`Optionccc:`, option);

            if (option) {
              dispatch(setContentTag(option))
            } else {
              dispatch(unsetContentTag(option))
            }
          }}

           */
                  />
          
     

                  
        </div>
      </div>
  )
}

export default Tags;
