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
  filterObject: {},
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
