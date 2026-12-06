import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Goals from "../src/pages/Goals.jsx";

vi.mock("../src/contexts/AuthContext.jsx", () => ({
  useAuth: () => ({
    user: {
      id: "123",
    },
  }),
}));

vi.mock("../src/services/goalService", () => ({
  getGoal: vi.fn(() =>
    Promise.resolve({
      workoutGoal: 3,
      mealGoal: 21,
      calorieGoal: 2000,
    })
  ),
  saveGoal: vi.fn(),
}));

describe("Goals Page", () => {
  test("renders saved goal data", async () => {
    render(<Goals />);

    expect(
      screen.getByRole("heading", {
        name: /fitness goals/i,
      })
    ).toBeTruthy();

    expect(
      await screen.findByDisplayValue("3")
    ).toBeTruthy();

    expect(
      await screen.findByDisplayValue("21")
    ).toBeTruthy();

    expect(
      await screen.findByDisplayValue("2000")
    ).toBeTruthy();

    expect(
      screen.getByRole("button", {
        name: /save goals/i,
      })
    ).toBeTruthy();
  });
});
