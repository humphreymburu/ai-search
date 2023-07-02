import { library } from "@fortawesome/fontawesome-svg-core";
import { faChevronUp, faChevronDown } from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useRouter } from "next/router";
import React, { useState } from "react";
import { useDetectClickOutside } from "react-detect-click-outside";
import { useTranslation } from "react-i18next";
import MenuLink from "./MenuLink";
import SDGLogo from "../Logos/SDG";

library.add(faChevronUp, faChevronDown);

function MainMenu() {
  const router = useRouter();

  const { locale } = router;

  const { t } = useTranslation();

  const [menuDisplay, toggleMenuDisplay] = useState(false);
  const [menuType, toggleMenuType] = useState("");

  const ref = useDetectClickOutside({
    onTriggered: () => {
      toggleMenuDisplay(false);
      toggleMenuType("");
    },
  });

  return (
    <div ref={ref}>
      <div
        className={
          "flex w-full " + (locale == "ar" ? "flex-row-reverse" : "flex-row")
        }
      >
        <nav className="h-auto">
          <ul className="flex items-start m-0 p-0 h-full">
            <li>
              <a
                onClick={() => {
                  toggleMenuDisplay(true);
                  toggleMenuType("About");
                }}
                className={`block border-b-4 border-white lg:h-35 lg:leading-20 hover:bg-menu-pink hover:bg-opacity-25 ${
                  menuDisplay && menuType === "About"
                    ? "border-unep-blue bg-menu-pink bg-opacity-25"
                    : ""
                } text-menu-gray text-2lg lg:text-4lg font-normal	py-2 px-4`}
                href="#"
              >
                {t("Who we are")}{" "}
                <FontAwesomeIcon
                  icon={
                    menuDisplay && menuType === "About"
                      ? faChevronUp
                      : faChevronDown
                  }
                  className="text-base font-black"
                />
              </a>
              {menuType === "About" && (
                <div
                  className={`block absolute w-100 mx-auto mt-1 bg-unep-blue z-50 left-0 right-0`}
                >
                  <div className="container bg-unep-blue my-4 mx-auto py-5">
                    <ul className="text-white sub-container mx-auto cols-4">
                      <MenuLink
                        liststyles=""
                        name={t("About Us")}
                        to="/about-un-environment"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("Structure & Leadership")}
                        to="/about-un-environment/why-does-un-environment-programme-matter/structure-and-leadership"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("Committee of Permanent representatives")}
                        to="/cpr"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("UN Environment Assembly")}
                        to="/environmentassembly/about-united-nations-environment-assembly"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("Funding and Partnerships")}
                        to="/about-un-environment/funding-and-partnerships"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("Policies and strategies")}
                        to="/about-un-environment/policies-and-strategies"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("Evaluation Office")}
                        to="/about-un-environment/evaluation"
                        styles=""
                      />
                      {/* <MenuLink liststyles='' name={t('Civil Society Engagement')} to='/civil-society-engagement'/> */}
                      {/* <MenuLink liststyles='' name={t('Private Sector Engagement')} to='/about-un-environment/private-sector-engagement'/> */}
                      {/* <MenuLink name={t('Faith for Earth Engagement')} to='/about-un-environment/faith-earth-initiative'/> */}
                      <MenuLink
                        liststyles=""
                        styles=""
                        name={t("Secretariats and Conventions")}
                        to="/about-un-environment/why-does-un-environment-matter/secretariats-and-conventions"
                      />
                      <MenuLink
                        liststyles=""
                        styles=""
                        name={t("Contact Us")}
                        to="/who-we-are/contact-us"
                      />
                    </ul>
                  </div>
                </div>
              )}
            </li>
            <li>
              <a
                onClick={() => {
                  toggleMenuDisplay(true);
                  toggleMenuType("Region");
                }}
                className={`block border-b-4 border-white lg:h-35 lg:leading-20 hover:bg-menu-pink hover:bg-opacity-25 ${
                  menuDisplay && menuType === "Region"
                    ? "border-unep-blue bg-menu-pink bg-opacity-25"
                    : ""
                } text-menu-gray text-2lg lg:text-4lg font-normal py-2 px-4`}
                href="#"
              >
                {t("Where we work")}{" "}
                <FontAwesomeIcon
                  icon={
                    menuDisplay && menuType === "Region"
                      ? faChevronUp
                      : faChevronUp
                  }
                  className="text-base font-black"
                />
              </a>
              {menuType === "Region" && (
                <div
                  className={`${
                    menuDisplay ? "block" : "hidden"
                  } absolute w-full bg-unep-blue z-50 left-0 right-0`}
                >
                  <div className="container my-4 mx-auto py-5 px-4">
                    <ul className="text-white sub-container mx-auto cols-4">
                      <MenuLink
                        liststyles=""
                        name={t("Africa")}
                        to="/regions/africa"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("Asia and the Pacific")}
                        to="/regions/asia-and-pacific"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("Europe")}
                        to="/regions/europe"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("Latin America and the Caribbean")}
                        to="/regions/latin-america-and-caribbean"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("New York Office")}
                        to="/regions/new-york-office"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("North America")}
                        to="/regions/north-america"
                        styles=""
                      />
                      <MenuLink
                        liststyles=""
                        name={t("West Asia")}
                        to="/regions/west-asia"
                        styles=""
                      />
                    </ul>
                  </div>
                </div>
              )}
            </li>
            <li>
              <a
                onClick={() => {
                  toggleMenuDisplay(true);
                  toggleMenuType("Topics");
                }}
                className={`block border-b-4 border-white lg:h-35 lg:leading-20 hover:bg-menu-pink hover:bg-opacity-25 ${
                  menuDisplay && menuType === "Topics"
                    ? "border-unep-blue bg-menu-pink bg-opacity-25"
                    : ""
                } text-menu-gray text-2lg lg:text-4lg font-normal py-2 px-4`}
                href="#"
              >
                {t("What we do")}{" "}
                <FontAwesomeIcon
                  icon={
                    menuDisplay && menuType === "Topics"
                      ? faChevronUp
                      : faChevronUp
                  }
                  className="text-base font-black"
                />
              </a>
              {menuType === "Topics" && (
                <div
                  className={`${
                    menuDisplay ? "block" : "hidden"
                  } absolute w-full unep-light-blue z-50 left-0 right-0`}
                >
                  <div className="focus_menu flex text-white">
                    <div className="focus_menu_left unep-dark-blue w-1/4">
                      <ul className="m-10">
                        <MenuLink
                          liststyles=""
                          name={t("Climate action")}
                          to="/explore-topics/climate-action"
                          styles="font-semibold"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Nature action")}
                          to="/explore-topics/ecosystems-and-biodiversity"
                          styles="font-semibold"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Chemicals and pollution action")}
                          to="/explore-topics/chemicals-waste"
                          styles="font-semibold"
                        />
                      </ul>
                    </div>
                    <div className="focus_menu_right w-73">
                      <ul className="m-10 cols-4">
                        <MenuLink
                          liststyles=""
                          name={t("Air")}
                          to="/explore-topics/air"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Biosafety")}
                          to="/explore-topics/biosafety"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Disasters and conflicts")}
                          to="/explore-topics/disasters-conflicts"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Energy")}
                          to="/explore-topics/energy"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Environment under review")}
                          to="/explore-topics/environment-under-review"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Environmental rights and governance")}
                          to="/explore-topics/environmental-rights-and-governance"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Extractives")}
                          to="/explore-topics/extractives"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Forests")}
                          to="/explore-topics/forests"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Gender")}
                          to="/explore-topics/gender"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Green economy")}
                          to="/explore-topics/green-economy"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Oceans and seas")}
                          to="/explore-topics/oceans-seas"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Resource efficiency")}
                          to="/explore-topics/resource-efficiency"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Sustainable development goals")}
                          to="/explore-topics/sustainable-development-goals"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Techonology")}
                          to="/explore-topics/technology"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Transport")}
                          to="/explore-topics/transport"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Water")}
                          to="/explore-topics/water"
                          styles="smaller-text"
                        />
                        <MenuLink
                          liststyles=""
                          name={t("Youth, education and environment")}
                          to="/explore-topics/education-environment"
                          styles="smaller-text"
                        />
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </li>
            <li>
              <a
                className="block border-b-4 border-white lg:h-35 lg:leading-20 hover:bg-menu-pink hover:bg-opacity-25 text-menu-gray text-2lg lg:text-4lg font-normal py-2 px-4"
                href="/publications-data"
              >
                {t("Publications & Data")}
              </a>
            </li>
          </ul>
        </nav>
        <div className="goals_wheel">
          <SDGLogo />
        </div>
      </div>
    </div>
  );
}

export default MainMenu;
