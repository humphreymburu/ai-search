import { library } from "@fortawesome/fontawesome-svg-core";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { debounce } from "lodash";
import { useState } from "react";
import TopSearchInput from "@unep/bundles/search/Form/TopSearchInput";
import { removeSpaces } from "@unep/bundles/search/utils/keywords";
import withSearchParameters from "@unep/bundles/search/withSearchParameters";

library.add(faSearch);

function Search({ filterObject, router }) {
  const [keywords, setKeywords] = useState(filterObject?.keywords || "");

  const { locale } = router;

  const handleDebouncedChange = debounce((val) => {
    const newPath = { ...filterObject, ...{ keywords: removeSpaces(val) } };

    // Convert object to path
    const pathAsString = Object.keys(newPath).map((key) => {
      return `${key}=${newPath[key]}`;
    });
    if (router.pathname.includes("/resources")) {
      router.push(`/resources/filter/${pathAsString.join("/")}`, null, {
        shallow: true,
      });
    } else {
      if (router.pathname.includes("/events")) {
        router.push(`/events/filter/${pathAsString.join("/")}`, null, {
          shallow: true,
        });
      }
    }
  }, 500);

  const handleChange = (e) => {
    setKeywords(e.target.value);
    handleDebouncedChange(e.target.value);
  };

  return (
    <div className="h-full mt-1 px-1.5	py-0 text-gray-500 text-sm italic min-w-100">
      <div dir={locale === "ar" ? "rtl" : "ltr"}>
        <div className="flex flex-row content-center items-center">
          <FontAwesomeIcon
            icon={faSearch}
            className="inline-block text-white font-hairline text-base mr-1 leading-10"
          />

          <TopSearchInput
            type={"search"}
            placeholder={"Search ..."}
            className={"w-28 h-me"}
            dark={false}
            value={keywords}
            onChange={handleChange}
            onFocus={(ref) => {
              ref.currentTarget.className =
                "text-white	delay-0.1 bg-darkgray border-transparent leading-tight focus:border-transparent focus:ring-0 ring-offset-transparent ring-white	 inline-block shadow outline-0 appearance-none w-32	py-2 px-3 leading-tight  h-full flex items-center px-2 py-1.6 italic";
            }}
            onBlur={(ref) => {
              ref.currentTarget.className =
                "text-white	border-transparent focus:border-transparent focus:ring-0 bg-darkgray  outline-0 inline-blockshadow border-transparent appearance-none w-28 py-1.6 px-3 leading-tight italic";
            }}
            onKeyUp={handleChange}
          />
        </div>
      </div>
    </div>
  );
}

export default withSearchParameters(Search);
