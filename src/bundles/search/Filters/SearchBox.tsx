// @ts-nocheck
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import SearchInput from "@unep/bundles/search/Form/SearchInput";
import {SearchSliceState, updateSearchParameters} from "@unep/store/slices/Search/search-slice";
import {useTranslation} from 'next-i18next';
import { debounce } from "lodash";
import { useRouter } from 'next/router';
import {RootState} from "@unep/store/Store";
import {urlToSearchTerms} from "@unep/utils/router";
import {captureEvent} from "@unep/utils/analytics";

function SearchBox () {
    const dispatch = useDispatch();

    const {t} = useTranslation();

    const router = useRouter();

    const { locale, asPath } = router;

    const search = useSelector((state: RootState) => state.search);

    const {topbar_keywords} = search

    const getDefaultValue = () => {
        const path = urlToSearchTerms(asPath);

        if (path.keywords === "" && search.keywords !== "") {
            return search;
        }

        return path;
    }

    const [keywordQuery, setKeywordQuery] = useState<Partial<SearchSliceState>>(getDefaultValue());

    const handleChangeWithLib = debounce((val) => {
        if (!search.keywords_read) {
            const searchObject = {...search,...urlToSearchTerms(asPath)};
            searchObject.keywords_read = true;

            if (searchObject.keywords === "") {
                searchObject.keywords = val;
            }

            setKeywordQuery(searchObject);
            dispatch(updateSearchParameters({...search,...searchObject}))
        } else {
            dispatch(updateSearchParameters({...search,keywords:val}))
        }

        if(keywordQuery.keywords !== "" && !window.location.host.includes('localhost')) {
            captureEvent('search_keywords', { keywords: keywordQuery })
        }
    }, 500);

    const handleChange = (e) => {
        setKeywordQuery({...keywordQuery, keywords: e.target.value})

        handleChangeWithLib(e.target.value)
    };

    useEffect(() => {
        setKeywordQuery({...keywordQuery, keywords: topbar_keywords})
        handleChangeWithLib(topbar_keywords)
    },[topbar_keywords])

    return (
        <div className={'w-full mb-0'} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <SearchInput
                id={'searchId'}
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
