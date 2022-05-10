import React from "react";
import GetInvolvedItem from "./GetInvolvedItem";

function GetInvolved() {
  return (
    <div className="page_container container lg:max-w-9xl mx-auto">
      <div className="block md:flex flex-row m-auto py-10 md:py-24 getInvolvedWrap lg:mx-14.5 mx-auto">
        <GetInvolvedItem 
      href={'/explore-topics'}
      name={'Learn about our work'}
      imageUrl={'https://www.unenvironment.org/themes/custom/UNEP_3Spot/img/icon_learn.svg'}
      />
      <GetInvolvedItem 
      href={'/get-involved'}
      name={'Get involved'}
      imageUrl={'https://www.unep.org/themes/custom/UNEP_3Spot/img/icon_getinvolved.svg'}
      />
      <GetInvolvedItem 
      href={'/subscribe'}
      name={'Sign up for updates'}
      imageUrl={'https://www.unep.org/themes/custom/UNEP_3Spot/img/icon_signup.svg'}
      />
      </div>
    </div>
  );
}


export default GetInvolved;
