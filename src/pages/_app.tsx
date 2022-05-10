import type { AppProps } from 'next/app';
import React, { useContext } from "react"

import {Provider, useSelector} from 'react-redux';

import '../styles/globals.css'
import Store from "@unep/store/Store";
import Layout from '@unep/components/Layout/Layout';
import LanguageContext from "../components/context/language.context";
import { appWithTranslation } from 'next-i18next';


function MyApp({ Component, pageProps }: AppProps) {
  
  const language = useContext(LanguageContext);

  return <Provider store={Store}>

    <Layout>
    <Component {...pageProps} />
    </Layout>
  </Provider>
}

export default appWithTranslation(MyApp);

