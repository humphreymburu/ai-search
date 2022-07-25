import PropTypes from "prop-types";
import Footer from "../Footer/Footer"
import Header from "../Header/Header"
//import LanguageContext from "../context/language.context";
import { withTranslation } from "react-i18next";
import React, { useContext, useEffect,createContext} from "react";
import { Provider, useDispatch } from 'react-redux';
import axios from "axios";

import { RootState } from '@unep/store/Store';

//import  i18n  from "../../../next-i18next.config";

function Layout({ children }) {
    return (
        <>
            <div className="w-full font-sans text-gray-900 relative">
                <Header/>

                <main className="w-full pt-14 md:pt-0 max-w-full lg:max-w-{1400px} xl:max-w-{1400px} container py-0 mx-0 md:mx-auto" >
                    {children}
                </main>

                <Footer />
          
            </div>
        </>
    )
}



Layout.propTypes = {
    children: PropTypes.node.isRequired,
    //t: PropTypes.function,
    i18n: PropTypes.object,
    pageContext: PropTypes.object,
};




export default Layout