import { useState, useEffect, useRef } from "react";
import {useDispatch} from "react-redux";

import SearchInput from "@unep/components/Form/SearchInput";

import {setKeyword} from "@unep/store/slices/Search/search-slice";

import {useTranslation} from 'next-i18next';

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
            />    
        </div>
    )
}

export default SearchBox;
