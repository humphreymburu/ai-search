import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Footer from "..";

jest.mock('next/router', () => ({
    useRouter: () => ({ push: jest.fn() }),
}));

describe("footer rendering", () => {
    it("renders the footer", () => {
        render(<Footer />);
        
        expect(screen.queryByText('Governance & Leadership')).toBeInTheDocument();
    });
});