// @ts-nocheck
import {useState} from "react";
import { debounce } from "lodash";
import SearchInput from "@unep/bundles/search/Form/SearchInput";
import withSearchParameters from "@unep/bundles/search/HOC/withSearchParameters";
import {useTranslation} from 'next-i18next';
import { removeSpaces } from "../utils/keywords";

function SearchBox({filterObject, router}) {
    const { t } = useTranslation();

    const [keywords, setKeywords] = useState(filterObject?.keywords || '');

    const handleDebouncedChange = debounce((val) => {
        const newPath = {...filterObject, ...{ keywords: removeSpaces(val) }}

        // Convert object to path
        const pathAsString = Object.keys(newPath).map((key) => {
            return `${key}=${newPath[key]}`
        })

        router.push(`/resources/filters/${pathAsString.join('/')}`,null,{
            shallow: true
        })
    }, 500);

    const handleChange = (e) => {
        setKeywords(e.target.value);
        handleDebouncedChange(e.target.value)
    };

    return (
        <div className="w-full mb-0" dir={router.locale === 'ar' ? 'rtl' : 'ltr'}>
            <SearchInput
                id="searchId"
                type="search"
                placeholder={t('Search ...')}
                className="h-me"
                dark={false}
                value={keywords.replace('+',' ')}
                onChange={handleChange}
            />
        </div>
    );
}

export default withSearchParameters(SearchBox);
