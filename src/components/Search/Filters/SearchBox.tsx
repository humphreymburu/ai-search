import { useState, useEffect, useRef } from "react";
import {useDispatch, useSelector} from "react-redux";

import SearchInput from "@unep/components/Form/SearchInput";

import {updateSearchParameters} from "@unep/store/slices/Search/search-slice";

import {useTranslation} from 'next-i18next';

import { useRouter } from 'next/router';
import {RootState} from "@unep/store/Store";


function SearchBox () {
    const dispatch = useDispatch();

    const {t} = useTranslation();

    const router = useRouter();

    const { locale } = router;

    const {keywords} = useSelector((state: RootState) => state.search);

    const [keywordQuery, setKeywordQuery] = useState(keywords);

    useEffect(() => {
        const queryText = keywordQuery ? keywordQuery : '';

        // const timeout = setTimeout(() => {
        //     dispatch(setKeyword(queryText))
        // }, 300);

        // return () => {
        //     clearTimeout(timeout);
        // };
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
                    updateSearchParameters({
                        keywords: e.target.value
                    })
                }}
            />
        </div>
    )
}

export default SearchBox;
