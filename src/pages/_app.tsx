import type { AppProps } from 'next/app';
import React, { useContext } from "react"

import {Provider, useSelector} from 'react-redux';

import '../styles/globals.css'
import Store from "@unep/store/Store";
import Layout from '@unep/components/Layout/Layout';
import { appWithTranslation } from 'next-i18next';
import { LangWrapper } from '../components/context/LanguageList.context'

function MyApp({ Component, pageProps }: AppProps) {



  return <Provider store={Store}>
   
   <LangWrapper>
          <Layout>
            <Component {...pageProps} />
          </Layout>
    </LangWrapper>
   
  </Provider>
 
}

export default appWithTranslation(MyApp);

