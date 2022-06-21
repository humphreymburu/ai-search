import React from "react";
import Unep from './Unep'
import Emblem from './Emblem'
import InfoBox from './InfoBox'
import {FaFacebookSquare, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube, FaWeibo} from 'react-icons/fa';
import {useTranslation} from 'react-i18next';
import Link from 'next/link'



const MainFooter = () => {
  const {t} = useTranslation();

  return (
    <div className="w-full bg-unep-blue">
      <div className="footer container mt-12 lg:max-w-9xl px-5 mx-auto pt-8 pb-3">

        <div className="page_container p-0 m-0">
          <div
            className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 mb-12 lg:mt-12 md:mt-12 lg:mb-20	md:mb-20">
            <div>
          <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">{t('Governance & Leadership')}</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                <li><a href="https://unep.org/cpr" target="_blank"
                       rel="noopener noreferrer">{t('Committee of Permanent Representatives')}</a></li>
                                                          <li><a href="https://unep.org/people/joyce-msuya" target="_blank"
                       rel="noopener noreferrer">{t('Deputy Executive Director')}</a></li>
                <li><a href="https://environmentassembly.unenvironment.org/" target="_blank"
                       rel="noopener noreferrer">{t('Environment Assembly - UNEA')}</a></li>
                                                          <li><a href="https://unep.org/people/inger-andersen" target="_blank"
                       rel="noopener noreferrer">{t('Executive Director')}</a></li>
                                                          <li><a href="https://unep.org/people/leadership" target="_blank"
                       rel="noopener noreferrer">{t('Senior Management Team')}</a></li>
             </ul>
          </span>
            </div>
            <div>
          <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">{t('Key Documents')}</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                                                          <li><a href="https://unep.org/resources/annual-report/letter-executive-director-2020-review" target="_blank"
                       rel="noopener noreferrer">{t('Annual Report')}</a></li>
                                                          <li><a href="https://unep.org/resources/emissions-gap-report-2020" target="_blank"
                       rel="noopener noreferrer">{t('Emissions Gap Report')}</a></li>
                <li><a
                                                                 href="https://unep.org/pt-br/sobre-o-pnuma/por-que-o-pnuma-e-importante/estrutura-de-sustentabilidade-ambiental-social-e?_ga=2.198542767.146621213.1615878635-571671085.1613646746"
                  target="_blank" rel="noopener noreferrer">{t('Environment and Social Safeguards')}</a></li>
                                                          <li><a href="https://unep.org/resources/frontiers-201819-emerging-issues-environmental-concern" target="_blank"
                       rel="noopener noreferrer">{t('Frontiers')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment/private-sector-engagement" target="_blank"
                       rel="noopener noreferrer">{t('Global Environment Outlook (GEO) 6')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment-programme/funding-and-partnerships/funding-facts/environment-fund"
                       target="_blank" rel="noopener noreferrer">{t('Invest in a Healthy Planet')}</a></li>
                                                          <li><a href="https://unep.org/gef/" target="_blank" rel="noopener noreferrer">{t('Medium Term Strategy')}</a></li>
                                                          <li>
                                                                 <Link href="https://unep.org/about-un-environment/funding-and-partnerships/green-climate-fund"><a  target="_blank"
                                                                 rel="noopener noreferrer">{t('Programme of Work')}</a></Link></li>
             </ul>
          </span>
            </div>
            <div>
          <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">{t('Campaigns')}</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                <li><a href="https://www.unep.org/beatpollution/" target="_blank"
                       rel="noopener noreferrer">{t('Beat Pollution')}</a></li>
                <li><a href="https://breathelife2030.org/" target="_blank"
                       rel="noopener noreferrer">{t('Breathe Life')}</a></li>
                <li><a href="https://www.cleanseas.org/?_ga=2.199541806.146621213.1615878635-571671085.1613646746"
                       target="_blank" rel="noopener noreferrer">{t('Clean Seas')}</a></li>
                <li><a href="https://www.glowing.org/" target="_blank"
                       rel="noopener noreferrer">{t('Glowing Glowing Gone')}</a></li>
                <li><a href="https://www.solvedifferent.eco/?_ga=2.261922957.146621213.1615878635-571671085.1613646746"
                       target="_blank" rel="noopener noreferrer">{t('Solve Different')}</a></li>
                <li><a href="https://www.decadeonrestoration.org/" target="_blank"
                       rel="noopener noreferrer">{t('UN Decade of Ecosystem Restoration')}</a></li>
                <li><a
                  href="https://www.unep.org/news-and-stories/story/un75-un-environment-programmes-leader-shares-three-actions-save-world"
                  target="_blank" rel="noopener noreferrer">{t('UN75')}</a></li>
                <li><a href="https://wildfor.life/" target="_blank"
                       rel="noopener noreferrer">{t('Wild for Life')}</a></li>
                <li><a href="https://www.worldenvironmentday.global/" target="_blank"
                       rel="noopener noreferrer">{t('World Environment Day')}</a></li>
             </ul>
          </span>
            </div>
            <div>
          <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">{t('Funding &amp;amp; Partners')}</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                                                          <li><a href="https://unep.org/about-un-environment/funding-and-partnerships" target="_blank"
                       rel="noopener noreferrer">{t('Overview')}</a></li>
                                                          <li><a href="https://unep.org/civil-society-engagement" target="_blank"
                       rel="noopener noreferrer">{t('Engagement - Faith for Earth')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment/funding-and-partnerships/partnering-member-states" target="_blank"
                       rel="noopener noreferrer">{t('Engagement - Member States')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment/private-sector-engagement" target="_blank"
                       rel="noopener noreferrer">{t('Engagement - Private Sector')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment-programme/funding-and-partnerships/environment-fund" target="_blank"
                       rel="noopener noreferrer">{t('Environment Fund')}</a></li>
                                                          <li><a href="https://unep.org/gef/" target="_blank"
                       rel="noopener noreferrer">{t('Global Environment Facility')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment/funding-and-partnerships/green-climate-fund" target="_blank"
                       rel="noopener noreferrer">{t('Green Climate Fund')}</a></li>
             </ul>
          </span>
            </div>
            <div>
          <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">Resourcess</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                <li><a href="https://wedocs.unep.org/handle/20.500.11822/1" target="_blank" rel="noopener noreferrer">Knowledge Repository</a></li>
                <li><a href="http://open.unep.org/" target="_blank" rel="noopener noreferrer">Open Data Portal</a></li>
                <li><a href="https://wesr.unep.org/">World Environment Situation Room</a></li>
             </ul>
          </span>
            </div>
            <div>
          <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">{t('Awards')}</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                                                          <li><a href="https://unep.org/championsofearth/?_ga=2.190613931.146621213.1615878635-571671085.1613646746"
                       target="_blank" rel="noopener noreferrer">{t('Champions of the Earth')}</a></li>
                                                          <li><a href="https://unep.org/youngchampions/?_ga=2.190613931.146621213.1615878635-571671085.1613646746" target="_blank"
                       rel="noopener noreferrer">{t('Young Champions of the Earth')}</a></li>
             </ul>
          </span>
            </div>
            <div>
          <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">Structure</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                                                          <li><a href="https://unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/divisions"
                       target="_blank" rel="noopener noreferrer">{t('Communication')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/divisions"
                       target="_blank" rel="noopener noreferrer">{t('Corporate Services')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/divisions"
                       target="_blank" rel="noopener noreferrer">{t('Economy')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/divisions"
                       target="_blank" rel="noopener noreferrer">{t('Ecosystems')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/divisions"
                       target="_blank" rel="noopener noreferrer">{t('Governance Affairs')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/divisions"
                       target="_blank" rel="noopener noreferrer">{t('Law')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/divisions"
                       target="_blank" rel="noopener noreferrer">{t('Policy and Programme')}</a></li>
                                                          <li><a href="https://unep.org/about-un-environment-programme/why-does-un-environment-programme-matter/divisions"
                       target="_blank" rel="noopener noreferrer">{t('Science')}</a></li>
             </ul>
          </span>
            </div>
            <div>
          <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">{t('Regional Presence')}</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                                                          <li><a href="https://unep.org/regions/africa" target="_blank" rel="noopener noreferrer">{t('Africa')}</a></li>
                                                          <li><a href="https://unep.org/regions/asia-and-pacific" target="_blank"
                       rel="noopener noreferrer">{t('Asia and the Pacific')}</a></li>
                                                          <li><a href="https://unep.org/regions/europe" target="_blank" rel="noopener noreferrer">{t('Europe')}</a></li>
                                                          <li><a href="https://unep.org/regions/latin-america-and-caribbean" target="_blank"
                       rel="noopener noreferrer">{t('Latin America and the Caribbean')}</a></li>
                                                          <li><a href="https://unep.org/regions/north-america" target="_blank" rel="noopener noreferrer">{t('North America')}</a></li>
                                                          <li><a href="https://unep.org/regions/west-asia" target="_blank" rel="noopener noreferrer">{t('West Asia')}</a></li>
             </ul>
          </span>
              <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">{t('Work with us')}</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                                                          <li><a href="https://unep.org/cpr" target="_blank" rel="noopener noreferrer">{t('Current Opportunities')}</a></li>
             </ul>
          </span>
            </div>
            <div>
          <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">{t('Voices')}</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                                                          <li><a href="https://unep.org/people/unenvironment-voices#ambassadors" target="_blank"
                       rel="noopener noreferrer">{t('Goodwill Ambassadors')}</a></li>
                                                          <li><a href="https://unep.org/people/unenvironment-voices#patrons" target="_blank"
                       rel="noopener noreferrer">{t('Patrons')}</a></li>
             </ul>
          </span>
              <span className="block text-left">
             <h2 className="text-white leading-10 font-bold uppercase">{t('Media')}</h2>
             <ul className="text-white list-none my-5 sm:list-none md:list-none lg:list-none xl:list-none">
                                                          <li><a href="https://unep.org/media-centre" target="_blank" rel="noopener noreferrer">{t('Media Centre')}</a></li>
                                                          <li><a href="https://unep.org/news-and-stories" target="_blank" rel="noopener noreferrer">{t('News & Stories')}</a></li>
             </ul>
          </span>
            </div>
          </div>

          <div className="flex flex-wrap md:flex md:flex-nowrap lg:flex-nowrap lg:flex">
            <div className="lg:w-4/6 lg:mr-2">
              <div className="col-span-12 grid grid-cols-12 gap-4 md:mb-6 mb:h-28 lg:mb-6 lg:h-28">
                <div className="md:col-span-2 col-span-12 lg:col-span-2 text-center"><Unep/></div>
                <div className="md:col-span-4 col-span-12 lg:col-span-4 text-center lg:pt-7 md:pt-7"><Emblem/></div>
              </div>

              <div className="col-span-12 grid grid-cols-12 lg:mt-0 md:mt-0 gap-2 mt-2">
                <ul
                  className="divide-x divide-white divide-opacity-40 md:col-span-8 col-span-12 lg:text-base md:text-base lg:col-span-8 lg:text-left md:text-left text-center mt-12 mb-12 mb:mt-auto mb:mb-auto lg:mt-auto lg:mb-auto">
                  <li className="inline-block leading-3 pl-0">
                    <a href="#" className="mr-2.5 text-white text-opacity-50">
                      © UNEP
                    </a>
                  </li>
                  <li className="inline-block leading-3">
                    <a href="https://www.unep.org/node/18424/" className="mx-2.5 text-white text-opacity-50">
                      {t('Terms of Use')}
                    </a>
                  </li>
                  <li className="inline-block leading-3">
                    <a href="https://www.unep.org/node/28178/" className="mx-2.5 text-white text-opacity-50">
                      {t('Privacy')}
                    </a>
                  </li>
                  <li className="inline-block leading-3">
                                                                 <a href="https://unep.org/about-un-environment/why-does-un-environment-matter/un-environment-project-concern"
                       className="mx-2.5 text-white text-opacity-50">
                      {t('Report a project concern')}
                    </a>
                  </li>
                </ul>

                <ul
                  className="col-span-12 md:col-span-3 md:text-3lg lg:text-lg lg:col-span-3 lg:text-right md:text-right text-center">
                  <li className="inline-block pr-2.5 font- text-white"><a href="https://www.facebook.com/unep"
                                                                          target="_blank"
                                                                          rel="noreferrer"><i><FaFacebookSquare/></i></a>
                  </li>
                  <li className="inline-block pr-2.5 text-white"><a href="https://twitter.com/UNEP" target="_blank"
                                                                    rel="noreferrer"><i><FaTwitter/></i></a></li>
                  <li className="inline-block pr-2.5 text-white"><a href="https://www.linkedin.com/company/unep/"
                                                                    target="_blank" rel="noreferrer"><i><FaLinkedinIn/></i></a>
                  </li>
                  <li className="inline-block pr-2.5 text-white"><a href="https://www.instagram.com/unep/"
                                                                    target="_blank"
                                                                    rel="noreferrer"><i><FaInstagram/></i></a></li>
                  <li className="inline-block pr-2.5 text-white"><a
                    href="https://www.youtube.com/unenvironmentprogramme" target="_blank"
                    rel="noreferrer"><i><FaYoutube/></i></a></li>
                  <li className="inline-block pr-2.5 text-white"><a href="https://www.weibo.com/unepandyou?is_hot=1"
                                                                    target="_blank"
                                                                    rel="noreferrer"><i><FaWeibo/></i></a></li>
                </ul>
              </div>

            </div>


            <div className="w-full mx-0 md:w-2/5 lg:w-2/5 lg:mr-0 md:mr-0 order-first md:order-last lg:order-last">
              <div
                className="w-full lg:mt-7.5 md:mt-7.5 md:h-45 lg:h-45 h-36 flex flex-row text-center border-white border-solid border-4">
                <InfoBox/>
              </div>
            </div>

          </div>
        </div>
      </div>


    </div>
  )
}

export default MainFooter;
