import PropTypes from "prop-types";
import React from "react";

function LanguageLinks({ name, to, styles, liststyles }) {
  return (
    <li
      className={`mt-3 mr-10 mb-3 ml-10 border-b border-white border-opacity-25 ${liststyles}`}
    >
      <a className={`block p-1 text-sm text-white ${styles}`} href={to}>
        {name}
      </a>
    </li>
  );
}

LanguageLinks.propTypes = {
  name: PropTypes.string.isRequired,
  to: PropTypes.string,
  styles: PropTypes.string,
  liststyles: PropTypes.string,
};

export default LanguageLinks;
