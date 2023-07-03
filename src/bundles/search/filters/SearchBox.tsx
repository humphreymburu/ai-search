import { debounce, omit } from "lodash";
import { useState } from "react";
import { convertFilterObjectToUrl } from "@unep/bundles/search/filters/utils";
import SearchInput from "@unep/bundles/search/Form/search.input";
import withSearchParameters from "@unep/bundles/search/withSearchParameters";
import { removeSpaces } from "../utils/keywords";

function SearchBox({ filterObject, router }) {
  const [keywords, setKeywords] = useState(
    "keywords" in filterObject ? filterObject.keywords : ""
  );

  const handleDebouncedChange = debounce((val) => {
    const newPath = { ...filterObject, ...{ keywords: removeSpaces(val) } };

    // if the keywords are blank omit them from the url
    const pickedItems =
      keywords.length > 0 ? newPath : omit(newPath, ["keywords"]);

    router.push(
      `/resources/filters/${convertFilterObjectToUrl(pickedItems).join("/")}`,
      null,
      {
        shallow: true,
      }
    );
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
