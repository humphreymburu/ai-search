import { debounce } from "lodash";
import { useState } from "react";
import SearchInput from "@unep/bundles/search/Form/SearchInput";
import withSearchParameters from "@unep/bundles/search/withSearchParameters";
import { removeSpaces } from "../utils/keywords";

function SearchBox({ filterObject, router }) {
  const [keywords, setKeywords] = useState(
    "keywords" in filterObject ? filterObject.keywords : ""
  );

  const handleDebouncedChange = debounce((val) => {
    const newPath = { ...filterObject, ...{ keywords: removeSpaces(val) } };

    // Convert object to path
    const pathAsString = Object.keys(newPath).map((key) => {
      return `${key}=${newPath[key]}`;
    });

    router.push(`/resources/filters/${pathAsString.join("/")}`, null, {
      shallow: true,
    });
  }, 500);

  const handleChange = (e) => {
    setKeywords(e.target.value);
    handleDebouncedChange(e.target.value);
  };

  return (
    <div className="w-full mb-0" dir={router.locale === "ar" ? "rtl" : "ltr"}>
      <SearchInput
        id="searchId"
        type="search"
        placeholder={"Search ..."}
        className="h-me"
        dark={false}
        value={keywords.replace("+", " ")}
        onChange={handleChange}
      />
    </div>
  );
}

export default withSearchParameters(SearchBox);
