import { useState, useEffect, useRef } from "react";
import {useDispatch} from "react-redux";

import SearchInput from "@unep/components/Form/SearchInput";

import {setKeyword} from "@unep/store/slices/Search/search-slice";

import {useTranslation} from 'next-i18next';

import SearchInputSort from "@unep/components/Form/SearchInputSort";

import Dropdown from "@unep/components/Form/DropDown";


function SearchBox () {
    const dispatch = useDispatch();

    const {t} = useTranslation();

    const [keywordQuery, setKeywordQuery] = useState('');

    useEffect(() => {
        const timeout = setTimeout(() => {
            dispatch(setKeyword(keywordQuery))
        }, 300);

        return () => {
            clearTimeout(timeout);
        };
    }, [keywordQuery]);

    const [setOption, setSelectedOption] = useState<any>([]);

    const sortOptions = [
        {
            "value": "date",
            "label": "Date"
        },
        {
            "value": "relevance",
            "label": "Relevance"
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

        console.log("ol", selectedOption.value)
        let selected = selectedOption.value;

        //selectedOption.value !== '' ? dispatch(setContentSort(selected)) : dispatch(unsetContentSort(selected))


        console.log(`sel:`, setOption);
    };

    //hide and show dropdown
    const [isOpen, setOpen] = useState(false);

    const dropDown = useRef<any>(null);

    useEffect(() => window.addEventListener('click', ev => {
        if (dropDown.current && dropDown.current.contains(ev.target)) { setOpen(!isOpen) }
        else { setOpen(false) }
    }));

    const toggle = (event) => {
        event.stopPropagation()
        setOpen(!isOpen)
    }

    return (
        <div className={'w-full mb-0'}>
            <SearchInput
                type={'search'}
                placeholder={t('Search ...')}
                className={'h-me'}
                dark={false}
                value={keywordQuery}
                onChange={(e) => {
                    setKeywordQuery(e.target.value)
                }}
                onClick={toggle}
            />

            {isOpen && (
                <Dropdown
                    label={'Sort by'}
                    options={sortOptions}
                />
            )}

            
        </div>
    )
}

export default SearchBox;
