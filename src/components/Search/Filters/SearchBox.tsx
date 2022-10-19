import { useState, useEffect, useRef } from "react";
import {useDispatch, useSelector} from "react-redux";

import SearchInput from "@unep/components/Form/SearchInput";

import {SearchSliceState, updateSearchParameters} from "@unep/store/slices/Search/search-slice";

import {useTranslation} from 'next-i18next';
import { debounce } from "lodash";

import { useRouter } from 'next/router';
import {RootState} from "@unep/store/Store";
import {urlToSearchTerms} from "@unep/utils/router";


function SearchBox () {
    const dispatch = useDispatch();

    const {t} = useTranslation();

    const router = useRouter();

    const { locale, asPath } = router;

    const search = useSelector((state: RootState) => state.search);

    const [keywordQuery, setKeywordQuery] = useState<Partial<SearchSliceState>>({
        ...{
            keywords: "",
            offset: 0
        },
        ...urlToSearchTerms(asPath)
    });

    const handleChangeWithLib = debounce(() => {
        dispatch(updateSearchParameters({...search,keywords:keywordQuery}))
    }, 200);

    const handleChange = (e) => {
        setKeywordQuery(e.target.value)
        //dispatch(updateSearchParameters({...search,keywords:keywordQuery}))

        handleChangeWithLib()
    };

    // useEffect(() => {
    //     console.log('set')
    //     setKeywordQuery(search.keywords)
    // }, [search])

    // useEffect(() => {
    //     const queryText = keywordQuery ? keywordQuery : '';
    //
    //     const timeout = setTimeout(() => {
    //         dispatch(updateSearchParameters({...search,keywords:queryText}))
    //     }, 300);
    //
    //     return () => {
    //         clearTimeout(timeout);
    //     };
    // }, [keywordQuery]);

    return (
        <div className={'w-full mb-0'} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <SearchInput
                type={'search'}
                placeholder={t('Search ...')}
                className={'h-me'}
                dark={false}
                value={keywordQuery.keywords}
                onChange={handleChange}
            />
        </div>
    )
}

export default SearchBox;
