import React from 'react';
import PropTypes from 'prop-types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core'
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons'


library.add(faChevronLeft);

function BackButton({setInnerMenuType}) {
    return (        
        <li style={{ borderTopLeftRadius: 20, borderBottomLeftRadius: 20}} className="bg-white inline-block mt-4 mr-5 mb-1 ml-0 pr-1 text-unep-blue text-lg">
            <a onClick={() => {
            setInnerMenuType('landing')
            }}
            className="px-1.5 py-1.5 block text-sm" href="#"><FontAwesomeIcon icon='chevron-left' className="text-base"/>&nbsp;&nbsp;Back</a>
        </li>            
    )
}

BackButton.propTypes = {
    setInnerMenuType: PropTypes.func.isRequired,
}

export default BackButton;