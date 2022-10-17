import Head from 'next/head';
import axios from "axios";
import {useDispatch, useSelector, batch} from 'react-redux';
import {useRouter} from 'next/router';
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
import {setKeyword, setPaginationPayload} from "@unep/store/slices/Search/search-slice";

// export async function getServerSideProps(context) {
//     // title=&type=431&topic=All&tag=430&region=All&country=All&f%5B0%5D=type%3A431
//     const str = `https://www.unep.org/resources?title=&type=431&topic=All&tag=430&region=All&country=All&f%5B0%5D=type%3A431`;
//
//     const str_decode = decodeURI(str)
//
//     console.log(str_decode)
//
//     return {
//         props: {}, // will be passed to the page component as props
//     }
// }

function Resources() {
    const router = useRouter();

    const { locale, query, asPath } = router;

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

    const urlToSearchTerms = () => {

        // Decode
        const decodedUrl = decodeURIComponent(asPath)
        console.log(decodedUrl)

        // Check if decoded url has ?
        if (decodedUrl.includes('?')) {
            // Parse the querystring
            const splitStr = decodedUrl.split('?')
            console.log(splitStr)

            const queries = splitStr[1]

            const queriesToArray = queries.split('&')
            console.log(queriesToArray)

            const obj  = {}

            queriesToArray.forEach((q) => {
                const splitItem = q.split('=');

                obj[splitItem[0]] = splitItem[1]
            })

            // Parse the flat object into search parameters that make sense
            const searchParameters = {}

            for (const prop in obj) {
                switch (prop) {
                    case 'title':
                        searchParameters['keywords'] = obj['title']
                        break;
                    case 'tag':
                        searchParameters['tags'] = [parseInt(obj['tag'], 10)]
                        break;
                }
            }

            console.log(searchParameters)
        }


    }



    /**
     * Handle URL parameters.
     *
     * Should be triggered only once
     */
    useEffect(() => {
        const params = paramUpdater({ keywords, filter, langcode, offset });

        console.log(router)

        dispatch(setKeyword(asPath))

        urlToSearchTerms()

        // evaluates for keywords query

        // evaluate if its url encoded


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




