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
import {setPaginationPayload, setLangcode, setKeyword} from "@unep/store/slices/Search/search-slice";



// export const getStaticProps = async ({locale}) => {
//     return {
//         props: {
//             ...await serverSideTranslations(locale, ['common']),
//             locale,
//             environment: process.env.NODE_ENV,
//         }
//     }
// }

export async function getServerSideProps(context) {
    const keywords = context.params

    return {
        props: {
            ...await serverSideTranslations(context.locale, ['common']),
            ...{
                locale: context.locale,
            environment: process.env.NODE_ENV,
            keywords: null
            }
        }
    }
}

function Resources(props) {
    const router = useRouter();

    const { locale, query } = router;

    const { t } = useTranslation('common');

    const dispatch = useDispatch();

    const {keywords, filter, pagination, langcode, sort} = useSelector((state: RootState) => state.search);

    const {data:searchResultsData} = useSelector((state: RootState) => state.search_results);

    const { offset, limit, total } = pagination;

    const queryParameters = useMemo(() => ({ keywords, filter, langcode, offset, limit, total, sort }), [keywords, filter, langcode, offset, limit, total, sort])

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
        const params = paramUpdater({ keywords, filter, langcode, offset });

        // router.push(`/resources?searchParams=${params}`, undefined, { shallow: true })
    }, [filter])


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




