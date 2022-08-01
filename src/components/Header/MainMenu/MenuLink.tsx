import React from 'react';
import PropTypes from "prop-types";

interface menuState {
  liststyles: string;
  name: string;
  to: string;
  styles: string;
}

function MenuLink({liststyles, name, to, styles}: menuState): JSX.Element {
    return(
        <li className={`mb-1 mr-3 ${liststyles}`}>
            <a
              className={`py-1 px-2 hover:bg-blue-700 hover:bg-opacity-25 text-lg font-normal block ${styles}`}
              href={to}
            >
              {name}
            </a>
        </li>
    )
}

MenuLink.propTypes = {
    liststyles: PropTypes.string,
    name: PropTypes.string.isRequired,
    to: PropTypes.string,
    styles: PropTypes.string,
  };

export default MenuLink;
