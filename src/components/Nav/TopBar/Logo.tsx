import React from "react";
import Link from 'next/link'


function Logo(){
  return (
    <div className='flex justify-start items-center'>

      <Link href="https://www.unep.org">
        <img src={'https://cdn.unenvironment.org/unep_logo.svg'} alt="Logo" className="h-10 md:h-16"/>
      </Link>
    </div>
  );
}

export default Logo;
