import React from 'react';
import PropTypes from 'prop-types';
import BackButton from '../BackButton';

import InnerMenuLinks from "../InnerMenuLinks";

function WhatWeDo({setInnerMenuType}) {
    return (        
    <div className="m-0 p-0">
        <ul  style={{minHeight: 300}} className="transition duration-1000 ease-in-out">
            <BackButton setInnerMenuType={setInnerMenuType}/>
            <li className="my-3 bg-unep-blue overflow-scroll">
                <div className="mt-0 mr-0 mb-0 ml-1">
                    <ul className="flex justify-between flex-wrap m-0 p-0">                              
                        <InnerMenuLinks liststyles='' name='Air' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Biosafety' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Chemicals and waste' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Climate change' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Disasters and conflicts' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Ecosystems and biodiversity' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Education and environment' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Energy' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Environment under review' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Environmental rights and governance' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Extractives' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Forests' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Gender' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Green economy' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Oceans and seas' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Resource efficiency' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Sustainable Development Goals' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Technology' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Transport' to='' styles=''/> 
                        <InnerMenuLinks liststyles='' name='Water' to='' styles=''/> 
                    </ul>
                </div>
            </li>
        </ul>
    </div>       
    )
}

WhatWeDo.propTypes = {
    setInnerMenuType: PropTypes.func.isRequired
}

export default WhatWeDo;