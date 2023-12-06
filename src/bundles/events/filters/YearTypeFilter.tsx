// EventTypeFilter.js
import React from "react";
import SingleFilter from "@unep/bundles/events/filters/single.filter";

const YearTypeFilter = ({ eventMonthBuckets }) => {
  const convertToFilterFormat = (singleFilter) => {
    const year = singleFilter.key_as_year;
    const count = singleFilter.doc_count;

    return {
      name: year + "  (" + count + ")",
      fields: [
        {
          field_name: "year",
          value: year, // Use the result of both year and month
          doc_count: count,
        },
      ],
    };
  };

  return (
    <div>
      {eventMonthBuckets.map((singleFilter, key) => {
        const convertedSingleFilter = convertToFilterFormat(singleFilter);
        return <SingleFilter filter={convertedSingleFilter} key={key} />;
      })}
    </div>
  );
};

export default YearTypeFilter;
