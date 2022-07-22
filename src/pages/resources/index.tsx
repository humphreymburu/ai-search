import Head from 'next/head';
import axios from "axios";
import {useDispatch, useSelector, batch} from 'react-redux';
import {useRouter} from 'next/router';

import FacetWrapper from "@unep/components/Search/Facets";
import {RootState} from '@unep/store/Store';
import {useEffect, useState} from "react";
import {paramUpdater} from "@unep/utils/router";
import useSWR from "swr";
import SearchResults from "@unep/components/Search/Results";
import {
    setSearchResources,
    setSearchResults
} from "@unep/store/slices/Search/search-results.slice";
import {setLangcode} from "@unep/store/slices/Search/search-slice";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";
import {useTranslation} from "next-i18next";
import PaginationNumber from "@unep/components/Pagination/PaginationNumber";

export const getStaticProps = async ({locale}) => ({
    props: {
        ...await serverSideTranslations(locale, ['common']),
        locale,
        environment: process.env.NODE_ENV
    }
})


export default function Resources(props) {
    const router = useRouter();

    const {t} = useTranslation('common');

    const dispatch = useDispatch();

    // useEffect(() => {
    //     const {locale} = props
    //
    //     locale ? dispatch(setLangcode(locale)) : dispatch(setLangcode('en'));
    // }, [props])

    const {keywords, filter, pagination} = useSelector((state: RootState) => state.search);
    console.log(keywords)

    const fetcher = async (url, parameters) => axios.post(url, parameters);

    const { data } = useSWR(['/api/search/?search_type=dfs_query_then_fetch', {keywords, filter, pagination}], fetcher, {
        revalidateOnFocus: false,
        revalidateOnMount: false
    });

    useEffect(() => {
        async function fetchSearchResults() {
            try {
                if (data) {
                    const {searchResults, searchResources} = data.data;

                    batch(() => {
                        dispatch(setSearchResults(searchResults.hits.hits));
                        dispatch(setSearchResources(searchResources.hits.hits));
                    });
                }
            } catch (error) {

            }

        }

        fetchSearchResults();
    }, [data])


    // useEffect(() => {
    //     async function fetchSearchResults() {
    //         const {data} = await fetcher();
    //         if (data !== undefined) {
    //
    //             // Update pagination totals
    //             dispatch(setPaginationPayload({total: data.searchResults.hits.total.value}))
    //             //setTotal(data.searchResults.hits.total.value)
    //         }
    //     }
    //
    //     fetchSearchResults();
    // }, [data])


    /**
     * Handle URL parameters.
     *
     * Should be triggered only once
     */
    useEffect(() => {
        const params = paramUpdater({keywords, filter, pagination});
        router.push(`/resources?searchParams=${params}`, undefined, {shallow: true})
    }, [keywords])


    return (
        <>
            <Head>
                <title>Resources</title>
            </Head>
            
            <div className={'py-13 bg-unep-blue text-white flex justify-start items-center text-5xl font-bold mx-auto'}>
                <div className={'container max-w-7xl mx-auto leading-19 pl-4'}>{t("Resources")}</div>
            </div>
            <div className="container max-w-7xl flex flex-col md:flex-row mx-auto bg-white font-sans pt-6">
                <div className="mx-auto w-11/12 md:w-full flex-grow py-6 px-0 md:px-0"><PaginationNumber/></div>
            </div>
            <div
                className={'container max-w-7xl flex flex-col-reverse md:flex-row-reverse mx-auto bg-white font-sans min-h-screen'}>

                <SearchResults/>
                <FacetWrapper/>
            </div>
        </>

    )
}
