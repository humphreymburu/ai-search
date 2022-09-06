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
import Script from "next/script";

config.autoAddCss = false;

function MyApp({Component, pageProps}: AppProps) {
    return (
        <>
            <Script
                id="google-optimize"
                strategy={'beforeInteractive'}
                    src={'https://www.googleoptimize.com/optimize.js?id=OPT-N2XPZHC'}
            />
            <Script id="google-tag-manager" strategy="afterInteractive">
                {`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-KGV3SQ');
      `}
            </Script>
            <Provider store={Store}>
                <LangWrapper>
                    <Layout>
                        <Component {...pageProps} />
                    </Layout>
                </LangWrapper>
            </Provider>
        </>
    )
}

export default appWithTranslation(MyApp);

