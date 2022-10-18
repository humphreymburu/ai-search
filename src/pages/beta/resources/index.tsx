import Head from 'next/head';
import axios from "axios";
import {useDispatch, useSelector, batch} from 'react-redux';
import {useRouter} from 'next/router';
import {useTranslation} from "next-i18next";
import useSWR from "swr";

import {RootState} from '@unep/store/Store';
import React, {useEffect, useMemo, useState} from "react";
import {paramUpdater} from "@unep/utils/router";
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
    //setKeyword,
    setPaginationPayload,
    updateSearchParameters
} from "@unep/store/slices/Search/search-slice";


function Resources() {
    const router = useRouter();

    const { locale, query, asPath } = router;

    const { t } = useTranslation('common');

    const dispatch = useDispatch();

    const currentSearchParameters = useSelector((state: RootState) => state.search);

    const { keywords, filter, pagination, langcode, tags, region, resource_type, story_type, topic, sort} = currentSearchParameters

    const {data:searchResultsData} = useSelector((state: RootState) => state.search_results);

    const { offset, limit, total } = pagination;

    const queryParameters = useMemo(() => ({ keywords, filter, langcode, offset, limit, total, tags, resource_type, story_type, topic, region, sort }), [keywords, filter, langcode, offset, limit, total, tags, resource_type, story_type, topic, region, sort])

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

    const urlToSearchTerms = () => {
        const updatedParams = {}

        // Decode
        const decodedUrl = decodeURIComponent(asPath)

        // Check if decoded url has ?
        if (decodedUrl.includes('?')) {
            // Parse the querystring
            const splitStr = decodedUrl.split('?')

            const queries = splitStr[1]

            const queriesToArray = queries.split('&')

            const obj  = {}

            queriesToArray.forEach((q) => {
                const splitItem = q.split('=');

                obj[splitItem[0]] = splitItem[1]
            })

            for (const prop in obj) {
                switch (prop) {
                    case 'title':
                        updatedParams['keywords'] = obj['title']
                        break;
                    case 'tags':
                        updatedParams['tags'] = [parseInt(obj['tags'], 10)]
                        break;
                    case 'keywords':
                        updatedParams['keywords'] = obj['keywords']
                        break;
                    case 'type':
                        updatedParams['resource_type'] = [parseInt(obj['type'], 10)],
                        updatedParams['story_type'] = [parseInt(obj['type'], 10)]
                        break;
                    case 'topic':
                        updatedParams['topic'] = [parseInt(obj['topic'], 10)]
                        break;
                    case 'region':
                        updatedParams['region'] = [parseInt(obj['region'], 10)]
                        break;
                }
            }

            console.log("polo",obj)
        }


        setSearchParameters({...updatedParams});
    }



    /**
     * Handle URL parameters.
     *
     * Should be triggered only once
     */
    useEffect(() => {


        console.log(router)
        urlToSearchTerms()

        // evaluates for keywords query

        // evaluate if its url encoded



    }, [])

    useEffect(() => {
        const params = paramUpdater({ keywords, filter, langcode, offset });

        console.log('hit')
        console.log(searchParameters)
        dispatch(updateSearchParameters(searchParameters))

        // router.push(`/beta/resources?searchParams=${params}`, undefined, { shallow: true })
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




