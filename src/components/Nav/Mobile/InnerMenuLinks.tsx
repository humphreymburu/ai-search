import PropTypes from "prop-types";
import React from "react";

function InnerMenuLinks({ name, to, styles, liststyles }) {
  return (
    <li
      className={`w-7/15 border border-white border-opacity-50 mt-1 mr-0 mb-1 ml-0 ${liststyles}`}
    >
      <a
        className={`block p-1 text-sm leading-5 text-white ${styles}`}
        href={to}
      >
        {name}
      </a>
    </li>
  );
}

InnerMenuLinks.propTypes = {
  name: PropTypes.string.isRequired,
  to: PropTypes.string,
  styles: PropTypes.string,
  liststyles: PropTypes.string,
};

export default InnerMenuLinks;
