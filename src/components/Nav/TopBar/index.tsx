import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faChevronUp,
  faChevronDown,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import React, { useState } from "react";
import Search from "./Search";
import TopbarLink from "./TopbarLink";
import LanguageSwitcher from "../LanguageSwitcher";

library.add(faChevronUp, faChevronDown, faSearch);

function TopBar() {
  const [menuStatus, toggleMenuStatus] = useState(false);

  const { t } = useTranslation();

  const router = useRouter();

  const { locale } = router;

  return (
    <div
      className="bg-darkgray relative h-10 z-20"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="container lg:max-w-{1400px} mx-auto flex items-center justify-between h-full">
        <div className="block lg:min-w-23 lg:max-w-half md:min-w-23 md:max-w-half"></div>

        <div className="w-full flex justify-end lg:mr-1.4 md:mr-1.4 lg:p-0	md:p-0">
          <div className="text-white text-sm h-full">
            <ul className="flex items-center m-0 p-0 h-full">
              <TopbarLink
                liststyles=""
                name={t("News, Stories & Speeches")}
                to="/news-and-stories"
              />
              <TopbarLink liststyles="" name={t("Events")} to="/events" />
              <TopbarLink
                liststyles=""
                name={t("Get Involved")}
                to="/get-involved"
              />
              <li className="px-1 relative leading-10 z-0">
                <LanguageSwitcher
                  menuStatus={menuStatus}
                  toggleMenuStatus={toggleMenuStatus}
                />
              </li>
            </ul>
          </div>
          <Search />
        </div>
      </div>
    </div>
  );
}

export default TopBar;
