import type { AppProps } from 'next/app';
import {Provider, useSelector} from 'react-redux';

import '../styles/globals.css'
import Store from "@unep/store/Store";

function MyApp({ Component, pageProps }: AppProps) {
  return <Provider store={Store}>
    <Component {...pageProps} />
  </Provider>
}
export default MyApp
