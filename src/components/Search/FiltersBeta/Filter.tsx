import { QueryFilter } from "@unep/utils/types/query-parameter.type";
import { useDispatch, useSelector, batch } from "react-redux";
import { setFilters, unsetStoryType, unsetResourceType, unsetType } from "@unep/store/slices/Search/search-slice";
import { useTranslation } from 'next-i18next';
import { RootState } from "@unep/store/Store";
import React, { useEffect, useRef, useState } from "react";
import { filters } from "@unep/components/Search/Filters";
import { useRouter } from 'next/router';


type FilterProps = {
    singleFilter: QueryFilter,
    active: boolean,
    routerFilter?: string
}

export default function Filter({ singleFilter, active, routerFilter }: FilterProps) {

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const router = useRouter();

    const { search, search_results } = useSelector((state: RootState) => state);

    useEffect(() => {

        if (routerFilter) {

            let urlFilter = {}

            urlFilter = filters.filter(obj => {
                return obj.name === routerFilter
            })

            dispatch(setFilters(urlFilter[0]))
        }

    }, []);

    const updateFilters = () => {
        if (routerFilter) {

            batch(() => {
                dispatch(unsetStoryType(''))
                dispatch(unsetResourceType(''))
                dispatch(unsetType(''))
            })

            router.push(`/resources`, undefined, { shallow: true })
        }
        dispatch(setFilters(singleFilter))
    }

    const singleName = singleFilter.name!;


    return (
        <button type="button"
            onClick={() => updateFilters()}
            className={`cursor-pointer inline-flex relative items-center py-2 px-4 w-full text-sm font-medium hover:bg-gray-100 hover:text-unep-blue focus:z-10 focus:ring-2 focus:text-unep-blue dark:border-gray-600 dark:hover:bg-gray-600 
            dark:hover:text-white dark:focus:ring-gray-500 dark:focus:text-white ${active ? 'text-unep-blue ring-1 dark:active:ring-blue-500' : ''}`}
        >
            {t(singleName)}
        </button>
    )

}
