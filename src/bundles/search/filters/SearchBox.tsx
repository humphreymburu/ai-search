import { debounce, omit } from "lodash";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { convertFilterObjectToUrl } from "@unep/bundles/search/filters/utils";
import SearchInput from "@unep/bundles/search/Form/search.input";
import withSearchParameters from "@unep/bundles/search/withSearchParameters";
import { removeSpaces } from "../utils/keywords";

function SearchBox({
  filterObject,
  router,
  mode = "keyword",
  onSummarySubmit,
}) {
  const [keywords, setKeywords] = useState(
    "keywords" in filterObject ? filterObject.keywords : ""
  );
  const filterKeywords = filterObject.keywords;

  useEffect(() => {
    setKeywords(filterKeywords || "");
  }, [filterKeywords]);

  const handleDebouncedChange = useMemo(
    () =>
      debounce((val) => {
        const newPath = { ...filterObject, ...{ keywords: removeSpaces(val) } };

        // if the keywords are blank omit them from the url
        const pickedItems =
          val.length > 0 ? newPath : omit(newPath, ["keywords"]);

        router.push(
          `/resources/filter/${convertFilterObjectToUrl(pickedItems).join(
            "/"
          )}`,
          null,
          {
            shallow: true,
          }
        );
      }, 500),
    [filterObject, router]
  );

  const handleChange = (e) => {
    setKeywords(e.target.value);
    if (mode === "keyword") {
      handleDebouncedChange(e.target.value);
    }
  };

  const submitSummary = (event) => {
    event.preventDefault();
    const cleanKeywords = keywords.trim();
    if (!cleanKeywords) return;

    const nextPath = {
      ...filterObject,
      keywords: removeSpaces(cleanKeywords),
      mode: "summary",
    };

    router.push(
      `/resources/filter/${convertFilterObjectToUrl(nextPath).join("/")}`,
      null,
      { shallow: true }
    );

    onSummarySubmit?.(cleanKeywords);
  };

  return (
    <form
      className="w-full mb-0"
      dir={router.locale === "ar" ? "rtl" : "ltr"}
      onSubmit={mode === "summary" ? submitSummary : undefined}
    >
      {mode === "summary" ? (
        <div className="relative mb-4">
          <input
            id="searchId"
            type="search"
            placeholder="Effects of Climate change in Europe"
            value={keywords.replace(/\+/g, " ")}
            onChange={handleChange}
            className="h-[70px] w-full rounded border border-gray-300 bg-white py-3 pl-4 pr-16 text-xl leading-8 text-gray-700 outline-none transition-colors duration-200 ease-in-out focus:border-unep-blue focus:ring-2 focus:ring-[#b3e5f7]"
          />
          <button
            type="submit"
            disabled={!keywords.trim()}
            aria-label="Generate summary"
            title="Generate summary"
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-unep-blue text-white hover:bg-[#0099d6] disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <SearchInput
          id="searchId"
          type="search"
          placeholder={mode === "chat" ? "Ask the chatbot ..." : "Search ..."}
          className="h-me"
          dark={false}
          value={keywords.replace(/\+/g, " ")}
          onChange={handleChange}
        />
      )}
    </form>
  );
}

export default withSearchParameters(SearchBox);
