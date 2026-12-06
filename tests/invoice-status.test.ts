import { describe, expect, it } from "vitest";
import { isInvoicePending } from "@/lib/invoice-status";

describe("isInvoicePending", () => {
  it("treats DRAFT and SENT as pending, everything else as not", () => {
    expect(isInvoicePending("DRAFT")).toBe(true);
    expect(isInvoicePending("SENT")).toBe(true);
    expect(isInvoicePending("PAID")).toBe(false);
    expect(isInvoicePending("")).toBe(false);
  });
});
