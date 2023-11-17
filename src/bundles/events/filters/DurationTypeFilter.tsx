// EventTypeFilter.js
import React from "react";
import SingleFilter from "@unep/bundles/events/filters/single.filter";
import { formatMonthObject } from "@unep/bundles/events/filters/utils/filterUtils";

const DurationTypeFilter = ({ eventMonthBuckets }) => {
  const convertToFilterFormat = (singleFilter) => {
    const formattedValue = formatMonthObject(singleFilter.key_as_string);
    const [monthName, year] = formattedValue.split("&");

    return {
      name: monthName,
      year,
      fields: [
        {
          field_name: "event_month",
          value: [formattedValue], // Use the result of both year and month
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

export default DurationTypeFilter;
