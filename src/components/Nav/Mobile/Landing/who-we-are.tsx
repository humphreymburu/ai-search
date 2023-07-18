import PropTypes from "prop-types";
import React from "react";
import BackButton from "../BackButton";

import InnerMenuLinks from "../InnerMenuLinks";

function WhoWeAre({ setInnerMenuType }) {
  return (
    <div className="m-0 p-0">
      <ul
        style={{ minHeight: 300 }}
        className="transition duration-1000 ease-in-out"
      >
        <BackButton setInnerMenuType={setInnerMenuType} />
        <li className="my-3 bg-unep-blue overflow-scroll">
          <div className="mt-0 mr-0 mb-0 ml-1">
            <ul className="flex justify-between flex-wrap m-0 p-0">
              <InnerMenuLinks
                liststyles=""
                name="About Us"
                to="/about-un-environment"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Structure & Leadership"
                to="/about-un-environment/why-does-un-environment-programme-matter/structure-and-leadership"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Committee of Permanent Representatives"
                to="/cpr"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="UN Environment Assembly"
                to="/environmentassembly/about-united-nations-environment-assembly"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Funding and Partnerships"
                to="/about-un-environment-programme/funding-and-partnerships"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Policies and strategies"
                to="/about-un-environment/policies-and-strategies"
                styles=""
              />
              <InnerMenuLinks
                liststyles=""
                name="Evaluation Office"
                to="/evaluation-office"
                styles=""
              />
              {/* <InnerMenuLinks liststyles='' name='Civil Society Engagement' to='' styles=''/>  */}
              {/* <InnerMenuLinks liststyles='' name='Private Sector Engagement' to='' styles=''/>  */}
              <InnerMenuLinks
                liststyles=""
                name="Secretariats and Conventions"
                to="/about-un-environment/why-does-un-environment-matter/secretariats-and-conventions"
                styles=""
              />
              {/* <InnerMenuLinks liststyles='' name='Faith for Earth engagement' to='' styles=''/>  */}
              <InnerMenuLinks
                liststyles=""
                name="Contact Us"
                to="/who-we-are/contact-us"
                styles=""
              />
            </ul>
          </div>
        </li>
      </ul>
    </div>
  );
}

WhoWeAre.propTypes = {
  setInnerMenuType: PropTypes.func.isRequired,
};

export default WhoWeAre;
