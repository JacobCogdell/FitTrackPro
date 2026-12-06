import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Goals from "../src/pages/Goals.jsx";
import Nutrition from "../src/pages/Nutrition.jsx";
import Weights from "../src/pages/Weights.jsx";
import Workouts from "../src/pages/Workouts.jsx";

vi.mock("../src/contexts/AuthContext.jsx", () => ({
  useAuth: () => ({
    user: {
      id: "123",
    },
  }),
}));

vi.mock("../src/services/goalService", () => ({
  getGoal: vi.fn(() =>
    Promise.reject(new Error("Failed to load goals"))
  ),
  saveGoal: vi.fn(),
}));

vi.mock("../src/services/nutritionService", () => ({
  getNutrition: vi.fn(() =>
    Promise.reject(new Error("Failed to load nutrition"))
  ),
}));

vi.mock("../src/services/weightService", () => ({
  getWeights: vi.fn(() =>
    Promise.reject(new Error("Failed to load weights"))
  ),
}));

vi.mock("../src/services/workoutService", () => ({
  getWorkouts: vi.fn(() =>
    Promise.reject(new Error("Failed to load workouts"))
  ),
}));

describe("Error Handling", () => {
  test("goals page renders when goal service fails", () => {
    render(<Goals />);

    expect(
      screen.getByRole("heading", {
        name: /fitness goals/i,
      })
    ).toBeTruthy();

    expect(
      screen.getByRole("button", {
        name: /save goals/i,
      })
    ).toBeTruthy();
  });
  test("nutrition page renders when nutrition service fails", () => {
  render(<Nutrition />);

  expect(
    screen.getByRole("heading", {
      name: /nutrition history/i,
    })
  ).toBeTruthy();
  });
  test("weights page renders when weight service fails", () => {
  render(<Weights />);

  expect(
    screen.getByRole("heading", {
      name: /weight history/i,
    })
  ).toBeTruthy();

  expect(
    screen.getByText(/no weight entries recorded/i)
  ).toBeTruthy();
  });
  test("workouts page renders when workout service fails", () => {
  render(<Workouts />);

  expect(
    screen.getByRole("heading", {
      name: /workout history/i,
    })
  ).toBeTruthy();
  });
});
