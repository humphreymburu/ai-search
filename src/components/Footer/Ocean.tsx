import React from "react";
import OceanPic from './Logos/ocean.svg';

const Ocean = () => {
  return (
    <div>
      <img src={OceanPic} alt="Ocean" className="h-auto w-1/2	md:w-1/4 lg:w-1/4	mx-0"/>
    </div>
  );
}
export default Ocean;