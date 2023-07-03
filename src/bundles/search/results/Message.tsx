import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@unep/store/Store";

function Message() {
  const { search, search_results } = useSelector((state: RootState) => state);

  return (
    <div className="md:flex-grow transition delay-1000 duration-300 ease-in-out">
      {search.keywords.length === 0 && search_results.data.length === 0 ? (
        <>
          <h2 className="text-2xl italic font-medium text-gray-900 title-font mb-2">
            Searching for Results
          </h2>
          <p className="leading-relaxed text-grey-200">
            Ensure all words are spelled correctly or try different keywords.
          </p>
        </>
      ) : (
        <>
          <h2 className="text-2xl italic font-medium text-gray-900 title-font mb-2">
            No Results Found
          </h2>
          <p className="leading-relaxed text-grey-200">{`Please try another keyword.`}</p>
          <p className="leading-relaxed text-grey-200">{`If you're searching for a keyword in another language, please make sure to toggle language version on top right.`}</p>
        </>
      )}
    </div>
  );
}

export default Message;
