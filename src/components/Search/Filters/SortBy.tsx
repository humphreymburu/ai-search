import { useSelector, useDispatch } from "react-redux";
import SelectBox from "@unep/components/Form/SelectBox";
import React, { useState } from "react"
import { useTranslation } from 'next-i18next';
import {
    setContentSort,
    unsetContentSort,
} from "@unep/store/slices/Search/search-slice";


function SortBox() {

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const [setOption, setSelectedOption] = useState<any>([]);

    const sortOptions = [
        {
            "value": "date",
            "label": "Date"
        },
        {
            "value": "relevance",
            "label": "Best Match"
        }
    ]


    const mapOptions = () => {
        const q = sortOptions.map(item => {
            const obj = {
                label: '',
                value: ''
            };

            obj.label = item.label;
            obj.value = item.value;

            return obj;
        })

        return q;
    }

    const handleChange = (selectedOption) => {
        setSelectedOption(selectedOption);
        let selected = selectedOption.value;
        selectedOption.value !== '' ? dispatch(setContentSort(selected)) : dispatch(unsetContentSort(selected))
    };

    return (
        <div className="container flex flex-wrap justify-end  align-center lg:space-x-2 space-x-0 items-center mx-auto mb-4">
            <div className={'font-medium text-sm'}>Sort by:</div>
            <div className={'lg:w-1/6 w-full'}>
                <SelectBox
                    dark={false}
                    defaultValue={mapOptions[0]}
                    options={mapOptions()}
                    isMulti={false}
                    backspaceRemovesValue={false}
                    isClearable={false}
                    value={setOption}
                    id={setOption}
                    instanceId={setOption}
                    isSearchable={false}
                    filterOption={({ label }, input) => {
                        return (
                            label.toLowerCase().includes(input.toLowerCase())
                        );
                    }}
                    onChange={(e) => {
                        let option = {};
                        option = e === null ? 'tags' : e;
                        handleChange(option)
                    }}
                />
            </div>
        </div>
    )
}

export default SortBox;
