import { render } from "@testing-library/react";
import withSearchParameters from "../withSearchParameters";

const fakeRouter = {
  route: "/",
  pathname: "",
  query: "",
  asPath: "",
  push: jest.fn(),
  events: {
    on: jest.fn(),
    off: jest.fn(),
  },
  beforePopState: jest.fn(() => null),
  prefetch: jest.fn(() => null),
};

// https://stackoverflow.com/questions/69125633/mocking-nextjs-router-events-with-jest
jest.mock("next/router", () => ({
  useRouter() {
    return fakeRouter;
  },
}));

describe("withSearchParameters tests", () => {
  const mockComponent = jest.fn();
  const MockWithSearchParametersComponent = withSearchParameters(mockComponent);

  it("renders the component correctly", () => {
    render(<MockWithSearchParametersComponent />);
  });

  it("passes the router to the underlying component", () => {
    render(<MockWithSearchParametersComponent />);

    expect(mockComponent).toHaveBeenCalled();

    // https://robertmarshall.dev/blog/react-component-props-passed-to-child-jest-unit-test/
    expect(mockComponent).toHaveBeenCalledWith(
      expect.objectContaining({
        filterObject: {
          sort_by: "publication_date",
          sort_order: "desc",
        },
        router: fakeRouter,
      }),
      {}
    );
  });
});
