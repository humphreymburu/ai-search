import type { FilterObject } from "@unep/bundles/events/builder/v2";
import { getActiveFilter } from "..";

// default filter object with speeches
const fltrobject: FilterObject = {
  sort_by: "published_date",
  sort_order: "desc",
  type: "event_item",
  event_type: "170",
};

describe("active filter detection", () => {
  it("returns the currently active filter as conference", () => {
    const activeFilter = getActiveFilter(fltrobject);

    expect(activeFilter.length).toBe(1);
    expect(activeFilter[0].name).toBe("Conference");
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
