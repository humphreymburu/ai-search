// EventTypeFilter.js
import React from "react";
import { eventTypeFilter } from "@unep/bundles/events/filters/data/index";
import SingleFilter from "@unep/bundles/events/filters/single.filter";

const EventTypeFilter = () => {
  return (
    <div>
      {eventTypeFilter.map((singleFilter, key) => {
        return <SingleFilter filter={singleFilter} key={key} />;
      })}
    </div>
  );
};

export default EventTypeFilter;
