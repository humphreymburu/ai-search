import Head from 'next/head';
import axios from "axios";
import { useDispatch, useSelector, batch } from 'react-redux';
import { useTranslation } from "next-i18next";
import useSWR from "swr";
import { RootState } from '@unep/store/Store';
import React, { useEffect } from "react";
import SearchResults from "@unep/bundles/search/Results";
import {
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
import withSearchParameters from "@unep/bundles/search/HOC/withSearchParameters";
import Layout from '@unep/components/Layout/Layout';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { QueryBuilder } from '@unep/bundles/search/builder';
import Title  from  "@unep/bundles/search/Filters/Title";

export async function getServerSideProps({ locale }) {
    return {
        props: {
            results: [],
            ...(await serverSideTranslations(locale, ['common']))
        },
    }
}

function Resources(props) {
    const dispatch = useDispatch();

    const { locale } = props.router;

    const { t } = useTranslation('common');

    const { filterObject } = props;

    console.log('flobj', filterObject)

    const currentSearchParameters = useSelector((state: RootState) => state.search);

    const [keywords, setKeywords] = React.useState<string[]>(filterObject?.keywords ? filterObject.keywords.replace('+',' ') : "");

    const { filter, pagination, langcode, prefetch, loading, tag, region, resource_type, story_type, topic, sort, type } = currentSearchParameters

    const { offset, limit, total } = pagination;

    console.log('keywords', keywords)

    const queryParameters = {
      filter, langcode, offset, limit, total, tag, loading, resource_type, story_type, type, topic, region, prefetch, sort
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
                                // @ts-expect-error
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
                                // @ts-expect-error
                                body: keywords ?? ''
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
        revalidateOnFocus: true,
        revalidateOnMount: true
    });

    useEffect(() => {
        try {
            if (data) {
                batch(() => {
                    dispatch(setSearchResults(data.data.results[0].hits.hits));
                    // dispatch(setSearchResources(searchResources?.hits.hits));
                    // dispatch(setSpeeches(speeches?.hits.hits));
                    // dispatch(setPaginationPayload({ total: searchResults.hits.total.value }))
                });
            }

            // if (currentSearchParameters.story_type.length > 0) {
            //     const reset = 'reset'
            //     batch(() => {
            //         dispatch(setReset(reset))
            //         dispatch(setLoading({ loading: false }))
            //     });
            // }

        } catch (error) {

        }
    }, [data])

    return (
        <Layout>
            <Head>
                <title>Resources</title>
                <link rel="shortcut icon" href="https://www.unep.org/themes/custom/UNEP_3Spot/favicon.ico" />
                <link rel="canonical" href="https://www.unep.org/resources" />
            </Head>

            <div className={'py-13 bg-unep-blue text-white flex justify-start items-center text-5xl font-bold mx-auto'} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                <div className={'container sub-container mx-auto leading-19 pl-4 sm:pl-0'}>{t("Resources")}
                <Title />
                </div>
                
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
