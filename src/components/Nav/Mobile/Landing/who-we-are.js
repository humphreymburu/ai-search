import React from 'react';
import PropTypes from 'prop-types';
import BackButton from '../BackButton';

import InnerMenuLinks from "../InnerMenuLinks";

function WhoWeAre({setInnerMenuType}) {
    return (       
        <div className="m-0 p-0">
            <ul style={{minHeight: 300}} className="transition duration-1000 ease-in-out">
                <BackButton setInnerMenuType={setInnerMenuType}/>
                <li className="my-3 bg-unep-blue overflow-scroll">
                    <div className="mt-0 mr-0 mb-0 ml-1">
                        <ul className="flex justify-between flex-wrap m-0 p-0">                              
                            <InnerMenuLinks liststyles='' name='About Us' to='' styles=''/>
                            <InnerMenuLinks liststyles='' name='Structure & Leadership' to='' styles=''/> 
                            <InnerMenuLinks liststyles='' name='Committee of Permanent Representatives' to='' styles=''/> 
                            <InnerMenuLinks liststyles='' name='UN Environment Assembly' to='' styles=''/> 
                            <InnerMenuLinks liststyles='' name='Funding and Partnerships' to='' styles=''/> 
                            <InnerMenuLinks liststyles='' name='Policies and strategies' to='' styles=''/> 
                            <InnerMenuLinks liststyles='' name='Evaluation Office' to='' styles=''/> 
                            <InnerMenuLinks liststyles='' name='Civil Society Engagement' to='' styles=''/> 
                            <InnerMenuLinks liststyles='' name='Private Sector Engagement' to='' styles=''/> 
                            <InnerMenuLinks liststyles='' name='Faith for Earth engagement' to='' styles=''/> 
                        </ul>
                    </div>
                </li>
            </ul>
        </div>
        
    )
}

WhoWeAre.propTypes = {
    setInnerMenuType: PropTypes.func.isRequired
}

export default WhoWeAre;