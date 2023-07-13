import React, { useState } from "react";
import SelectBox from "@unep/bundles/search/Form/SelectBox";
import { convertFilterObjectToUrl } from "../filters/utils";
import type { DefaultSearchProps } from "../withSearchParameters";
import withSearchParameters from "../withSearchParameters";

function DefaultSortBox({ filterObject, router }: DefaultSearchProps) {
  const { locale } = router;

  const sortByOptions = [
    {
      value: "publication_date",
      label: "Date",
    },
    {
      value: "relevance",
      label: "Best Match",
    },
  ];

  const [defaultSortOption, setDefaultOption] = useState(
    sortByOptions.filter((f) => f.value === filterObject.sort_by)[0]
  );

  console.log(defaultSortOption, "swa")

  const mapOptions = () => {
    return sortByOptions.map((item) => {
      const obj = {
        label: "",
        value: "",
      };

      obj.label = item.label;
      obj.value = item.value;

      return obj;
    });
  };

  const handleChange = (selectedOption) => {
    const newPath = { ...filterObject, ...{ sort_by: selectedOption.value } };

    setDefaultOption(selectedOption.value);

    router.push(
      `/resources/filter/${convertFilterObjectToUrl(newPath).join("/")}`,
      undefined,
      {
        shallow: true,
      }
    );
  };

  return (
    <div
      className={
        "container flex flex-wrap   align-center lg:space-x-2 space-x-0 items-center mx-auto mb-4 " +
        (locale == "ar"
          ? "flex-row-reverse justify-start"
          : "flex-row justify-end")
      }
    >
      <div
        className={"font-medium text-sm  " + (locale == "ar" ? "ml-2" : "mr-0")}
      >
        Sort by:
      </div>
      <div className={"lg:w-1/6 w-full"} dir={locale === "ar" ? "rtl" : "ltr"}>
        <SelectBox
          dark={false}
          defaultValue={mapOptions()[0]}
          options={mapOptions()}
          isMulti={false}
          backspaceRemovesValue={false}
          isClearable={false}
          value={defaultSortOption.label}
          id={defaultSortOption}
          instanceId={defaultSortOption.value}
          isSearchable={false}
          filterOption={({ label }, input) => {
            return label.toLowerCase().includes(input.toLowerCase());
          }}
          onChange={(e) => {
            let option = {};
            option = e === null ? "tags" : e;
            handleChange(option);
          }}
        />
      </div>
    </div>
  );
}

export default withSearchParameters(DefaultSortBox);
