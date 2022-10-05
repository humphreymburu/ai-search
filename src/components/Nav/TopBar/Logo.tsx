import React from "react";
import Link from 'next/link'
import { useRouter } from 'next/router';


const LogoImage = () => {
  
  const router = useRouter();
  const { locale } = router;

  if (locale === 'ar') {
    return <Link href="https://www.unep.org/ar">
      <img src={'https://cdn.unenvironment.org/arabic-unep-logo.png'} alt="Logo" className="h-10 md:h-16 cursor-pointer" />
      </Link>
  } else if (locale === 'zh-Hans') {
    return <Link href="https://www.unep.org/zh-hans">
      <img src={'https://cdn.unenvironment.org/chinese-unep-logo.png'} alt="Logo" className="h-10 md:h-16 cursor-pointer" />
    </Link>
  } else if (locale === 'es') {
    return <Link href="https://www.unep.org/es">
      <img src={'https://cdn.unenvironment.org/spanish-unep-logo.png'} alt="Logo" className="h-10 md:h-16 cursor-pointer" />
  </Link>
  } else if (locale === 'fr') {
    return <Link href="https://www.unep.org/fr">
      <img src={'https://cdn.unenvironment.org/french-unep-logo.png'} alt="Logo" className="h-10 md:h-16 cursor-pointer" />
      </Link>
  } else if (locale === 'ru') {
    return <Link href="https://www.unep.org/ru">
      <img src={'https://cdn.unenvironment.org/russian-unep-logo.png'} alt="Logo" className="h-10 md:h-16 cursor-pointer" />
    </Link>
  } else {
    return <Link href="https://www.unep.org">
      <img src={'https://cdn.unenvironment.org/unep_logo.svg'} alt="Logo" className="h-10 md:h-16 cursor-pointer" />
    </Link>
  }
}

function Logo(){
  
  return (
    <div className='flex justify-start items-center'>
   <LogoImage />
    </div>
  );
}

export default Logo;
