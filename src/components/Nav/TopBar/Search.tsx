import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import TopSearchInput from '@unep/components/Form/TopSearchInput';
import { useTranslation } from 'next-i18next';
import { useEffect, useState } from "react";
import {useDispatch, useSelector} from "react-redux";
import { useRouter } from 'next/router';
import {RootState} from "@unep/store/Store";


function Search() {
  const dispatch = useDispatch();

  const { t } = useTranslation();

  const router = useRouter();

  const { locale } = router;

    const {keywords} = useSelector((state: RootState) => state.search);

  const [keywordQuery, setKeywordQuery] = useState(keywords);

  // useEffect(() => {
  //   const timeout = setTimeout(() => {
  //     dispatch(setKeyword(keywordQuery))
  //   }, 300);
  //
  //   return () => {
  //     clearTimeout(timeout);
  //   };
  // }, [keywordQuery]);


  return (
    <div className='h-full mt-1 px-1.5	py-0 text-gray-500 text-sm italic min-w-100'>
      <div dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <form className="flex flex-row content-center items-center">
        <FontAwesomeIcon icon='search' className="inline-block text-white font-hairline text-base mr-1 leading-10" />
          <TopSearchInput
              type={'search'}
              placeholder={t('Search ...')}
              className={'w-28 h-me'}
              dark={false}
              value={keywordQuery}
              onChange={(e) => {
                // setKeywordQuery(e.target.value)
              }}
              onFocus={(ref) => {
                ref.currentTarget.className
                  = "text-white	delay-0.1 bg-darkgray border-transparent leading-tight focus:border-transparent focus:ring-0 ring-offset-transparent ring-white	 inline-block shadow outline-0 appearance-none w-32	py-2 px-3 leading-tight  h-full flex items-center px-2 py-1.6 italic";
              }}
              onBlur={(ref) => {
                ref.currentTarget.className = "text-white	border-transparent focus:border-transparent focus:ring-0 bg-darkgray  outline-0 inline-blockshadow border-transparent appearance-none w-28 py-1.6 px-3 leading-tight italic";
              }}
          />
      </form>
    </div>

    </div>
  );
}

export default Search;
