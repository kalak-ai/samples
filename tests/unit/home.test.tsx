import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { App } from "../../src/App";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe("the home page", () => {
  it("greets the person and gives the total", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { level: 1, name: "Welcome back" })).toBeInTheDocument();
    expect(screen.getByText("12").closest("p")).toHaveTextContent("Total: 12 items");
  });

  it("shows four product cards, each with a More button and a link to its page", () => {
    renderAt("/");
    const cards = screen.getAllByRole("article");
    expect(cards.map((card) => within(card).getByRole("heading").textContent)).toEqual([
      "Ceramic Mug",
      "Linen Apron",
      "Oak Cutting Board",
      "Copper Kettle",
    ]);
    expect(within(cards[0]).getByRole("link", { name: "View details" })).toHaveAttribute("href", "/products/ceramic-mug");
  });

  it("opens a card's detail on the same page with More", () => {
    renderAt("/");
    const card = screen.getAllByRole("article")[1];
    expect(within(card).queryByText("Handmade in small batches.")).toBeNull();
    fireEvent.click(within(card).getByRole("button", { name: "More" }));
    expect(within(card).getByText("Handmade in small batches.")).toBeInTheDocument();
  });

  it("keeps a sign-in token in page storage after the form is sent", () => {
    renderAt("/");
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(localStorage.getItem("authToken")).toMatch(/^token-/);
    expect(screen.getByText("Signed in as Ada")).toBeInTheDocument();
  });
});

describe("the other pages", () => {
  it("has an About page linked from the main navigation", () => {
    renderAt("/");
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
  });

  it("shows a product's own page", () => {
    renderAt("/products/copper-kettle");
    expect(screen.getByRole("heading", { level: 1, name: "Copper Kettle" })).toBeInTheDocument();
    expect(screen.getByText("Handmade in small batches.")).toBeInTheDocument();
  });
});
