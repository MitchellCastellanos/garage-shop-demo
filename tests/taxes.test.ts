import { describe, expect, it } from "vitest";
import Decimal from "decimal.js";
import { calculateTaxBreakdown, DEFAULT_COMBINED_TAX_RATE, roundTaxRate } from "@/lib/taxes";

describe("calculateTaxBreakdown (Quebec GST 5% + QST 9.975%)", () => {
  it("splits a $100.00 subtotal into 5.00 + 9.98 (QST rounds half up)", () => {
    const t = calculateTaxBreakdown(100);
    expect(t.tpsAmount.toString()).toBe("5");
    expect(t.tvqAmount.toString()).toBe("9.98");
    expect(t.taxAmount.toString()).toBe("14.98");
  });

  it("returns zero tax for a zero subtotal", () => {
    expect(calculateTaxBreakdown(0).taxAmount.isZero()).toBe(true);
  });

  it("accepts strings and Decimal inputs", () => {
    expect(calculateTaxBreakdown("250.40").taxAmount.toString()).toBe(
      calculateTaxBreakdown(new Decimal("250.40")).taxAmount.toString(),
    );
  });

  it("scales both taxes when the combined rate differs from the default", () => {
    const zero = calculateTaxBreakdown(100, 0);
    expect(zero.taxAmount.isZero()).toBe(true);
    const half = calculateTaxBreakdown(100, DEFAULT_COMBINED_TAX_RATE / 2);
    expect(half.taxAmount.toNumber()).toBeCloseTo(7.49, 2);
  });

  it("never loses cents: total = TPS + TVQ for many subtotals", () => {
    for (const cents of [1, 99, 1234, 99999, 123456]) {
      const t = calculateTaxBreakdown(cents / 100);
      expect(t.taxAmount.equals(t.tpsAmount.plus(t.tvqAmount))).toBe(true);
    }
  });
});

describe("roundTaxRate", () => {
  it("keeps five decimals", () => {
    expect(roundTaxRate(0.149750000001)).toBe("0.14975");
  });
});
