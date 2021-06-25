import Head from 'next/head';
import axios from "axios";
import { Provider } from 'react-redux';

import FacetWrapper from "../components/Search/Facets";
import Store from '@unep/store/Store';

export default function Home() {
  // axios.get('/api/search').then((res) => {
  //   console.log(res.data)
  // });

  return (
      <Provider store={Store}>
        <div className={'container flex flex-col md:flex-row mx-auto bg-white font-sans min-h-screen'}>
          <FacetWrapper/>
        </div>
      </Provider>
  )
}
