import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import CurrentPosition from "@unep/components/pagination/current-items";

const positionProps = {
  total_items: 1000,
  current_page: 1,
};

describe("test current page position", () => {
  it("renders the position component if props are provided", () => {
    render(<CurrentPosition {...positionProps} />);

    expect(screen.queryByText("Showing 1 to 20 of 1,000 records")).toBeTruthy();
  });

  it("renders the correct page when we go next page", () => {
    render(
      <CurrentPosition {...{ ...positionProps, ...{ current_page: 2 } }} />
    );

    expect(
      screen.queryByText("Showing 21 to 40 of 1,000 records")
    ).toBeTruthy();
  });
});
