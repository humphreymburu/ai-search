import React from "react";

export type Source = {
  url: string;
  title: string;
};
export type sourceAction = {
  source: Source;
  highlighted?: boolean;
  onMouseEnter?: () => any;
  onMouseLeave?: () => any;
};
const truncate = (text, maxLength) =>
  `${text?.slice(0, text?.substring(0, maxLength).lastIndexOf(" "))}...`;

function SourceBox({ source }: sourceAction) {
  const slicedText = truncate(source.title!, 300);
  return (
    <ul className="max-w-md space-y-1">
      <li>
        <div
          className="items-left bg-white"
          onClick={async () => {
            window.open(source.url, "_blank");
          }}
        >
          <a className="cursor-pointer no-underline">
            <li className="max-w-md space-y-1 text-unep-blue list-disc list-inside dark:text-gray-400 font-normaltext-sm">
              {slicedText}
            </li>
          </a>
        </div>
      </li>
    </ul>
  );
}

export default SourceBox;
