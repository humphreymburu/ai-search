import Head from 'next/head';
import axios from "axios";
import { useDispatch, useSelector, batch } from 'react-redux';
import { useRouter } from 'next/router';
import { RootState } from '@unep/store/Store';
import { useEffect, useState, useMemo } from "react";
import { paramUpdater } from "@unep/utils/router";
import useSWR from "swr";
import SearchResults from "@unep/components/Search/Results";
import {
    setSearchResources,
    setSearchResults
} from "@unep/store/slices/Search/search-results.slice";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import PaginationNumber from "@unep/components/Pagination/PaginationNumber";
import FiltersWrapper from "@unep/components/Search/Filters";
import { setPaginationPayload } from "@unep/store/slices/Search/search-slice";

export const getStaticProps = async ({ locale }) => ({
    props: {
        ...await serverSideTranslations(locale, ['common']),
        locale,
        environment: process.env.NODE_ENV
    }
})


export default function Resources(props) {
    const router = useRouter();

    const { t } = useTranslation('common');

    const dispatch = useDispatch();

    // useEffect(() => {
    //     const {locale} = props
    //
    //     locale ? dispatch(setLangcode(locale)) : dispatch(setLangcode('en'));
    // }, [props])

    const { keywords, filter, pagination, langcode, offset } = useSelector((state: RootState) => state.search);

    const newOffset = pagination.offset; // offset alone from state did not work

    const queryParameters = useMemo(() => ({ keywords, filter, pagination, langcode, offset }), [keywords, newOffset])

    const fetcher = async (url, parameters) => axios.post(url, parameters);

    const { data, mutate } = useSWR(['/api/search/?search_type=dfs_query_then_fetch', queryParameters], fetcher, {
        revalidateOnFocus: false,
        revalidateOnMount: false
    });

    useEffect(() => {
        try {
            if (data) {
                const { searchResults, searchResources } = data.data;

                batch(() => {
                    dispatch(setSearchResults(searchResults.hits.hits));
                    dispatch(setSearchResources(searchResources.hits.hits));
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
                <div className={'container max-w-7xl mx-auto leading-19 pl-4 md:pl-0'}>{t("Resources")}</div>
            </div>
            <div className="container max-w-7xl flex flex-col md:flex-row mx-auto bg-white font-sans pt-6 mt-8">
                <div className="mx-auto w-11/12 md:w-full flex-grow py-6 px-0 md:px-8"><PaginationNumber /></div>
            </div>
            <div
                className={'container max-w-7xl flex flex-col md:flex-row-reverse mx-auto bg-white font-sans min-h-screen'}>

                <SearchResults />
                <FiltersWrapper />
            </div>
        </>

    )
}
