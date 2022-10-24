import React from 'react';
import PropTypes from 'prop-types';

function TopbarLink({liststyles, name, to, styles}) {
    return(
        <li className={`px-1 text-xl ${liststyles}`}>
            <a className={`hover:bg-unep-gray active:bg-gray-600 px-4 py-3 text-sm leading-10 ${styles}`} href={to}>{name}</a>
        </li>   
    )
}


TopbarLink.propTypes = {
    liststyles: PropTypes.string,
    name: PropTypes.string.isRequired,
    to: PropTypes.string,
    styles: PropTypes.string,
  };

export default TopbarLink;