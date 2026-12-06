import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import AddNutrition from "../src/pages/AddNutrition.jsx";

vi.mock("../src/contexts/AuthContext.jsx", () => ({
  useAuth: () => ({
    user: {
      id: "123",
    },
  }),
}));

describe("Add Nutrition Page", () => {
  test("renders nutrition form fields", () => {
    render(
      <BrowserRouter>
        <AddNutrition />
      </BrowserRouter>
    );

    expect(
      screen.getByRole("heading", {
        name: /add meal/i,
      })
    ).toBeTruthy();

    expect(
      screen.getByPlaceholderText(/meal name/i)
    ).toBeTruthy();

    expect(
      screen.getByPlaceholderText(/calories/i)
    ).toBeTruthy();

    expect(
      screen.getByPlaceholderText(/protein/i)
    ).toBeTruthy();

    expect(
      screen.getByPlaceholderText(/carbohydrates/i)
    ).toBeTruthy();

    expect(
      screen.getByPlaceholderText(/fats/i)
    ).toBeTruthy();

    expect(
      screen.getByRole("button", {
        name: /save meal/i,
      })
    ).toBeTruthy();
  });
});