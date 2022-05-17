import { createContext, useContext } from 'react';



interface languages {
   langs: string[];
}


//type IlangContext = [languages[], React.Dispatch<React.SetStateAction<languages[]>>];



const visibleLanguages: languages = {
    langs: ['en', 'es', 'fr', 'ar', 'sw', 'pt_br', 'ru', 'zh_hans'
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