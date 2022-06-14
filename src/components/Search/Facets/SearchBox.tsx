import { FC, useEffect, useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@unep/store/Store";
import { debounce } from 'lodash';
import { AggregationBucket } from "@unep/utils/types/search-result.type";

import SearchInput from "@unep/components/Form/SearchInput";

import {setKeyword, setPaginationPayload} from "@unep/store/slices/Search/search-slice";

import { useTranslation } from 'next-i18next';


import {
  setTitle,
  unsetTitle
} from "@unep/store/slices/Search/search-slice";

const SearchBox: FC = () => {

  const { t } = useTranslation();

  const { aggregations } = useSelector((state: RootState) => state.search_results);

  const { search } = useSelector((state: RootState) => state);


  const dispatch = useDispatch();

  const [query, setQuery] = useState('');

  const changeHandler = () => {
    dispatch(setKeyword(query))
    dispatch(setPaginationPayload({offset: 0}))
  }

  const keywordHandler = useCallback(debounce(changeHandler, 500), [query])

  useEffect(() => {
    keywordHandler();

    return keywordHandler.cancel;
  },[query])

  const { title } = aggregations;

  console.log("titles", title)



  const mapOptions = () => {
    const q = title.buckets.map((bucket: AggregationBucket) => {
      const obj = {
       // label: '',
        value: ''
      };

     // obj.label = bucket.key;
      obj.value = bucket.key;

      return obj;
    })

    return q;
  }

  const options = mapOptions();

  console.log("titles--", options)


  const getSuggestions = value => {
    const inputValue = value.trim().toLowerCase();
    const inputLength = inputValue.length;

    return inputLength === 0 ? [] : options.filter(title =>

      title.value.toLowerCase().slice(0, inputLength) === inputValue
    );
  };

 interface ISubmitResult {
    value: string;
  }

  const [filteredSuggestions, setFilteredSuggestions] = useState<ISubmitResult[]>([]);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [input, setInput] = useState("");




  const onChanged = (value) => {
    const input = value;
    
    console.log("val",value)

    // Filter our suggestions that don't contain the user's input

   //const listSuggestions = getSuggestions(input)

   const unLinked = 
      options.filter(
        (list) =>
      
          list.value.toLowerCase().indexOf(value.toLowerCase()) > -1
      );

console.log("unlinked", unLinked)


    setInput(value);
    setFilteredSuggestions(unLinked);
    setActiveSuggestionIndex(0);
    setShowSuggestions(true);
  };

  console.log("filter", filteredSuggestions)

  const onClick = (e) => {
    setFilteredSuggestions([]);
    setQuery(e.target.innerText);
    setActiveSuggestionIndex(0);
    setShowSuggestions(false);
  };

  const SuggestionsListComponent = () => {
    return filteredSuggestions.length ? (
      <ul className="suggestions">
        {filteredSuggestions.map((suggestion, index) => {
          let className;
          // Flag the active suggestion with a class
          if (index === activeSuggestionIndex) {
            className = "text-unep-blue hover:bg-gray-100  dark:bg-hover:bg-gray-600 dark:hover:text-white";
          }
          return (
            <li className={className} key={suggestion.value} onClick={onClick}>
              {suggestion.value}
            </li>
          );
        })}
      </ul>
    ) : (
        <div className="relative">
          <em className="text-unep-blue">No suggestions</em>
      </div>
    );
  };

  return (
      <div className={'w-full mb-4'}>
      
      
       <SearchInput
        type={'search'}
        placeholder={t('Search ...')}
        className={'form-input h-10 w-full'}
        dark={false}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          onChanged(e.target.value)
        }}

      />



      {showSuggestions && input && <SuggestionsListComponent />}

        
      </div>
  )
}

/** 
 * 
 * 
 * 
 * <SearchInput
          dark={false}
          value={query}
          onChange={(e) => {
          setQuery(e.target.value)
          }}
        />

              <input
        type={'search'}
        className={'form-input h-10 w-full'}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
        }}
      />



*/

export default SearchBox;
