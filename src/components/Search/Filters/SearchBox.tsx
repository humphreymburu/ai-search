import { useState, useEffect, useRef } from "react";
import {useDispatch} from "react-redux";

import SearchInput from "@unep/components/Form/SearchInput";

import {setKeyword} from "@unep/store/slices/Search/search-slice";

import {useTranslation} from 'next-i18next';

import { useRouter } from 'next/router';


function SearchBox () {
    const dispatch = useDispatch();

    const {t} = useTranslation();

    const router = useRouter();

    const { locale, query } = router;

    const [keywordQuery, setKeywordQuery] = useState(query.keywords);

    useEffect(() => {
        console.log(query)
        const timeout = setTimeout(() => {
            dispatch(setKeyword(keywordQuery))
        }, 300);

        return () => {
            clearTimeout(timeout);
        };
    }, [keywordQuery]);

    return (
        <div className={'w-full mb-0'} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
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
