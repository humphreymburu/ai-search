import React, {useState} from "react";
import {library} from '@fortawesome/fontawesome-svg-core'
import {faChevronUp, faChevronDown} from '@fortawesome/free-solid-svg-icons'
import SDGLogo from "../Logos/SDG";

library.add(faChevronUp, faChevronDown);
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import OutsideClickHandler from 'react-outside-click-handler';
import {useTranslation} from 'react-i18next';

import MenuLink from "./MenuLink";

function MainMenu() {
  const {t} = useTranslation();

  const [menuDisplay, toggleMenuDisplay] = useState(false)
  const [menuType, toggleMenuType] = useState('')
  const [menuItems] = useState({
    Topics: [
      {
        to: '',
        name: 'Ecosystems'
      }
    ]
  })

  return (
    <OutsideClickHandler
      onOutsideClick={() => {
        toggleMenuDisplay(false);
        toggleMenuType('');
      }}
    >
      <div className="flex flex-row items-center relative">
        <nav className='h-auto'>
          <ul className='flex items-start m-0 p-0 h-full'>
            <li>
              <a
                onClick={() => {
                  toggleMenuDisplay(true);
                  toggleMenuType('About')
                }}
                className={`block lg:h-30 lg:leading-20 hover:bg-menu-pink hover:bg-opacity-25 ${(menuDisplay && menuType === 'About') ? 'border-unep-blue border-b-4 bg-menu-pink bg-opacity-25' : ''} text-menu-gray text-2lg lg:text-4lg font-normal	py-2 px-4`}
                href='#'>{t('Who we are')} <FontAwesomeIcon
                icon={`${(menuDisplay && menuType === 'About') ? 'chevron-up' : 'chevron-down'}`}
                className='text-base font-black'/></a>
              {menuType === 'About' &&
              <div className={`block absolute lg:max-w-9xl mx-auto bg-unep-blue z-50 left-0 right-0`}>
                <div className='container bg-unep-blue my-4 mx-auto py-5'>
                  <ul className='text-white grid grid-cols-4 max-w-8xl mx-auto'>
                    <MenuLink name={t('About Us')} to='/about-un-environment'/>
                    <MenuLink name={t('Structure & Leadership')} to='/about-un-environment/why-does-un-environment-programme-matter/structure-and-leadership'/>
                    <MenuLink name={t('Committee of Permanent representatives')} to='/cpr'/>
                    <MenuLink name={t('UN Environment Assembly')} to='/environmentassembly/about-united-nations-environment-assembly'/>
                    <MenuLink name={t('Funding and Partnerships')} to='/about-un-environment/funding-and-partnerships'/>
                    <MenuLink name={t('Policies and strategies')} to='/about-un-environment/policies-and-strategies'/>
                    <MenuLink liststyles='' name={t('Evaluation Office')} to='/about-un-environment/evaluation' styles=''/>
                    <MenuLink liststyles='' name={t('Civil Society Engagement')} to='/civil-society-engagement'/>
                    <MenuLink liststyles='' name={t('Private Sector Engagement')} to='/about-un-environment/private-sector-engagement'/>
                    <MenuLink name={t('Faith for Earth Engagement')} to='/about-un-environment/faith-earth-initiative'/>
                  </ul>
                </div>
              </div>
              }

            </li>
            <li><a
              onClick={() => {
                toggleMenuDisplay(true);
                toggleMenuType('Region')
              }}
              className={`block lg:h-30 lg:leading-20 hover:bg-menu-pink hover:bg-opacity-25 ${(menuDisplay && menuType === 'Region') ? 'border-unep-blue border-b-4 bg-menu-pink bg-opacity-25' : ''} text-menu-gray text-2lg lg:text-4lg font-normal py-2 px-4`}
              href='#'>{t('Where we work')} <FontAwesomeIcon
              icon={`${(menuDisplay && menuType === 'Region') ? 'chevron-up' : 'chevron-down'}`}
              className='text-base font-black'/></a>
              {menuType === 'Region' &&
              <div className={`${menuDisplay ? 'block' : 'hidden'} absolute w-full bg-unep-blue z-50 left-0 right-0`}>
                <div className='container my-4 mx-auto py-5 px-4'>
                  <ul className='text-white grid grid-cols-6 max-w-8xl mx-auto'>
                    <MenuLink liststyles='' name={t('Africa')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Asia & Pacific')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Europe')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Latin America and the Caribbean')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('North America')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('West Asia')} to='' styles=''/>
                  </ul>
                </div>
              </div>
              }

            </li>
            <li><a
              onClick={() => {
                toggleMenuDisplay(true);
                toggleMenuType('Topics')
              }}
              className={`block lg:h-30 lg:leading-20 hover:bg-menu-pink hover:bg-opacity-25 ${(menuDisplay && menuType === 'Topics') ? 'border-unep-blue border-b-4 bg-menu-pink bg-opacity-25' : ''} text-menu-gray text-2lg lg:text-4lg font-normal py-2 px-4`}
              href='#'>{t('What we do')} <FontAwesomeIcon
              icon={`${(menuDisplay && menuType === 'Topics') ? 'chevron-up' : 'chevron-down'}`}
              className='text-base font-black'/></a>
              {menuType === 'Topics' &&
              <div className={`${menuDisplay ? 'block' : 'hidden'} absolute w-full bg-unep-blue z-50 left-0 right-0`}>
                <div className='container my-4 mx-auto py-5 px-4'>
                  <ul className='text-white text-lg grid grid-cols-4 max-w-8xl mx-auto'>
                    {menuItems.Topics.map((menu, key) => (
                      <MenuLink liststyles='' name={menu.name} to={menu.to} key={key} styles=''/>
                    ))}
                    <MenuLink liststyles='' name={t('Air')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Biosafety')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Chemicals and waste')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Climate change')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Disasters and conflict')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Ecosystems and biodiversity')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Education and environment')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Energy')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Environment under review')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Environmental rights and governance')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Extractives')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Forests')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Gender')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Green Economy')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Oceans and Seas')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Resource efficiency')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Sustainable Development Goals')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Techonology')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Transport')} to='' styles=''/>
                    <MenuLink liststyles='' name={t('Water')} to='' styles=''/>
                  </ul>
                </div>
              </div>
              }
            </li>
            <li><a
              className='block lg:h-30 lg:leading-20 hover:bg-menu-pink hover:bg-opacity-25 text-menu-gray text-2lg lg:text-4lg font-normal py-2 px-4'
              href='/ publications-data'>{t('Publications & Data')}</a></li>
          </ul>
        </nav>
        <div className="goals_wheel"><SDGLogo/></div>
      </div>

    </OutsideClickHandler>

  );
}

export default MainMenu;
