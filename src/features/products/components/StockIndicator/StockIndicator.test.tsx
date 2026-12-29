// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import StockIndicator from "./StockIndicator";

afterEach(cleanup);

it("shows remaining stock rather than total stock", () => {
  render(
    <StockIndicator
      stockData={{ inStock: true, lowStock: false, stock: 10 }}
      available={4}
    />,
  );

  expect(screen.getByText("4 in stock")).toBeTruthy();
});

it("shows when no additional units are available", () => {
  render(
    <StockIndicator
      stockData={{ inStock: true, lowStock: false, stock: 2 }}
      available={0}
    />,
  );

  expect(screen.getByText("No additional units available")).toBeTruthy();
});
