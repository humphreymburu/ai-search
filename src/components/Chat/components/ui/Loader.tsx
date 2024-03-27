import React from "react";

const Loader = ({ count = 4 }) => {
  return (
    <div className="flex flex-col justify-between items-start gap-4 h-1/2 my-10">
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className={`h-2 rounded-full bg-gradient-to-r from-gray-200 via-gray-50 to-gray-300 animate-pulse ${
            i === count - 1 ? "w-7/10" : "w-9/10"
          }`}
        />
      ))}
    </div>
  );
};

export default Loader;
