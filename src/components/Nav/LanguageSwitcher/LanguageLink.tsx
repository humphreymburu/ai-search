import React from 'react';
import PropTypes from "prop-types";

function LanguageLink({name, to, styles}) {
    return(
    <li>
        <a className={`px-5 pt-1 block mx-auto hover:bg-darkgray 
        ${styles}`} href={to}>{name}</a>
    </li>
    )
}

LanguageLink.propTypes = {
    name: PropTypes.string.isRequired,
    to: PropTypes.string,
    styles: PropTypes.string,
  };

export default LanguageLink;