import Head from 'next/head';
import axios from "axios";
import {Provider, useSelector} from 'react-redux';
import { useRouter } from 'next/router';

import FacetWrapper from "../components/Search/Facets";
import {RootState} from '@unep/store/Store';
import {useEffect} from "react";
import {paramUpdater} from "../utils/router";
import useSWR from "swr";

const fetcher = (url: string, payload: any) => axios.post(url,payload).then(res => res.data)

export default function Home() {
  const router = useRouter();

  const searchParameters = useSelector((state: RootState) => state.search);

  const { data, error } = useSWR(['/api/search', searchParameters], fetcher, {revalidateOnFocus: false})

  console.log(data);
  console.log(error);


  // axios.get('/api/search', {data: {langcode: 'en', keywords:"test"}}).then((res) => {
  //   console.log(res.data)
  // });

  useEffect(() => {
    const params = paramUpdater({search: searchParameters});
    router.push(`/?searchParams=${params}`, undefined, { shallow: true })
  },[searchParameters])

  return (
      <div className={'container flex flex-col md:flex-row mx-auto bg-white font-sans min-h-screen'}>
        <FacetWrapper/>
      </div>
  )
}
