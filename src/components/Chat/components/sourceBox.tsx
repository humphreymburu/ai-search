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
  const slicedText = truncate(source.title!, 40);
  return (
    <div
      className="flex justify-center items-center min-w-max rounded-md box-border inline-end-0 bg-white"
      onClick={async () => {
        window.open(source.url, "_blank");
      }}
    >
      <a className="flex justify-center items-center min-w-max h-8 cursor-pointer no-underline box-border p-2 gap-6 inline-end-6 border border-solid border-neutral-quarternary bg-solid-tertiary font-bold">
        <span className="flex flex-col gap-6 justify-between py-4 flex-1 min-w-max leading-4 font-normal text-unep-blue text-sm">
          {slicedText}
        </span>
      </a>
    </div>
  );
}

export default SourceBox;
