import React, { useState } from "react";
import { usePromiseTracker } from "react-promise-tracker";
import BeatLoader from "react-spinners/BeatLoader";


function Spinner (props) {

    

    
    const { promiseInProgress } = usePromiseTracker();

    return (
        <div className="bg-gray-200/50 z-5 flex justify-center align-middle">
        {
        
        promiseInProgress && (
                    <BeatLoader color={'#534b4b'} className="block mx-auto" size={15} />
        )

        }
        </div>
    )
};


export default Spinner