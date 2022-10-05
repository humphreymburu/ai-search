import { createContext, useContext } from 'react';
import { useDispatch, useSelector, batch } from 'react-redux';
import { useRouter } from 'next/router';
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";


interface languages {
   langs: string[];
}

interface currentLanguage {
    lang: string;
}

const visibleLanguages: languages = {
    langs: ['en', 'es', 'fr', 'ar', 'sw', 'pt-br', 'ru', 'zh-hans'
    ]
}

const LanguageContext = createContext<languages>(visibleLanguages);

export function LangWrapper ({children}) {

  return (
      <LanguageContext.Provider value={visibleLanguages}>
          {children}
      </LanguageContext.Provider>
  )
}
export default function useLangContext() {
    return useContext(LanguageContext)
}