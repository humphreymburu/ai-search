import Head from 'next/head';
import axios from "axios";
import {Provider, useDispatch, useSelector} from 'react-redux';
import { useRouter } from 'next/router';
import FacetWrapper from "../components/Search/Facets";
import {RootState} from '@unep/store/Store';
import { useEffect, useState, CSSProperties } from "react";
import {paramUpdater} from "../utils/router";
import useSWR from "swr";
import SearchResults from "@unep/components/Search/Results";
import { setAggregationData, setSearchResults, setSearchResources, setResourcesAggregationData } from "@unep/store/slices/Search/search-results.slice";
import { setPaginationPayload, setFullFilled, setRejected } from "@unep/store/slices/Search/search-slice";
import { setLangcode } from "@unep/store/slices/Search/search-slice";
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import PaginationNumber from '@unep/components/Pagination/PaginationNumber';
import { trackPromise } from 'react-promise-tracker';
import Spinner  from '@unep/components/Spinner/spinner';


export const getStaticProps = async({locale}) => ({
  props: {
    ...await serverSideTranslations(locale, ['common']),
    locale
  }
})


export default function Home(props) {

 
  const router= useRouter();

  const { t } = useTranslation('common');

  console.log("get router", router)

  const dispatch = useDispatch();



  useEffect(() => {

    const setLang = () => {
      const { locale } = props
        if (locale) {
          dispatch(setLangcode(locale));
        }
    };

    setLang()

   },[dispatch])

  

  useEffect(() => {
    const setResourceType = () => {

      //dispatch(setResources('resources'));
    };
    setResourceType()

  }, [dispatch])



  const {search:searchParameters} = useSelector((state: RootState) => state);

  // const { data, error } = useSWR(['/api/search', searchParameters], fetcher, {
  //   revalidateOnFocus: false,
  //   revalidateOnMount: false,
  // });

  const fetcher = async () => axios.post('/api/search/?search_type=dfs_query_then_fetch',searchParameters)


  useEffect(() => {

    async function fetchSearchResults() {
    
    //const { data } = await trackPromise(axios.post('/api/search/?search_type=dfs_query_then_fetch', searchParameters));

     try {
      
       const response = await trackPromise(axios.post('/api/search/?search_type=dfs_query_then_fetch', searchParameters))

          if (response.data !== undefined) {
            dispatch(setSearchResults(response.data.searchResults.hits.hits));
            dispatch(setAggregationData(response.data.aggResults.aggregations));

            dispatch(setSearchResources(response.data.searchResources.hits.hits));
            dispatch(setResourcesAggregationData(response.data.aggResources.aggregations));

            // Update pagination totals
            //dispatch(setPaginationPayload({total: data.searchResults.hits.total.value}))
            //setTotal(data.searchResults.hits.total.value)
            dispatch(setFullFilled(response.statusText))

          } else {
            dispatch(setFullFilled(response.statusText))
          }
      
     } catch(error) {

       dispatch(setFullFilled(error))

     }
       
    }
     
      


    fetchSearchResults();


  },[searchParameters] )


  useEffect(() => {
    axios.post('/api/search/?search_type=dfs_query_then_fetch', searchParameters)
    .then(res => {
      console.log("ze data", res.statusText)
    })
    .catch(function (error) {
        console.log(error);
      });
   


  }, [searchParameters])



  const fetchCount = async () => axios.post('/api/search');
 
  useEffect(() => {
    async function fetchCountNumber() {
      axios.get('/api/count', {
        
      }).then((res) => {
        console.log(res);
      });
      
     // setRecords()

        //
      
    }
    fetchCountNumber()

  }, [])



  useEffect(() => {
    async function fetchSearchResults() {
      const { data } = await fetcher();
      if (data !== undefined) {

        // Update pagination totals
        dispatch(setPaginationPayload({ total: data.searchResults.hits.total.value }))
        //setTotal(data.searchResults.hits.total.value)

      }
    }


    fetchSearchResults();


  }, [dispatch])


  useEffect(() => {
    const params = paramUpdater(searchParameters);
    router.push(`/?searchParams=${params}`, undefined, { shallow: true })
  },[searchParameters])



  return (
      <>
        <div className={'py-13 bg-blue-250 text-white flex justify-start items-center text-5xl font-bold mx-auto'}>
        <div className={'container max-w-7xl mx-auto leading-19'}>{t("Resources")}</div>
        </div>
        <div className="container max-w-7xl flex flex-col md:flex-row mx-auto bg-white font-sans pt-6 mt-8">
        <div className="flex relative"><PaginationNumber /></div>
        </div>
        <div className={'container max-w-7xl flex flex-col md:flex-row-reverse mx-auto bg-white font-sans min-h-screen'}>

          <SearchResults/>
          <FacetWrapper/>
        </div>
      </>

  )
}

