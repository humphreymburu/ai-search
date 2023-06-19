import React, { useEffect } from "react";
import Head from 'next/head';
import { useDispatch, batch } from 'react-redux';
import { useTranslation } from "next-i18next";
import useSWR from "swr";
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SearchResults from "@unep/bundles/search/results";
import { setSearchResults } from "@unep/store/slices/Search/search-results.slice";
import FiltersWrapper from "@unep/bundles/search/Filters";
import withSearchParameters from "@unep/bundles/search/HOC/withSearchParameters";
import Layout from '@unep/components/Layout/Layout';
import { UnepSearchQuery } from '@unep/bundles/search/builder/v2';
import { SearchFetcher } from '@unep/bundles/search';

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

    const [keywords, setKeywords] = React.useState<string>(filterObject?.keywords ? filterObject.keywords.replace('+',' ') : "");

    const query = UnepSearchQuery(keywords, locale)

    const { data } = useSWR(['/api/search', query], SearchFetcher, {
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
