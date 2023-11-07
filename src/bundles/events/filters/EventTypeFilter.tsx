// EventTypeFilter.js
import React from "react";
import SingleFilter from "@unep/bundles/events/filters/single.filter";
import {
  createUniqueKeysSet,
  filterFilterArray,
} from "@unep/bundles/events/filters/utils/filterUtils";
//import {eventTypeFilter} from '@unep/bundles/events/filters/data/index';

const EventTypeFilter = ({ filters, eventTypesBuckets }) => {
  const eventTypeKeys = createUniqueKeysSet(eventTypesBuckets);
  const filteredEventTypeFilter = filterFilterArray(filters, eventTypeKeys);

  return (
    <div>
      {filteredEventTypeFilter.map((singleFilter, key) => (
        <SingleFilter filter={singleFilter} key={key} />
      ))}
    </div>
  );
};

export default EventTypeFilter;
