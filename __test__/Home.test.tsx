import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home", () => {
  it("should have Lakkam in heading", () => {
    render(<Home />); //arrange

    const myElem = screen.getByText("Lakkam"); //act

    expect(myElem).toBeInTheDocument(); //assert
  }),
    it("should have destinations in paragraph", () => {
      render(<Home />);
      const myElem = screen.getByText(/destinations/i); //i means case insensitive
      expect(myElem).toBeInTheDocument();
    });
});
