import PropTypes from "prop-types";
import React from "react";
import BackButton from "../BackButton";

import InnerMenuLinks from "../InnerMenuLinks";

function WhatWeDo({ setInnerMenuType }) {
  return (
    <div className="m-0 p-0">
      <BackButton setInnerMenuType={setInnerMenuType} />

      <div className="mobile_focus my-3 p-2 unep-light-blue">
        <ul>
          <InnerMenuLinks
            liststyles="mobile-focus-list"
            name="Climate action"
            to="/explore-topics/climate-action"
            styles="mobile-focus-link"
          />
          <InnerMenuLinks
            liststyles="mobile-focus-list"
            name="Nature action"
            to="/explore-topics/ecosystems-and-biodiversity"
            styles="mobile-focus-link"
          />
          <InnerMenuLinks
            liststyles="mobile-focus-list"
            name="Chemicals and pollution action"
            to="/explore-topics/chemicals-waste"
            styles="mobile-focus-link"
          />
        </ul>
      </div>

      <ul
        style={{ minHeight: 300 }}
        className="transition duration-1000 ease-in-out"
      >
        <li className="my-3 bg-unep-blue overflow-scroll">
          <div className="mt-0 mr-0 mb-0 ml-1">
            <ul className="flex justify-between flex-wrap m-0 p-0">
              <InnerMenuLinks
                liststyles=""
                name="Air"
                to="/explore-topics/air"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Biosafety"
                to="/explore-topics/biosafety"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Disasters and conflicts"
                to="/explore-topics/disasters-conflicts"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Energy"
                to="/explore-topics/energy"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Environment under review"
                to="/explore-topics/environment-under-review"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Environmental rights and governance"
                to="/explore-topics/environmental-rights-and-governance"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Extractives"
                to="/explore-topics/extractives"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Forests"
                to="/explore-topics/forests"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Gender"
                to="/explore-topics/gender"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Green economy"
                to="/explore-topics/green-economy"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Oceans and seas"
                to="/explore-topics/oceans-seas"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Resource efficiency"
                to="/explore-topics/resource-efficiency"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Sustainable Development Goals"
                to="/explore-topics/sustainable-development-goals"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Technology"
                to="/explore-topics/technology"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Transport"
                to="/explore-topics/transport"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Water"
                to="/explore-topics/water"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Youth, education and environment"
                to="/explore-topics/education-environment"
                styles=""
              />
            </ul>
          </div>
        </li>
      </ul>
    </div>
  );
}

WhatWeDo.propTypes = {
  setInnerMenuType: PropTypes.func.isRequired,
};

export default WhatWeDo;
