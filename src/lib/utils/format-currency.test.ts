import { describe, expect, it } from "vitest";
import { formatCurrency } from "./format-currency";

describe("formatCurrency", () => {
  it("formats cents as USD", () => {
    expect(formatCurrency(1299)).toBe("$12.99");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0.00");
  });

  it("formats negative values", () => {
    expect(formatCurrency(-125)).toBe("-$1.25");
  });

  it("returns null for non-finite values", () => {
    expect(formatCurrency(NaN)).toBeNull();
    expect(formatCurrency(Infinity)).toBeNull();
  });
});
