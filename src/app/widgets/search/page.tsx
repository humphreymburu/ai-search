"use client";

import { useState } from "react";

export default function SearchFormWidget() {
  const [keywords, setKeywords] = useState("");

  return (
    <div className="text-black">
      <form
        action="/resources"
        method="get"
        accept-charset="UTF-8"
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = `/resources/filter/keywords=${keywords}`;
        }}
      >
        <div>
          <label htmlFor="edit-keywords">Keyword(s)</label>
          <input
            placeholder="Search..."
            type="text"
            id="edit-keywords"
            name="keywords"
            value={keywords}
            size={30}
            maxLength={128}
            className="form-text"
            onChange={(e) => {
              setKeywords(e.target.value);
            }}
          />
        </div>
        <input type="submit" />
      </form>
    </div>
  );
}
