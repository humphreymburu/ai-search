import React, { useEffect } from "react";
import {library} from '@fortawesome/fontawesome-svg-core'
import {faChevronUp, faChevronDown, faSearch} from '@fortawesome/free-solid-svg-icons'

library.add(faChevronUp, faChevronDown, faSearch);
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import LanguageLink from "./LanguageLink";
import OutsideClickHandler from 'react-outside-click-handler';
import PropTypes from "prop-types";
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import useLangContext  from '../../context/LanguageList.context'

function LanguageSwitcher({menuStatus, toggleMenuStatus}) {
  
  //const {available_translations, available_translations_links} = pageContext.node;

  //console.log("available translation",available_translations, available_translations_links)
  
  const router = useRouter();
  const { locale } = router;
  const { t } = useTranslation();


  const langs = useLangContext();



  /**
   * This can be found in a utility somewhere in the web.
   *
   * All its doing is map the abbreviations to language names.
   *
   * @param abbr
   * @returns {string}
   */
  const parseLanguageAbbreviations = (abbr) => {
    let languageName = 'English';

    switch (abbr) {
      case 'en':
        languageName = 'English';
        break;
      case 'ar':
        languageName = 'Arabic'
        break;
      case 'es':
        languageName = 'Español';
        break;
      case 'fr':
        languageName = 'Français';
        break;
      case 'sw':
        languageName = 'Kiswahili';
        break;
      case 'pt-br':
        languageName = 'Portuguese';
        break;
      case 'ru':
        languageName = 'Русский';
        break;
      case 'zh-hans':
        languageName = 'Chinese';
        break;
    }

    return languageName;
  }


  //const mapLanguagePaths = (lang) => {
    //if (available_translations_links === null || available_translations_links === undefined) {
     // return '/';
   // }

   // return available_translations_links[lang];
  //}


  //const { visibileLanguages} = useLangContext();

  //console.log(visibleLanguages);

  return (
    <OutsideClickHandler
      onOutsideClick={() => {
        toggleMenuStatus(false);
      }}
    >
      <div>
        <a onClick={() => {
          toggleMenuStatus(true)
        }}
           className='hover:bg-unep-gray active:bg-gray-600 px-2 py-3' href='#'>Languages <FontAwesomeIcon
          icon={`${menuStatus ? 'chevron-up' : 'chevron-down'}`} className='ml-1 text-sm font-black'/></a>
        <ul
          className={`bg-unep-gray text-white max-w-lg w-auto absolute left-0 p-0 m-0 z-30 
          ${menuStatus ? 'block' : 'hidden'}`}>

          {langs.langs.map((language, key) => {
            return <LanguageLink
              name={t(parseLanguageAbbreviations(language))}
              to={router.locale=language}
              styles=''
              key={key}
            />

          })}
        </ul>
      </div>
    </OutsideClickHandler>
  );
}


LanguageSwitcher.propTypes = {
  menuStatus: PropTypes.bool,
  toggleMenuStatus: PropTypes.func,
  pageContext: PropTypes.object,
};

export default LanguageSwitcher;
