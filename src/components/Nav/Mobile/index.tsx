import { useState } from "react";
import MobileMenuLanding from "./Landing";
import Languages from "./Landing/languages";
import WhatWeDo from "./Landing/what-we-do";
import WhereWeWork from "./Landing/where-we-work";
import WhoWeAre from "./Landing/who-we-are";
import Search from "./Search";
import SearchBar from "./Search/searchbar";
import Toggle from "./Toggle";
import Logo from "../TopBar/Logo";

/**
 * This is the mobile header.
 *
 * It provides a wrapper for the child components to manage the navigation
 * on mobile screens.
 *
 * @todo remove repeated code blocks
 * @todo add support for a language context
 */
function MobileMenu() {
  const [menuStatus, toggleMenuStatus] = useState(false);
  const [menuType, setMenuType] = useState("");
  const [innerMenuType, setInnerMenuType] = useState("landing");

  return (
    <header className="w-full bg-white fixed h-14 md:hidden z-10 shadow-md">
      <div className="flex items-center justify-between h-14 mx-auto z-0">
        <div className={"w-1/2 pl-2 py-3 md: pl-0"}>
          <Logo />
        </div>

        <div className={"w-1/2 flex flex-row-reverse"}>
          <Toggle
            menuStatus={menuStatus}
            toggleMenuStatus={toggleMenuStatus}
            setMenuType={setMenuType}
          />

          <Search
            menuStatus={menuStatus}
            toggleMenuStatus={toggleMenuStatus}
            setMenuType={setMenuType}
          />
        </div>
      </div>

      {menuStatus && (
        <div style={{ maxHeight: 300 }} className={"bg-unep-blue"}>
          {menuType === "search-bar" && (
            <div
              className={
                "overflow-scroll block absolute w-full bg-unep-blue text-white z-50 left-0 right-0 mt-0 p-5 shadow-mobile-menu"
              }
            >
              <SearchBar />
            </div>
          )}

          {menuType === "links" && (
            <div
              style={{ maxHeight: 400 }}
              className={
                "overflow-scroll block absolute w-full bg-unep-blue z-50 left-0 right-0 mt-0 p-5 shadow-mobile-menu"
              }
            >
              {innerMenuType === "landing" && (
                <MobileMenuLanding setInnerMenuType={setInnerMenuType} />
              )}

              {innerMenuType === "who-we-are" && (
                <WhoWeAre setInnerMenuType={setInnerMenuType} />
              )}

              {innerMenuType === "where-we-work" && (
                <WhereWeWork setInnerMenuType={setInnerMenuType} />
              )}

              {innerMenuType === "what-we-do" && (
                <WhatWeDo setInnerMenuType={setInnerMenuType} />
              )}

              {innerMenuType === "languages" && (
                <Languages setInnerMenuType={setInnerMenuType} />
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default MobileMenu;
