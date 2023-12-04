import { useTranslation } from "next-i18next";
import React, { useState, useEffect } from "react";
import { convertFilterObjectToUrl } from "../filters/utils";
import type { DefaultSearchProps } from "../withSearchParameters";
import withSearchParameters from "../withSearchParameters";

function EventFilter({ filterObject, router }: DefaultSearchProps) {
  const { t } = useTranslation("common");

  useEffect(() => {
    const newPath = { ...filterObject, filter_by: "latest" };

    router.push(
      `/events/filter/${convertFilterObjectToUrl(newPath).join("/")}`,
      undefined,
      {
        shallow: true,
      }
    );
  }, []);

  const [isUpcoming, setIsUpcoming] = useState(
    filterObject.filter_by === "latest"
  );

  const handleClick = () => {
    setIsUpcoming(!isUpcoming);

    const filterBy = isUpcoming ? "latest" : "past";

    const newPath = { ...filterObject, filter_by: filterBy };

    router.push(
      `/events/filter/${convertFilterObjectToUrl(newPath).join("/")}`,
      undefined,
      {
        shallow: true,
      }
    );
  };

  return (
    <>
      <p>
        {filterObject.filter_by === "latest"
          ? t("Current and Upcoming Events")
          : t("Past Events")}
      </p>

      <button
        onClick={handleClick}
        className="leading-8 transition-opacity hover:opacity-80 inline-block text-white border border-white text-sm uppercase font-normal px-4 py-1 no-underline w-60"
      >
        {filterObject.filter_by === "latest"
          ? "Revisit Past Events"
          : "View Upcoming"}
      </button>
    </>
  );
}

export default withSearchParameters(EventFilter);
