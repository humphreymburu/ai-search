import React from "react";
import PropTypes from 'prop-types';
import {library} from '@fortawesome/fontawesome-svg-core'
import {faAngleRight} from '@fortawesome/free-solid-svg-icons'

library.add(faAngleRight);
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
//import {useTranslation} from 'react-i18next';

/**
 *
 * @param name string the name of the link
 * @param href string on click where the user will go
 */
function GetInvolvedItem({name, href, imageUrl}) {
  //const {t} = useTranslation();

  return (
    <a
      className={'w-full md:w-1/3 block md:flex flex-col justify-center items-center md:border-r md:border-unepgray-400 getInvolved_block px-6 py-4 md:p-6 text-left md:text-center overflow-hidden md:overflow-auto'}
      href={href}>
      <img className={'float-left md:float-none w-10 mr-7 md:mr-0 md:w-auto'} src={imageUrl}/>
      <div className={'text-unep-blue font-semibold text-xl md:text-2xl mt md:mt-10 hover:opacity-75'}>
        {(name)} <FontAwesomeIcon icon={'angle-right'} className='font-thin text-lg text-gray-400'/>
      </div>
    </a>
  );
}

GetInvolvedItem.propTypes = {
  name: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
}

export default GetInvolvedItem;
