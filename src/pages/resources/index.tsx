import Head from 'next/head';
import axios from "axios";
import {useDispatch, useSelector, batch} from 'react-redux';
import {useRouter} from 'next/router';
import {serverSideTranslations} from "next-i18next/serverSideTranslations";
import {useTranslation} from "next-i18next";
import useSWR from "swr";

import {RootState} from '@unep/store/Store';
import React, {useEffect, useMemo} from "react";
import {paramUpdater} from "@unep/utils/router";
import SearchResults from "@unep/components/Search/Results";
import {
    setPeopleResults,
    setSearchResources,
    setSearchResults
} from "@unep/store/slices/Search/search-results.slice";
import FiltersWrapper from "@unep/components/Search/Filters";
import { setPaginationPayload } from "@unep/store/slices/Search/search-slice";

export const getStaticProps = async ({locale}) => {
    const baseURL = process.env.BASE_URL || "https://www.unep.org"

    const originalPayload = {
        keywords: "",
        langcode: "en",
        pagination: {
            offset: 0
        }
    }

    let response = {};

    try {
        const axiosResponse = await axios.post(`${baseURL}/api/search`, originalPayload)

        const {searchResults, searchResources, people} = axiosResponse.data

        response = {
            searchResults,
            searchResources,
            people
        }
    } catch (e) {
        // send data to sentry
    }


    return {
        props: {
            ...await serverSideTranslations(locale, ['common']),
            locale,
            environment: process.env.NODE_ENV,
            fallback: response
        }
    }
}


function Resources({fallback}) {
    const router = useRouter();

    const { t } = useTranslation('common');

    const dispatch = useDispatch();

    const {keywords, filter, pagination, langcode, offset} = useSelector((state: RootState) => state.search);
    const {data:searchResultsData} = useSelector((state: RootState) => state.search_results);

    const queryParameters = useMemo(() => ({keywords, filter, langcode, offset}), [keywords,offset,filter])

    const fetcher = async (url, parameters) => axios.post(url, parameters);

    const {data} = useSWR(['/api/search', queryParameters], fetcher, {
        revalidateOnFocus: false,
        revalidateOnMount: false
    });

    /**
     * Duplicates code from the swr callback to update the state.
     *
     * @todo extract this to a separate method.
     */
    useEffect(() => {
        try {
            // if (searchResultsData.length === 0) {
            //     batch(() => {
            //         dispatch(setSearchResults(fallback.searchResults?.hits.hits));
            //         dispatch(setSearchResources(fallback.searchResources?.hits.hits));
            //         dispatch(setPeopleResults(fallback.people?.hits.hits));
            //     });
            // }
        } catch (e) {

        }

    }, [fallback])

    useEffect(() => {
        try {
            if (data) {
                const { searchResults, searchResources, people } = data.data;

                batch(() => {
                    dispatch(setSearchResults(searchResults?.hits.hits));
                    dispatch(setSearchResources(searchResources?.hits.hits));
                    dispatch(setPeopleResults(people?.hits.hits));
                    dispatch(setPaginationPayload({ total: searchResults.hits.total.value }))
                });
            }
        } catch (error) {

        }
    }, [data])

    /**
     * Handle URL parameters.
     *
     * Should be triggered only once
     */
    useEffect(() => {
        const params = paramUpdater({ keywords, filter, pagination, langcode, offset });

        router.push(`/resources?searchParams=${params}`, undefined, { shallow: true })
    }, [keywords, filter])


    return (
        <>
            <Head>
                <title>Resources</title>
            </Head>

            <div className={'py-13 bg-unep-blue text-white flex justify-start items-center text-5xl font-bold mx-auto'}>
                <div className={'container max-w-7xl mx-auto leading-19 pl-4'}>{t("Resources")}</div>
            </div>
            <div
                className={'container max-w-7xl flex flex-col-reverse md:flex-row-reverse mx-auto bg-white font-sans min-h-screen'}>

                <SearchResults />
                <FiltersWrapper />
            </div>
        </>

    )
}

export default Resources;
