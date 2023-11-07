import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import type { SingleFilterProps } from "@unep/bundles/search/filters/single.filter";
import { SingleFilterPureComponent } from "@unep/bundles/search/filters/single.filter";

jest.mock("next/router", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

const singleFilterProps: SingleFilterProps = {
  filter: {
    name: "Conference",
    fields: [
      {
        field_name: "event_type",
        value: ["170"],
      },
    ],
  },
  filterObject: {
    sort_by: "publication_date",
    sort_order: "desc",
  },
};

describe("single filter display", () => {
  it("renders the filter component", () => {
    render(<SingleFilterPureComponent {...singleFilterProps} />);
  });

  it("renders the filter when the props are provided", () => {
    render(<SingleFilterPureComponent {...singleFilterProps} />);

    expect(screen.queryByText("Conference")).toBeTruthy();
  });
});
