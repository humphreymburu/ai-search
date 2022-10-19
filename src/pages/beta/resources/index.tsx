import Head from 'next/head';
import axios from "axios";
import {useDispatch, useSelector, batch} from 'react-redux';
import {useRouter} from 'next/router';
import {useTranslation} from "next-i18next";
import useSWR from "swr";

import {RootState} from '@unep/store/Store';
import React, {useEffect, useMemo, useState} from "react";
import SearchResults from "@unep/components/Search/Results";
import {
    setPeopleResults,
    setSearchResources,
    setSearchResults,
    setSpeeches
} from "@unep/store/slices/Search/search-results.slice";
import FiltersWrapper from "@unep/components/Search/Filters";
import {
    SearchSliceState,
    setPaginationPayload,
    updateSearchParameters
} from "@unep/store/slices/Search/search-slice";
import {urlToSearchTerms} from "@unep/utils/router";


function Resources() {
    const router = useRouter();

    const dispatch = useDispatch();

    const { locale, asPath } = router;

    const { t } = useTranslation('common');

    const currentSearchParameters = useSelector((state: RootState) => state.search);

    const { keywords, filter, pagination, langcode, tags, region, resource_type, story_type, topic, sort} = currentSearchParameters

    const { offset, limit, total } = pagination;

    const queryParameters = useMemo(() => (
        {
          keywords, filter, langcode, offset, limit, total, tags, resource_type, story_type, topic, region, sort
        }
    ), [keywords, filter, langcode, offset, limit, total, tags, resource_type, story_type, topic, region, sort])

    const fetcher = async (url, parameters) => axios.post(url, parameters);

    const {data} = useSWR(['/api/search', queryParameters], fetcher, {
        revalidateOnFocus: false,
        revalidateOnMount: true
    });

    const [searchParameters, setSearchParameters] = useState<Partial<SearchSliceState>>({})

    useEffect(() => {
        try {
            if (data) {
                const { searchResults, searchResources, people, speeches } = data.data;

                batch(() => {
                    dispatch(setSearchResults(searchResults?.hits.hits));
                    dispatch(setSearchResources(searchResources?.hits.hits));
                    dispatch(setPeopleResults(people?.hits.hits));
                    dispatch(setSpeeches(speeches?.hits.hits));
                    dispatch(setPaginationPayload({ total: searchResults.hits.total.value }))
                });
            }
        } catch (error) {

        }
    }, [data])

    /**
     * Handle URL parameters.
     *
     * @todo Should be triggered only once
     */
    useEffect(() => {
        console.log(urlToSearchTerms(asPath));

        setSearchParameters({...urlToSearchTerms(asPath)});
    }, [])

    useEffect(() => {
        dispatch(updateSearchParameters(searchParameters))
    }, [searchParameters])

    return (
        <>
            <Head>
                <title>Resources</title>
                <link rel="shortcut icon" href="https://www.unep.org/themes/custom/UNEP_3Spot/favicon.ico"/>
                <link rel="canonical" href="https://www.unep.org/resources"/>
            </Head>

            <div className={'py-13 bg-unep-blue text-white flex justify-start items-center text-5xl font-bold mx-auto'} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                <div className={'container sub-container mx-auto leading-19 pl-4 sm:pl-0'}>{t("Resources")}</div>
            </div>

            <div
                className={'container sub-container flex flex-col-reverse md:flex-row-reverse mx-auto bg-white font-sans min-h-screen'}
            >
                <SearchResults />
                <FiltersWrapper />
            </div>
        </>

    )
}

export default Resources;




