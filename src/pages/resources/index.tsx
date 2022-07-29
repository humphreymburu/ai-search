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
    setSearchResults,
    setSpeeches
} from "@unep/store/slices/Search/search-results.slice";
import FiltersWrapper from "@unep/components/Search/Filters";
import { setPaginationPayload } from "@unep/store/slices/Search/search-slice";
import PaginationNumber from '@unep/components/Pagination/PaginationNumber';

export const getStaticProps = async ({locale}) => {
    return {
        props: {
            ...await serverSideTranslations(locale, ['common']),
            locale,
            environment: process.env.NODE_ENV,
        }
    }
}

function Resources() {
    const router = useRouter();

    const { t } = useTranslation('common');

    const dispatch = useDispatch();

    const {keywords, filter, pagination, langcode, offset} = useSelector((state: RootState) => state.search);
    const {data:searchResultsData} = useSelector((state: RootState) => state.search_results);

    const queryParameters = useMemo(() => ({keywords, filter, langcode, offset}), [keywords,offset,filter])

    const fetcher = async (url, parameters) => axios.post(url, parameters);

    const {data} = useSWR(['/api/search', queryParameters], fetcher, {
        revalidateOnFocus: false,
        revalidateOnMount: true
    });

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
                <div className={'container max-w-{1400px} mx-auto leading-19 pl-4'}>{t("Resources")}</div>
            </div>
            <div className="container max-w-7xl flex flex-col md:flex-row mx-auto bg-white font-sans pt-6 mt-8">
                <div className="mx-auto w-11/12 md:w-full flex-grow py-6 px-0 md:px-8"><PaginationNumber /></div>
            </div>
            <div
                className={'container max-w-{1400px} flex flex-col-reverse md:flex-row-reverse mx-auto bg-white font-sans min-h-screen'}
            >
                <SearchResults />
                <FiltersWrapper />
            </div>
        </>

    )
}

export default Resources;


