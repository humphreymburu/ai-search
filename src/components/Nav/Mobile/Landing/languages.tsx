import React from 'react';
import PropTypes from 'prop-types';
import BackButton from '../BackButton';

import LanguageLinks from "../LanguageLinks";

function Languages({setInnerMenuType}) {
    return (        
    <div className="m-0 p-0">
        <ul  style={{minHeight: 300}} className="w-fulltransition duration-1000 ease-in-out">
            <BackButton setInnerMenuType={setInnerMenuType}/>
            <li className="my-3 bg-unep-blue overflow-scroll">
                <div className="m-0 p-0">
                    <ul className="m-0 p-0 text-sm uppercase">                              
                        <LanguageLinks liststyles='' name='العربية' to='' styles=''/>
                        <LanguageLinks liststyles='' name='English' to='' styles=''/>
                        <LanguageLinks liststyles='' name='Español' to='' styles=''/>
                        <LanguageLinks liststyles='' name='Français' to='' styles=''/>
                        <LanguageLinks liststyles='' name='Kiswahili' to='' styles=''/>
                        <LanguageLinks liststyles='' name='Português' to='' styles=''/>
                        <LanguageLinks liststyles='' name='Русский' to='' styles=''/>
                        <LanguageLinks liststyles='' name='简体中文' to='' styles='border-0'/>  
                    </ul>
                </div>
            </li>
        </ul>
    </div>
    )
}

Languages.propTypes = {
    setInnerMenuType: PropTypes.func.isRequired
}

export default Languages;