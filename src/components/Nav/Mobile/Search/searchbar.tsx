import React from "react";

function SearchBar() {
  return (
    <div className="container my-0 mx-auto text-center">
      <form>
        <div className="inline-block">
          <label htmlFor="search" className="invisible hidden">
            Search
          </label>
          <input
            className="border-b border-white border-opacity-25 bg-transparent font-hairline italic mx-1 py-1.5 text-white"
            title="Enter the terms you wish to search for."
            placeholder="Search..."
            type="search"
            id="searchlabel"
            value=""
          ></input>
        </div>
        <input
          className="px-2 py-1.5 bg-white text-unep-blue uppercase text-sm"
          type="submit"
          id="submit"
          value="Search"
        ></input>
      </form>
    </div>
  );
}

export default SearchBar;
