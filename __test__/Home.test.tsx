import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Hero from "@/components/Hero";

describe("Hero", () => {
  it("should have Lakkam in heading", () => {
    render(<Hero />); //arrange

    const myElem = screen.getByText("Lakkam"); //act

    expect(myElem).toBeInTheDocument(); //assert
  }),
    it("should have destinations in paragraph", () => {
      render(<Hero />);
      const myElem = screen.getByText(/destinations/i); //i means case insensitive
      expect(myElem).toBeInTheDocument();
    });
});
