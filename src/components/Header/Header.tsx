import React from "react";
import PropTypes from 'prop-types';
import TopBar from "../Nav/TopBar";
import Logo from "../Nav/TopBar/Logo";
import MainMenu from "../Header/MainMenu";
import Mobile from "../Nav/Mobile";
import Head from 'next/head';
import { useRouter } from 'next/router';


interface contextState {
  pageContext: object;
}

export default function Header() {

  const router = useRouter();
  
  const { locale } = router;
  
  return (
    <>
      <div className="bg-white relative hidden md:block">
        <TopBar/>
        <div className='container lg:max-w-{1400px} mx-auto flex items-center justify-between h-full relative' dir={locale === 'ar' ? 'rtl' : 'ltr'}>
          <div className="Logo overflow-hidden pr-4"><Logo /></div>
          <div className="MainNav float-right w-auto"><MainMenu /></div>
        </div>
      </div>
      <Mobile />
    </>
  )
}

Header.propTypes = {
  pageContext: PropTypes.object,
}

