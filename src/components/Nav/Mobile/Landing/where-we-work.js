import React from 'react';
import PropTypes from 'prop-types';
import BackButton from '../BackButton';

import InnerMenuLinks from "../InnerMenuLinks";

function WhereWeWork({setInnerMenuType}) {
    return (        
        <div className="m-0 p-0">
            <ul style={{minHeight: 300}} className="transition duration-1000 ease-in-out">
                <BackButton setInnerMenuType={setInnerMenuType}/>
                <li className="my-3 bg-unep-blue overflow-scroll">
                    <div className="mt-0 mr-0 mb-0 ml-1">
                        <ul className="flex justify-between flex-wrap m-0 p-0">                              
                            <InnerMenuLinks liststyles='' name='Africa' to='' styles=''/>
                            <InnerMenuLinks liststyles='' name='Asia and the Pacific' to='' styles=''/>
                            <InnerMenuLinks liststyles='' name='Europe' to='' styles=''/>
                            <InnerMenuLinks liststyles='' name='Latin America and the Caribbean' to='' styles=''/>
                            <InnerMenuLinks liststyles='' name='North America' to='' styles=''/>
                            <InnerMenuLinks liststyles='' name='West Asia' to='' styles=''/> 
                        </ul>
                    </div>
                </li>
            </ul>
        </div>       
    )
}

WhereWeWork.propTypes = {
    setInnerMenuType: PropTypes.func.isRequired
}

export default WhereWeWork;