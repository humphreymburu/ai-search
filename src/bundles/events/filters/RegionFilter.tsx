// RegionFilter.js
import React from "react";
import { regionFilter } from "@unep/bundles/events/filters/data/index";
import SingleFilter from "@unep/bundles/events/filters/single.filter";

const RegionFilter = () => {
  return (
    <div>
      {regionFilter.map((singleFilter, key) => (
        <SingleFilter filter={singleFilter} key={key} />
      ))}
    </div>
  );
};

export default RegionFilter;
