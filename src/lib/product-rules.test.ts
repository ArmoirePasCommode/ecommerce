import { describe, expect, it } from "vitest";
import { formatPrice, isInStock } from "@/lib/product-rules";

describe("product rules", () => {
  it("formats price in USD", () => {
    expect(formatPrice(19.99)).toBe("$19.99");
    expect(formatPrice(0)).toBe("$0.00");
  });

  it("detects stock availability", () => {
    expect(isInStock(5)).toBe(true);
    expect(isInStock(0)).toBe(false);
    expect(isInStock(-1)).toBe(false);
  });
});
