import React from 'react';
import PropTypes from "prop-types";

function GeneralMenuLinks({name, to, styles, liststyles}) {
    return(
    <li className={`text-sm uppercase text-white my-2 w-2/5 inline-block ${liststyles}`}><a className={`${styles}`} href={to}>{name}</a></li>             
    )
}

GeneralMenuLinks.propTypes = {
    name: PropTypes.string.isRequired,
    to: PropTypes.string,
    styles: PropTypes.string,
    liststyles: PropTypes.string, 
};

export default GeneralMenuLinks;