import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import type { SingleFilterProps } from "@unep/bundles/search/filters/single.filter";
import { SingleFilterPureComponent } from "@unep/bundles/search/filters/single.filter";

jest.mock("next/router", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

const singleFilterProps: SingleFilterProps = {
  filter: {
    name: "Publications",
    fields: [
      {
        field_name: "type",
        value: ["resource", "report_flagship", "technical_highlight"],
      },
    ],
  },
  filterObject: {
    sort_by: "defaultSort", // provide a valid value for sort_by
    sort_order: "asc", // provide a valid value for sort_order
    // Add other properties as needed
    keywords: "climate",
    langcode: "en",
    page: undefined,
    tags: undefined,
    main_tag: undefined,
    regions: undefined,
    // Add other properties as needed
  },
};

describe("single filter display", () => {
  it("renders the filter component", () => {
    render(<SingleFilterPureComponent {...singleFilterProps} />);
  });

  it("renders the filter when the props are provided", () => {
    render(<SingleFilterPureComponent {...singleFilterProps} />);

    expect(screen.queryByText("Publications")).toBeTruthy();
  });
});
