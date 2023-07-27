import { useRouter } from "next/router";
import React from "react";

export const UnepLogoImage = () => {
  const router = useRouter();
  const { locale } = router;

  if (locale === "ar") {
    return (
      <img
        src={"https://cdn.unenvironment.org/arabic-footer-unep-logo.png"}
        alt="Unep Logo"
        className="h-auto w-1/3 mx-auto lg:mx-0 lg:w-24 xl:mx-0 xl:w-24"
      />
    );
  } else if (locale === "zh-Hans") {
    return (
      <img
        src={"https://cdn.unenvironment.org/chinese-footer-unep-logo.png"}
        alt="Unep Logo"
        className="h-auto w-1/3 mx-auto lg:mx-0 lg:w-24 xl:mx-0 xl:w-24"
      />
    );
  } else if (locale === "es") {
    return (
      <img
        src={"https://cdn.unenvironment.org/spanish-footerunep-logo.png"}
        alt="Unep Logo"
        className="h-auto w-1/3 mx-auto lg:mx-0 lg:w-24 xl:mx-0 xl:w-24"
      />
    );
  } else if (locale === "fr") {
    return (
      <img
        src={"https://cdn.unenvironment.org/french-ffooter-unep-logo.png"}
        alt="Unep Logo"
        className="h-auto w-1/3 mx-auto lg:mx-0 lg:w-24 xl:mx-0 xl:w-24"
      />
    );
  } else if (locale === "ru") {
    return (
      <img
        src={"https://cdn.unenvironment.org/russian-footer-unep-logo.png"}
        alt="Unep Logo"
        className="h-auto w-1/3 mx-auto lg:mx-0 lg:w-24 xl:mx-0 xl:w-24"
      />
    );
  } else {
    return (
      <img
        src={"https://cdn.unenvironment.org/unep-logo-footer.png"}
        alt="Unep Logo"
        className="h-auto w-1/3 mx-auto lg:mx-0 lg:w-24 xl:mx-0 xl:w-24"
      />
    );
  }
};
