import Head from 'next/head';
import axios from "axios";
import { useDispatch, useSelector, batch } from 'react-redux';
import { useRouter } from 'next/router';
import { useTranslation } from "next-i18next";
import useSWR from "swr";

import { RootState } from '@unep/store/Store';
import React, { useEffect } from "react";
import SearchResults from "@unep/bundles/search/Results";
import {
    setPeopleResults,
    setSearchResources,
    setSearchResults,
    setSpeeches
} from "@unep/store/slices/Search/search-results.slice";
import FiltersWrapper from "@unep/bundles/search/Filters";
import {
    setPaginationPayload,
    setLoading,
    setReset
} from "@unep/store/slices/Search/search-slice";
import withSearchParameters from "@unep/utils/hocs/withSearchParameters";
import Layout from '@unep/components/Layout/Layout';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { QueryBuilder } from '@unep/bundles/search/builder';

export async function getServerSideProps({ locale }) {
    return {
        props: {
            results: [],
            ...(await serverSideTranslations(locale, ['common']))
        }, // will be passed to the page component as props
    }
}

function Resources(props) {
    const router = useRouter();

    const dispatch = useDispatch();

    const { locale } = router;

    const { t } = useTranslation('common');

    const currentSearchParameters = useSelector((state: RootState) => state.search);

    const { keywords, filter, pagination, langcode, prefetch, loading, tag, region, resource_type, story_type, topic, sort, type } = currentSearchParameters

    const { offset, limit, total } = pagination;

    const queryParameters = {
        keywords, filter, langcode, offset, limit, total, tag, loading, resource_type, story_type, type, topic, region, prefetch, sort
    }

    const query = QueryBuilder()
        .index('v2')
        .query({
            from: 0,
            size: 20,
            query: {
                bool: {
                    must: [
                        {
                            multi_match: {
                                query: keywords,
                                fields: [
                                    'title', 
                                    'body', 
                                    'tags.name',
                                    'speech_details.person_name',
                                    'topic.name',
                                ]
                            }
                        },
                        {
                            match: {
                                langcode
                            }
                        },
                        {
                            match: {
                                status: true,
                            }
                        },
                        {
                            match:{}
                        }
                    ]
                }
            }
        })
        .query({
            from: 0,
            size: 20,
            query: {
                bool: {
                    must: [
                        {
                            match: {
                                body: keywords
                            }
                        }
                    ]
                }
            }
        })
        .build();

    console.log(query)



    const fetcher = async (url, parameters) => axios.post(url, parameters);

    const { data } = useSWR(['/api/search', query], fetcher, {
        revalidateOnFocus: false,
        revalidateOnMount: true
    });

    useEffect(() => {
        //     try {
        if (data) {
            const results = data.data.results;

            console.log(results[0])
            batch(() => {
                dispatch(setSearchResults(results[0].hits.hits));
                //                 dispatch(setSearchResources(searchResources?.hits.hits));
                //                 dispatch(setPeopleResults(people?.hits.hits));
                //                 dispatch(setSpeeches(speeches?.hits.hits));
                dispatch(setPaginationPayload({ total: results[0].hits.total.value }))
            });
        }
        //
        //         if (currentSearchParameters.story_type.length > 0) {
        //             const reset = 'reset'
        //             batch(() => {
        //                 dispatch(setReset(reset))
        //                 dispatch(setLoading({ loading: false }))
        //             });
        //         }
        //
        //     } catch (error) {
        //
        //     }
    }, [data])
    console.log(data?.data.results)

    return (
        <Layout>
            <Head>
                <title>Resources | UNEP</title>
                <link rel="shortcut icon" href="https://www.unep.org/themes/custom/UNEP_3Spot/favicon.ico" />
                <link rel="canonical" href="https://www.unep.org/resources" />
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
        </Layout>
    )
}

export default withSearchParameters(Resources);
