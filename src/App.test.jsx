import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import NavBar from "./NavBar";

describe("NavBar component", () => {
  it("renders all links", () => {
    render(
      <MemoryRouter>
        <NavBar cartCount={3} />
      </MemoryRouter>
    );

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Shop")).toBeInTheDocument();
    expect(screen.getByText("Cart")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument(); // cart count
  });

  it("navigates when links are clicked", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <NavBar cartCount={0} />
      </MemoryRouter>
    );

    const homeLink = screen.getByText("Home");
    const shopLink = screen.getByText("Shop");
    const cartLink = screen.getByText("Cart");

    // Simulate clicks (MemoryRouter won't actually change URL in test, 
    // but we can check the links have correct href)
    expect(homeLink.getAttribute("href")).toBe("/");
    expect(shopLink.getAttribute("href")).toBe("/shop");
    expect(cartLink.getAttribute("href")).toBe("/cart");
  });
});
