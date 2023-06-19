// @ts-nocheck
import {useEffect, useState, useRef,useMemo, useCallback} from "react";
import {useDispatch, useSelector} from "react-redux";
import SearchInput from "@unep/bundles/search/Form/SearchInput";
import {SearchSliceState, updateSearchParameters} from "@unep/store/slices/Search/search-slice";
import {useTranslation} from 'next-i18next';
import { useRouter } from 'next/router';
import { urlToSearchTerms } from "@unep/utils/router";


function SearchBox() {
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const router = useRouter();
    const { locale, asPath } = router;
    const search = useSelector((state) => state.search);
    const { keywords } = search;

    const processKeywordsFromURL = () => {
        const path = asPath.split('/');

        const keywordsIndex = path.findIndex((segment) => segment.startsWith('keywords='));

        if (keywordsIndex !== -1) {
            const encodedKeywords = path[keywordsIndex].split('=')[1];
            const keywords = decodeURIComponent(encodedKeywords);
            return keywords;
        }

        return '';
    };


    const keywordsFromURL = processKeywordsFromURL();

    const useDebounce = (callback, delay) => {
        const debounceTimerRef = useRef();

        useEffect(() => {
            return () => clearTimeout(debounceTimerRef.current);
        }, []);

        const debouncedCallback = useCallback(
            (...args) => {
                clearTimeout(debounceTimerRef.current);
                debounceTimerRef.current = setTimeout(() => {
                    callback(...args);
                }, delay);
            },
            [callback, delay]
        );

        return debouncedCallback;
    };

    const [inputValue, setInputValue] = useState(keywordsFromURL);

    const handleInputChange = (e) => {
        const value = e.target.value;
        setInputValue(value);
    };

    const debouncedUpdateURLKeyword = useDebounce((value) => {
        const encodedValue = encodeURIComponent(value);
        const encodeValue = encodedValue.replace(/%20/g, '+') // Encode the keywords value
        const newPath = asPath.replace(/\/keywords=.*/, '') + (encodeValue ? `/keywords=${encodeValue}` : '');
        
        router.push(newPath, undefined, { shallow: true });

        if (!search.keywords_read) {
            const searchObject = { ...search, ...urlToSearchTerms(asPath) };
            searchObject.keywords_read = true;

            if (searchObject.keywords === "") {
                searchObject.keywords = value;
            }

            dispatch(updateSearchParameters({ ...search, ...searchObject }));
        } else {
            dispatch(updateSearchParameters({ ...search, keywords: value }));
        }



    }, 500);

    useEffect(() => {
        debouncedUpdateURLKeyword(inputValue);
    }, [inputValue]);

    return (
        <div className="w-full mb-0" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <SearchInput
                id="searchId"
                type="search"
                placeholder={t('Search ...')}
                className="h-me"
                dark={false}
                value={inputValue}
                onChange={handleInputChange}
            />
        </div>
    );
}

export default SearchBox;
