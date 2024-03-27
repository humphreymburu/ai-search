import React from "react";

const icons = {
  "submit-fill": (
    <path d="m12.815 12.197-7.532 1.255a.5.5 0 0 0-.386.318L2.3 20.728c-.248.64.421 1.25 1.035.942l18-9a.75.75 0 0 0 0-1.341l-18-9c-.614-.307-1.283.303-1.035.942l2.598 6.958a.5.5 0 0 0 .386.318l7.532 1.255a.2.2 0 0 1 0 .395Z" />
  ),
  submit: (
    <g stroke="currentColor" strokeWidth="2">
      <path d="m12.815 12.197-7.532 1.255a.5.5 0 0 0-.386.318L2.3 20.728c-.248.64.421 1.25 1.035.942l18-9a.75.75 0 0 0 0-1.341l-18-9c-.614-.307-1.283.303-1.035.942l2.598 6.958a.5.5 0 0 0 .386.318l7.532 1.255a.2.2 0 0 1 0 .395Z" />
    </g>
  ),
};

const SubmitIcon = ({
  type,
  size,
  "aria-hidden": ariaHidden,
  fillColor,
  ...props
}) => {
  const icon = icons[type];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden={ariaHidden}
      {...props}
    >
      {icon && (
        <g fill={type === "submit-fill" ? fillColor || "blue" : "transparent"}>
          {icon}
        </g>
      )}
    </svg>
  );
};

export default SubmitIcon;
