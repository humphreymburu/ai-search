import React from 'react';

let language;

if (typeof window !== "undefined") {
  // browser code 

    try {
      const url = typeof window !== 'undefined' ? window.location.href : '';
      const parsedURL = new URL(url);

      const pathname = parsedURL.pathname;
      const parsedPathname = pathname.split('/')

      switch (parsedPathname[1]) {
        case 'fr':
          language = 'fr';
          break;
        case 'sw':
          language = 'sw';
          break;
        case 'ru':
          language = 'ru';
          break;
        case 'pt-br':
          language = 'pt-br';
          break;
        case 'zh-hans':
          language = 'zh-hans';
          break;
        case 'es':
          language = 'es';
          break;
        case 'ar':
          language = 'ar';
          break;
        case 'en':
          language = 'en';
          break;
        default:
          language = 'en';
      }
    } catch (e) {
      console.log(e)
    }
}




const LanguageContext = React.createContext(language);

export default LanguageContext;
