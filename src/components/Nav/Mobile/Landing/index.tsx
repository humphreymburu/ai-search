import { library } from "@fortawesome/fontawesome-svg-core";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PropTypes from "prop-types";
import React from "react";
import GeneralMenuLinks from "../GeneralMenuLinks";

library.add(faChevronRight);

function MobileMenuLanding({ setInnerMenuType }) {
  return (
    <div>
      <div className="m-0 p-0">
        <ul className="m-0 p-0">
          <li className="border border-white my-3">
            <a
              onClick={() => {
                setInnerMenuType("who-we-are");
              }}
              className="block p-3 text-white"
              href="#"
            >
              Who we are{" "}
              <FontAwesomeIcon
                icon="chevron-right"
                className="text-white text-xl float-right font-bold"
              />
            </a>
          </li>
          <li className="border border-white my-3">
            <a
              onClick={() => {
                setInnerMenuType("where-we-work");
              }}
              className="block p-3 text-white"
              href="#"
            >
              Where we work{" "}
              <FontAwesomeIcon
                icon="chevron-right"
                className="text-white text-xl float-right font-bold"
              />
            </a>
          </li>
          <li className="border border-white my-3">
            <a
              onClick={() => {
                setInnerMenuType("what-we-do");
              }}
              className="block p-3 text-white"
              href="#"
            >
              What we do{" "}
              <FontAwesomeIcon
                icon="chevron-right"
                className="text-white text-xl float-right font-bold"
              />
            </a>
          </li>
          <li className="border border-white my-3">
            <a className="block p-3 text-white" href="/publications-data">
              Publications & Data
            </a>
          </li>
        </ul>
        <ul className="m-0 p-0">
          <li className="bg-white border-white my-3">
            <a className="text-unep-blue block p-3" href="">
              <div>
                <img
                  src={"https:assets.unenvironment.org/SDG_Wheel.png"}
                  className="float-right w-8 -m-1"
                  alt="SDG Logo"
                />
                Agenda 2030
              </div>
            </a>
          </li>
        </ul>
      </div>
      <div className="p-0 my-0 mt-0 mb-8">
        <ul className="m-0 p-0 flex justify-between flex-wrap">
          <GeneralMenuLinks
            liststyles=""
            name="News, Stories & Speeches"
            to="/news-and-stories"
            styles=""
          />
          <GeneralMenuLinks
            liststyles=""
            name="Events"
            to="/events"
            styles=""
          />
          <GeneralMenuLinks
            liststyles=""
            name="Get Involved"
            to="/get-involved"
            styles=""
          />
          <li className="text-sm text-white my-2 w-2/5 inline-block">
            <a
              onClick={() => {
                setInnerMenuType("languages");
              }}
              className="flex items-center uppercase"
              href="#"
            >
              Languages{" "}
              <FontAwesomeIcon
                icon="chevron-right"
                className="text-white text-xs ml-2"
              />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

MobileMenuLanding.propTypes = {
  setInnerMenuType: PropTypes.func.isRequired,
};

export default MobileMenuLanding;
