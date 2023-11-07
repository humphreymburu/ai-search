// RegionFilter.js
import React from "react";
import SingleFilter from "@unep/bundles/events/filters/single.filter";
import {
  createUniqueKeysSet,
  filterFilterArray,
} from "@unep/bundles/events/filters/utils/filterUtils";

const RegionFilter = ({ filters, regionBuckets }) => {
  const regionKeys = createUniqueKeysSet(regionBuckets);
  const filteredRegionFilter = filterFilterArray(filters, regionKeys);

  return (
    <div>
      {filteredRegionFilter.map((singleFilter, key) => (
        <SingleFilter filter={singleFilter} key={key} />
      ))}
    </div>
  );
};

export default RegionFilter;
