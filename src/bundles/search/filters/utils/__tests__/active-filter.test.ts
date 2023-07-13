import type { FilterObject } from "@unep/bundles/search/builder/v2";
import { getActiveFilter } from "..";

// default filter object with speeches
const fltrobject: FilterObject = {
  sort_by: "published_date",
  sort_order: "desc",
  type: "article",
  story_type: "408",
};

describe("active filter detection", () => {
  it("returns the currently active filter as speeches", () => {
    const activeFilter = getActiveFilter(fltrobject);

    expect(activeFilter.length).toBe(1);
    expect(activeFilter[0].name).toBe("Speeches");
  });

  it("returns the currently active filter as all when filter object has only basic fields", () => {
    const activeFilter = getActiveFilter({
      sort_by: "published_date",
      sort_order: "desc",
      langcode: "en",
    });

    expect(activeFilter.length).toBe(1);
    expect(activeFilter[0].name).toBe("All");
  });
});
