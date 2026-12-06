import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import AddWeight from "../src/pages/AddWeight.jsx";

vi.mock("../src/contexts/AuthContext.jsx", () => ({
  useAuth: () => ({
    user: {
      id: "123",
    },
  }),
}));

describe("Add Weight Page", () => {
  test("renders weight tracking form", () => {
    render(
      <BrowserRouter>
        <AddWeight />
      </BrowserRouter>
    );

    expect(
      screen.getByRole("heading", {
        name: /add weight entry/i,
      })
    ).toBeTruthy();

    expect(
      screen.getByLabelText(/weight/i)
    ).toBeTruthy();

    expect(
      screen.getByLabelText(/date/i)
    ).toBeTruthy();

    expect(
      screen.getByRole("button", {
        name: /save weight/i,
      })
    ).toBeTruthy();
    
  });
});