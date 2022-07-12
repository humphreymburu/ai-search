import {useSelector, useDispatch} from "react-redux";
import {RootState} from "@unep/store/Store";
import {AggregationBucket} from "@unep/utils/types/search-result.type";
import SelectBox from "@unep/components/Form/SelectBox";
import React, { useState } from "react"
import { ValueType } from 'react-select';


import {
  setContentCountry,
  unsetContentCountry
} from "@unep/store/slices/Search/search-slice";
import { useTranslation } from 'next-i18next';



function Countries() {
  const { t } = useTranslation();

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

  type OptionValue = string | number;

  interface Option {
    label: string,
    value?: OptionValue
  }


  interface ArrayObjectSelectState {
    selectedOption: Option | null;
  }
  const [setOption, setSelectedOption] = useState(null);
  
  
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

    selectedStrings ? dispatch(setContentCountry(selectedStrings)) : dispatch(unsetContentCountry(selectedStrings))

    console.log(`sel:`, setOption);
  };

  return (
    <div className={'mb-4'}>
      <div className={'font-semibold uppercase text-sm'}>{t('Country')} </div>
        <div className={'pt-2'}>
                  <SelectBox 
                      dark={false}
                      isClearable={true}
                      isMulti= {true}
                      isSearchable={false}
                      options={mapOptions()}
                      backspaceRemovesValue={true}
                      value={setOption}
                      defaultValue={{ label: t('Countries'), value: t('Countries') }}
                      checked={search.countries.includes(selected)}
             onChange={(e) => {
                      let option = {};
                      option = e === null ? 'tags' : e;
                      //selectedLabelList: e && e.length > 0 ? e.map(x => x.label) : []
                      console.log("opto", option)
                      handleChange(option)
          }}

                      
                  />
          
                 
                  
        </div>
      </div>
  )
}

export default Countries;
