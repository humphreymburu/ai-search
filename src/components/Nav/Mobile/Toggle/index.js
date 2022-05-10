import React from 'react';
import PropTypes from 'prop-types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

library.add(faBars,faTimes);


/**
 * Toggle mobile navigation
 */
function Toggle({menuStatus, toggleMenuStatus, menuType, setMenuType}){    
    const icon = (menuStatus === true && menuType === 'links') ? 'times' : 'bars';

    return (
        <div 
        onClick={() => {
            setMenuType('links');
            toggleMenuStatus(!menuStatus)
        }}
        className={`border-l border-gray-300 ${menuStatus ? 'bg-gray-100' : ''} hover:bg-gray-200 px-3 py-4`}
        >
          <FontAwesomeIcon icon={icon} className="text-darkblue"/>
        </div>
    );
}

Toggle.propTypes = {
    menuStatus: PropTypes.bool.isRequired,
    toggleMenuStatus: PropTypes.func.isRequired,
    menuType: PropTypes.func,
    setMenuType: PropTypes.func.isRequired,
}

export default Toggle;