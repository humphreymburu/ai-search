import React from 'react';
import PropTypes from 'prop-types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';

library.add(faSearch, faTimes);

/**
 * Search mobile navigation
 */
function Search({menuStatus, toggleMenuStatus, setMenuType}){
    return (
        <div
        onClick={() => {
            setMenuType('search-bar');
            toggleMenuStatus(!menuStatus)
        }}
        className={`border-l border-gray-300 ${menuStatus ? 'bg-gray-100' : ''} hover:bg-gray-200 px-3 py-4`}
        >
          <FontAwesomeIcon icon={faSearch} className="text-darkblue"/>
        </div>
    );
}

Search.propTypes = {
    menuStatus: PropTypes.bool.isRequired,
    toggleMenuStatus: PropTypes.func.isRequired,
    setMenuType: PropTypes.func.isRequired,
}

export default Search;
