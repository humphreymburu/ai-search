import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faChevronUp,
  faChevronDown,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import PropTypes from "prop-types";
import React from "react";
import { useDetectClickOutside } from "react-detect-click-outside";
import LanguageLink from "./LanguageLink";
import useLangContext from "../../context/LanguageList.context";

library.add(faChevronUp, faChevronDown, faSearch);

function LanguageSwitcher({ menuStatus, toggleMenuStatus }) {
  const router = useRouter();

  const { pathname, locale } = router;

  const { t } = useTranslation();

  const langs = useLangContext();

  /**
   * This can be found in a utility somewhere in the web.
   *
   * All its doing is map the abbreviations to language names.
   *
   * @param abbr
   * @returns {string}
   */
  const parseLanguageAbbreviations = (abbr) => {
    let languageName = "English";

    switch (abbr) {
      case "en":
        languageName = "English";
        break;
      case "ar":
        languageName = "العربية";
        break;
      case "es":
        languageName = "Español";
        break;
      case "fr":
        languageName = "Français";
        break;
      case "sw":
        languageName = "Kiswahili";
        break;
      case "pt-br":
        languageName = "Portuguese";
        break;
      case "ru":
        languageName = "Русский";
        break;
      case "zh-hans":
        languageName = "简体中文";
        break;
    }

    return languageName;
  };

  const ref = useDetectClickOutside({
    onTriggered: () => {
      toggleMenuStatus(false);
    },
  });

  return (
    <div ref={ref}>
      <>
        <a
          onClick={() => {
            toggleMenuStatus(true);
          }}
          className="hover:bg-unep-gray active:bg-gray-600 px-2 py-3"
          href="#"
        >
          Languages
          <FontAwesomeIcon
            icon={menuStatus ? faChevronUp : faChevronDown}
            className="ml-1 text-sm font-black"
          />
        </a>
        <ul
          className={`bg-unep-gray text-white max-w-lg w-auto absolute left-0 p-0 m-0 z-30 
          ${menuStatus ? "block" : "hidden"}`}
        >
          {langs.langs.map((language, key) => {
            return (
              <LanguageLink
                name={t(parseLanguageAbbreviations(language))}
                href={
                  language === "en"
                    ? `${pathname}`
                    : `/${language.replace(`/${locale}`, "")}${pathname}`
                }
                key={key}
              />
            );
          })}
        </ul>
      </>
    </div>
  );
}

LanguageSwitcher.propTypes = {
  menuStatus: PropTypes.bool,
  toggleMenuStatus: PropTypes.func,
  pageContext: PropTypes.object,
};

export default LanguageSwitcher;
