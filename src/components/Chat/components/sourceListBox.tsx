import React from "react";
import { type Source } from "../types";

export type sourceAction = {
  source: Source;
  highlighted?: boolean;
  onMouseEnter?: () => any;
  onMouseLeave?: () => any;
};

function SourceBox({ source }: sourceAction) {
  return (
    <ul className="w-full ml-2">
      <li
        className="list-disc list-inside dark:text-gray-400 font-semibold"
        onClick={async () => {
          window.open(source.url, "_blank");
        }}
      >
        <a className="cursor-pointer no-underline w-full space-y-1 dark:text-gray-400 text-sm tracking-wide	text-blue-100 hover:text-opacity-75">
          {source.title}
        </a>
      </li>
    </ul>
  );
}

export default SourceBox;
