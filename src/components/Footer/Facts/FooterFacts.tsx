import React, {useEffect, useState} from "react";
import facts from "./facts.json";


export default function FooterFacts() {
  
  let cleanBody;

  const [index, setIndex] = useState(0)

  useEffect(() => {
    handleNext();
  }, []);

  const handleNext = () => {
    const randomInt = Math.floor(Math.random() * 8);
    setIndex(randomInt)
  };

  const fact = facts[index];

  if (fact !== undefined) {
    //Remove html tags on body content
    const regex = /(<([^>]+)>)/ig;
    cleanBody = fact.body.replace(regex, '');
  }

  //background image
  const backgroundBg = {
    backgroundImage: "url(" + fact.factImageUrl + ")"
  };

  return (
    <>
      <div
        className="flex sm:flex-1 flex-col lg:flex-row w-full lg:space-x-2 space-y-2 lg:space-y-0 mb-2 lg:mb-4 	overflow-hidden w-full h-32.5	md:h-full lg:h-full lg:px-3 lg:pt-5 md:px-3 md:pt-5 bg-contain bg-no-repeat bg-right backgroundBg"
        style={backgroundBg}>

        <div className="w-full text-white lg:w-1/4">
          <div className="absolute lg:pl-0 lg:pt-2 md:pt-2 md:pl-0 lg:pt-2 md:pt-2 pt-2 pl-5 lg:w-80">
            <h1
              className="text-left mb-2.5 mt-3.5 text-lg font-bold lg:text-2xl md:text-2xl lg:mt-2.5 md:lt-2.5  lg:mb-3.9 md:mb-3.9 factbox_text">{fact.title}</h1>
            <div
              className="clear-both float-left leading-4	w-3/5	text-3sm lg:w-full lg:w-full text-lg font-normal lg:font-light md:font-light md:text-base lg:text-base	factbox_text text-left ">
              {cleanBody}
            </div>
          </div>

        </div>

        <div className="relative w-full md:h-48 lg:h-48 h-44 lg:w-full">
          <div className="">
          </div>
        </div>
      </div>
    </>
  )
}
