import React from "react";
import Unep from './Unep'
import Emblem from './Emblem'
import InfoBox from './InfoBox'
import {FaFacebook, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube, FaWeibo} from 'react-icons/fa';
import {useTranslation} from 'react-i18next';
import Link from 'next/link'
import { useRouter } from 'next/router';


const MainFooter = () => {
  const {t} = useTranslation();
  const router = useRouter();

  const { locale } = router;

  return (
    <div className="w-full bg-unep-blue">
      <div className="footer container mt-12 lg:max-w-{1400px} mx-auto pt-8 pb-3">
        <div className="page_container px-4 lg:p-0 xl:p-0 m-0">
          <div className="flex flex-col md:flex-row flex-nowrap justify-between mb-12 lg:mt-12 md:mt-12 lg:mb-20	md:mb-20">
            <div className="w-full md:w-1/3">
              <div>
                <span className={"block mb-12 " + (locale == 'ar' ? 'text-right' : 'text-left')}>
                  <h2 className="text-white leading-10 text-xl font-bold uppercase">
                    {t("Governance & Leadership")}
                  </h2>
                  <ul className="text-white list-none mt-2 sm:list-none md:list-none lg:list-none xl:list-none">
                    <li className="text-lg">
                      <a
                        href="https://unep.org/people/inger-andersen"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Executive Director")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/people/sonja-leighton-kone"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Acting Deputy Executive Director")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/people/leadership"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Senior Management Team")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/cpr"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Committee of Permanent Representatives")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/environmentassembly/about-united-nations-environment-assembly"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Environment Assembly - UNEA")}
                      </a>
                    </li>
                  </ul>
                </span>
              </div>
              <div>
                <span className={"block mb-12 " + (locale == 'ar' ? 'text-right' : 'text-left')}>
                  <h2 className="text-white leading-10 text-xl font-bold uppercase">
                    {t("Funding & Partners")}
                  </h2>
                  <ul className="text-white list-none mt-2 sm:list-none md:list-none lg:list-none xl:list-none">
                    <li className="text-lg">
                      <a
                        href="https://unep.org/about-un-environment/funding-and-partnerships"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Overview")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/civil-society-engagement"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Civil Society")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/about-un-environment/funding-and-partnerships/partnering-member-states"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Member States")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/about-un-environment/private-sector-engagement"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Private Sector")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/about-un-environment-programme/funding-and-partnerships/environment-fund"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Environment Fund")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/gef/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Global Environment Facility")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/about-un-environment/funding-and-partnerships/green-climate-fund"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Green Climate Fund")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unepdtu.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("UNEP Copenhagen Climate Centre (UNEP-CCC)")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/global-resource-information"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("UNEP GRID Offices")}
                      </a>
                    </li>
                  </ul>
                </span>
              </div>
              <div>
                <span className={"block mb-12 " + (locale == 'ar' ? 'text-right' : 'text-left')}>
                  <h2 className="text-white leading-10 text-xl font-bold uppercase">
                    Structure
                  </h2>
                  <ul className="text-white list-none mt-2 sm:list-none md:list-none lg:list-none xl:list-none">
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/divisions"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Division")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/about-un-environment/evaluation"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Evaluation Office")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/about-un-environment/why-does-un-environment-matter/secretariats-and-conventions"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Secretariats and Conventions")}
                      </a>
                    </li>
                  </ul>
                </span>
              </div>
            </div>

            <div className="w-full md:w-1/3 md:px-7">
              <div>
                <span className={"block mb-12 " + (locale == 'ar' ? 'text-right' : 'text-left')}>
                  <h2 className="text-white leading-10 text-xl font-bold uppercase">
                    {t("Key Documents")}
                  </h2>
                  <ul className="text-white list-none mt-2 sm:list-none md:list-none lg:list-none xl:list-none">
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/annualreport/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Annual Report")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/resources/policy-and-strategy/people-and-planet-unep-strategy-2022-2025"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Medium Term Strategy")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/resources/policy-and-strategy/pow-2022-2023"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Programme of Work")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/resources?f%5B0%5D=category%3A454&f%5B1%5D=type%3A408"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Speeches")}
                      </a>
                    </li>
                  </ul>
                </span>
              </div>
              <div>
                <span className={"block mb-12 " + (locale == 'ar' ? 'text-right' : 'text-left')}>
                  <h2 className="text-white leading-10 text-xl font-bold uppercase">
                    Resources
                  </h2>
                  <ul className="text-white list-none mt-2 sm:list-none md:list-none lg:list-none xl:list-none">
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/covid-19"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        COVID-19
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/about-un-environment/why-does-un-environment-matter/environmental-social-and-economic"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Environment and Social Safeguards
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://wedocs.unep.org/handle/20.500.11822/1"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Knowledge Repository
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/about-un-environment/policies-and-strategies"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Policies & Strategies
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="http://open.unep.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Projects - Open Data Portal
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/about-un-environment/sustainability"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Sustainability at UNEP
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/explore-topics/sustainable-development-goals"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Sustainable Development Goals
                      </a>
                    </li>
                    <li className="text-lg">
                      <a href="https://wesr.unep.org/">
                        World Environment Situation Room
                      </a>
                    </li>
                  </ul>
                </span>
              </div>
              <div>
                <span className={"block mb-12 " + (locale == 'ar' ? 'text-right' : 'text-left')}>
                  <h2 className="text-white leading-10 text-xl font-bold uppercase">
                    {t("Regional Presence")}
                  </h2>
                  <ul className="text-white list-none mt-2 sm:list-none md:list-none lg:list-none xl:list-none">
                    <li className="text-lg">
                      <a
                        href="https://unep.org/regions/africa"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Africa")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/regions/asia-and-pacific"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Asia and the Pacific")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/regions/europe"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Europe")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/regions/latin-america-and-caribbean"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Latin America and the Caribbean")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/regions/north-america"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("North America")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/regions/west-asia"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("West Asia")}
                      </a>
                    </li>
                  </ul>
                </span>
              </div>
            </div>

            <div className="w-full md:w-1/3 md:px-7">
              <div>
                <span className={"block mb-12 " + (locale == 'ar' ? 'text-right' : 'text-left')}>
                  <h2 className="text-white leading-10 text-xl font-bold uppercase">
                    {t("Advocacy")}
                  </h2>
                  <ul className="text-white list-none mt-2 sm:list-none md:list-none lg:list-none xl:list-none">
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/beatpollution/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Beat Pollution")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://breathelife2030.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Breathe Life")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/championsofearth"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Champions of the Earth")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.cleanseas.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Clean Seas")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.glowing.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Glowing Glowing Gone")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/people/unenvironment-voices#ambassadors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Goodwill Ambassadors")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.decadeonrestoration.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("UN Decade of Ecosystem Restoration")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/unep-50"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("UNEP at 50")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.worldenvironmentday.global/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("World Environment Day")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/youngchampions/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Young Champions of the Earth")}
                      </a>
                    </li>
                  </ul>
                </span>
              </div>
              <div>
                <span className={"block mb-12 " + (locale == 'ar' ? 'text-right' : 'text-left')}>
                  <h2 className="text-white leading-10 text-xl font-bold uppercase">
                    {t("Media")}
                  </h2>
                  <ul className="text-white list-none mt-2 sm:list-none md:list-none lg:list-none xl:list-none">
                    <li className="text-lg">
                      <a
                        href="https://unep.org/media-centre"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Media Centre")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/social-media"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Social Media")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/news-and-stories"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("News, Stories & Speeches")}
                      </a>
                    </li>
                  </ul>
                </span>
              </div>
              <div>
                <span className={"block mb-12 " + (locale == 'ar' ? 'text-right' : 'text-left')}>
                  <h2 className="text-white leading-10 text-xl font-bold uppercase">
                    {t("Work with us")}
                  </h2>
                  <ul className="text-white list-none mt-2 sm:list-none md:list-none lg:list-none xl:list-none">
                    <li className="text-lg">
                      <a
                        href="https://www.unep.org/calls-for-proposals"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Calls for Proposals")}
                      </a>
                    </li>
                    <li className="text-lg">
                      <a
                        href="https://unep.org/cpr"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Current Opportunities")}
                      </a>
                    </li>
                  </ul>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap md:flex md:flex-nowrap lg:flex-nowrap lg:flex" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <div className="md:w-1/2 lg:w-4/6 lg:mr-2">
              <div className="block lg:flex lg:flex-row lg:flex-nowrap lg:justify-start xl:flex xl:flex-row xl:flex-nowrap xl:justify-start md:mb-6 lg:mb-6 items-center my-4 lg:max-w-logoFooter overflow-hidden">
                <div className="w-auto md:w-1/3 lg:w-1/3 lg:pr-4">
                  <Unep />
                </div>
                <div className="w-auto md:w-2/3 lg:w-2/3">
                  <a
                    className="px-4 py-4 text-white border border-solid border-white uppercase text-sm text-center tracking-widest transition-colors font-medium hover:bg-black hover:bg-opacity-40 w-3/4 mx-auto block lg:inline-block xl:inline-block md:mr-7"
                    href="https://unep.org/subscribe"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("Subscribe to the UNEP newsletter")}
                  </a>
                </div>
              </div>

              <div className="lg:mt-0 md:mt-0 gap-2 mt-2 overflow-hidden flex">
                <ul className="divide-x divide-white divide-opacity-40 lg:text-sm md:text-base lg:text-left md:text-left text-center mt-12 mb-12 lg:mt-auto lg:mb-auto max-w-max inline-block">
                  <li className="inline-block leading-3">
                    <a href="#" className="pr-2.5 text-white text-opacity-50 text-truexs leading-3">
                      © UNEP
                    </a>
                  </li>
                  <li className="inline-block leading-3">
                    <a
                      href="https://www.unep.org/node/18424/"
                      className="px-2.5 text-white text-opacity-50 text-truexs leading-3"
                    >
                      {t("Terms of Use")}
                    </a>
                  </li>
                  <li className="inline-block leading-3">
                    <a
                      href="https://www.unep.org/node/28178/"
                      className="px-2.5 text-white text-opacity-50 text-truexs leading-3"
                    >
                      {t("Privacy")}
                    </a>
                  </li>
                  <li className="inline-block leading-3">
                    <a
                      href="https://unep.org/about-un-environment/why-does-un-environment-matter/un-environment-project-concern"
                      className="px-2.5 text-white text-opacity-50 text-truexs leading-3"
                    >
                      {t("Report project concern")}
                    </a>
                  </li>
                  <li className="inline-block leading-3">
                    <a
                      href="https://www.unep.org/about-un-environment-programme/policies-and-strategies/reporting-potential-scam"
                      className="px-2.5 text-white text-opacity-50 text-truexs leading-3"
                    >
                      {t("Report Scam")}
                    </a>
                  </li>
                  <li className="inline-block leading-3">
                    <a
                      href="https://www.unep.org/about-un-environment-programme/policies-and-strategies/reporting-potential-scam"
                      className="px-2.5 text-white text-opacity-50 text-truexs leading-3"
                    >
                      {t("Contact Us")}
                    </a>
                  </li>
                </ul>

                <ul className="text-3lg lg:text-lg lg:col-span-3 lg:text-right md:text-right text-center md:pr-8 max-w-max float-right">
                  <li className="inline-block text-white">
                    <a
                      className="hover:opacity-50 px-3 block"
                      href="https://www.facebook.com/unep"
                      target="_blank"
                      rel="noreferrer"
                    >
                     
                        <FaFacebook />
                     
                    </a>
                  </li>
                  <li className="inline-block text-white">
                    <a
                      className="hover:opacity-50 px-3 block"
                      href="https://twitter.com/UNEP"
                      target="_blank"
                      rel="noreferrer"
                    >
                     
                        <FaTwitter />
                     
                    </a>
                  </li>
                  <li className="inline-block text-white">
                    <a
                      className="hover:opacity-50 px-3 block"
                      href="https://www.linkedin.com/company/unep/"
                      target="_blank"
                      rel="noreferrer"
                    >
                     
                        <FaLinkedinIn />
                     
                    </a>
                  </li>
                  <li className="inline-block text-white">
                    <a
                      className="hover:opacity-50 px-3 block"
                      href="https://www.instagram.com/unep/"
                      target="_blank"
                      rel="noreferrer"
                    >
                     
                        <FaInstagram />
                     
                    </a>
                  </li>
                  <li className="inline-block text-white">
                    <a
                      className="hover:opacity-50 px-3 block"
                      href="https://www.youtube.com/unenvironmentprogramme"
                      target="_blank"
                      rel="noreferrer"
                    >
                     
                        <FaYoutube />
                     
                    </a>
                  </li>
                  <li className="inline-block text-white">
                    <a
                      className="hover:opacity-50 px-3 block"
                      href="https://www.weibo.com/unepandyou?is_hot=1"
                      target="_blank"
                      rel="noreferrer"
                    >
                     
                        <FaWeibo />
                     
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="w-full mx-0 md:w-1/2 lg:w-2/5 lg:mr-0 md:mr-0 order-first md:order-last lg:order-last">
              <div className="w-full lg:mt-7.5 md:mt-7.5 md:h-52 lg:h-45 h-36 flex flex-row text-center border-white border-solid border-4">
                <InfoBox />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainFooter;
