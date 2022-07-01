import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@unep/store/Store";
import { AggregationBucket } from "@unep/utils/types/search-result.type";
import SelectBox from "@unep/components/Form/SelectBox";
import React, { useState } from "react"
import { useTranslation } from 'next-i18next';
import Select, { ValueType } from 'react-select';

import {
    setContentRegion,
    unsetContentRegion
} from "@unep/store/slices/Search/search-slice";

function Regions() {

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const [selected, setSelected] = useState('')


    const { aggregations } = useSelector((state: RootState) => state.search_results);
    const { search } = useSelector((state: RootState) => state);


    // Get the topics from the aggregations
    const { regions } = aggregations;

    const mapOptions = () => {
        const q = regions.regions.buckets.map((bucket: AggregationBucket) => {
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

        selectedStrings ? dispatch(setContentRegion(selectedStrings)) : dispatch(unsetContentRegion(selectedStrings))

        console.log(`sel:`, setOption);
    };


    return (
        <div className={'mb-4'}>
            <div className={'font-semibold uppercase text-sm'}>{t('Region')}</div>
            <div className={'pt-2'}>
                <SelectBox
                    dark={false}
                    isMulti={true}
                    backspaceRemovesValue={true}
                    isClearable={true}
                    value={setOption || ""}
                    isSearchable={false}
                    options={mapOptions()}
                    defaultValue={{ label: t('regions'), value: t('regions') }}
                    //defaultValue={selectedOption}
                    checked={search.regions.includes(selected)}
                    onChange={(e) => {
                        let option = {};
                        option = e === null ? 'regions' : e;
                        //selectedLabelList: e && e.length > 0 ? e.map(x => x.label) : []
                        console.log("opto", option)
                        handleChange(option)
                    }}
                />



            </div>
        </div>
    )
}

export default Regions;
