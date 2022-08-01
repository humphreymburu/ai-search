import type {AppProps} from 'next/app';
import React from "react"
import {Provider} from 'react-redux';
import {config} from "@fortawesome/fontawesome-svg-core"
import "@fortawesome/fontawesome-svg-core/styles.css"

import '../styles/globals.css'
import Store from "@unep/store/Store";
import Layout from '@unep/components/Layout/Layout';
import {appWithTranslation} from 'next-i18next';
import {LangWrapper} from '../components/context/LanguageList.context';

config.autoAddCss = false;

function MyApp({Component, pageProps}: AppProps) {
    return <Provider store={Store}>
        <LangWrapper>
            <Layout>
                <Component {...pageProps} />
            </Layout>
        </LangWrapper>
    </Provider>
}

export default appWithTranslation(MyApp);

