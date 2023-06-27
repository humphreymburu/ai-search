import { QueryFilter } from "@unep/utils/types/query-parameter.type";
import { useDispatch, useSelector, batch } from "react-redux";
import { setFilters } from "@unep/store/slices/Search/search-slice";
import { useTranslation } from 'next-i18next';
import { RootState } from "@unep/store/Store";
import React, { useEffect, useState } from "react";
//import { filters } from "@unep/bundles/search/Filters";
import { useRouter } from 'next/router';
import withSearchParameters from "../HOC/withSearchParameters";
import { omit } from "lodash";


type FilterProps = {
    singleFilter: QueryFilter;
    filterObject?: any;
    router: any;
    active: boolean
};

function Filter({ singleFilter,filterObject, active, router }: FilterProps) {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const routerLocal = useRouter();

    const { search } = useSelector((state: RootState) => state);

    const [singleName, setSingleName] = useState<string>(singleFilter.name!);

    const updateFilters = () => {
        let pathAsString: string[] = [];

        if (singleFilter.field_name === 'type') {
            const newPath = omit(filterObject, ['story_type', 'category_type', 'other_type']);
            newPath.type = singleFilter.name;

            pathAsString = Object.entries(newPath).map(
                ([key, value]: [string, string | undefined]) => {
                    return `${encodeURIComponent(key)}=${encodeURIComponent(value || '')}`;
                }
            );
        }

        if (singleFilter.field_name === 'story_type') {
            const newPath = omit(filterObject, ['type', 'category_type', 'other_type']);
            newPath.story_type = singleFilter.name;

            pathAsString = Object.entries(newPath).map(
                ([key, value]: [string, string | undefined]) => {
                    return `${encodeURIComponent(key)}=${encodeURIComponent(value || '')}`;
                }
            );
        }

        if (singleFilter.field_name === 'other_type') {
            const newPath = omit(filterObject, ['type', 'story_type', 'category_type']);
            newPath.other_type = singleFilter.name;

            pathAsString = Object.entries(newPath).map(
                ([key, value]: [string, string | undefined]) => {
                    return `${encodeURIComponent(key)}=${encodeURIComponent(value || '')}`;
                }
            );
        }

        if (singleFilter.field_name === 'category_type') {
            const newPath = omit(filterObject, ['type', 'story_type', 'other_type']);
            newPath.category_type = singleFilter.name;

            pathAsString = Object.entries(newPath).map(
                ([key, value]: [string, string | undefined]) => {
                    return `${encodeURIComponent(key)}=${encodeURIComponent(value || '')}`;
                }
            );
        }

        router.push(`/resources/filters/${pathAsString.join('/')}`, null, {
            shallow: true,
        });

        dispatch(setFilters(singleFilter))

    };


    const urlFilter = () => {
        if (filterObject) {
            const { type, story_type, other_type } = filterObject;


            if (type === 'press_release') {
                return 'Press Releases';
            } else if (type === 'event_item') {
                return 'Events';
            } else if (story_type === 'statements') {
                return 'Statements';
            } else if (story_type === 'videos') {
                return 'Videos';
            } else if (story_type === 'speech') {
                return 'Speeches';
            } else if (story_type === 'story') {
                return 'Stories';
            } else if (type === 'publications') {
                return 'Publications';
            } else if (other_type === 'topics') {
                return 'Topics';
            }
        }
        return '';
    };

    useEffect(() => {
        setSingleName(singleFilter.name!);

    }, [singleFilter.name]);

    const singlename = singleFilter.name;

    return (
        <button
            type="button"
            onClick={() => updateFilters()}
            className={`cursor-pointer inline-flex relative items-center py-2 px-4 w-full text-sm font-medium hover:bg-gray-100 hover:text-unep-blue focus:z-10 focus:ring-2 focus:text-unep-blue dark:border-gray-600 dark:hover:bg-gray-600 
            dark:hover:text-white dark:focus:ring-gray-500 dark:focus:text-white ${active ? 'text-unep-blue ring-1 dark:active:ring-blue-500' : ''}`}
        >
            {t(singleName)}
        </button>
    );
}

export default withSearchParameters(Filter);