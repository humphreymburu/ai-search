import { useRouter } from "next/router";

const LogoImage = () => {
  const router = useRouter();
  const { locale } = router;

  if (locale === "ar") {
    return (
      <a href="https://www.unep.org/ar">
        <img
          src={"https://cdn.unenvironment.org/arabic-unep-logo.png"}
          alt="Logo"
          className="h-10 md:h-16 cursor-pointer"
        />
      </a>
    );
  } else if (locale === "zh-Hans") {
    return (
      <a href="https://www.unep.org/zh-hans">
        <img
          src={"https://cdn.unenvironment.org/chinese-unep-logo.png"}
          alt="Logo"
          className="h-10 md:h-16 cursor-pointer"
        />
      </a>
    );
  } else if (locale === "es") {
    return (
      <a href="https://www.unep.org/es">
        <img
          src={"https://cdn.unenvironment.org/spanish-unep-logo.png"}
          alt="Logo"
          className="h-10 md:h-16 cursor-pointer"
        />
      </a>
    );
  } else if (locale === "fr") {
    return (
      <a href="https://www.unep.org/fr">
        <img
          src={"https://cdn.unenvironment.org/french-unep-logo.png"}
          alt="Logo"
          className="h-10 md:h-16 cursor-pointer"
        />
      </a>
    );
  } else if (locale === "ru") {
    return (
      <a href="https://www.unep.org/ru">
        <img
          src={"https://cdn.unenvironment.org/russian-unep-logo.png"}
          alt="Logo"
          className="h-10 md:h-16 cursor-pointer"
        />
      </a>
    );
  } else {
    return (
      <a href="https://www.unep.org/">
        <img
          src={"https://cdn.unenvironment.org/unep_logo.svg"}
          alt="Logo"
          className="h-10 md:h-16 cursor-pointer"
        />
      </a>
    );
  }
};

function Logo() {
  return (
    <div className="flex justify-start items-center">
      <LogoImage />
    </div>
  );
}

export default Logo;
