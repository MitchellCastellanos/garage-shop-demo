import { describe, expect, it } from "vitest";
import { invoiceSchema, clientSchema, appointmentSchema } from "@/lib/validations";

const line = { description: "Oil change", quantity: 1, unitPrice: 59.99, itemType: "LABOUR" as const };

describe("invoiceSchema", () => {
  const valid = { clientId: "c1", vehicles: [{ vehicleId: "v1", lineItems: [line] }], taxRate: 0.14975 };

  it("accepts a valid invoice and applies defaults", () => {
    const r = invoiceSchema.parse(valid);
    expect(r.language).toBe("ES");
    expect(r.revenueType).toBe("OFFICIAL");
  });

  it("rejects negative prices, zero quantities and empty vehicle lists", () => {
    expect(invoiceSchema.safeParse({ ...valid, vehicles: [] }).success).toBe(false);
    expect(
      invoiceSchema.safeParse({ ...valid, vehicles: [{ vehicleId: "v1", lineItems: [{ ...line, unitPrice: -1 }] }] }).success,
    ).toBe(false);
    expect(
      invoiceSchema.safeParse({ ...valid, vehicles: [{ vehicleId: "v1", lineItems: [{ ...line, quantity: 0 }] }] }).success,
    ).toBe(false);
  });

  it("rejects a tax rate above 100%", () => {
    expect(invoiceSchema.safeParse({ ...valid, taxRate: 1.5 }).success).toBe(false);
  });
});

describe("clientSchema", () => {
  it("requires a name and phone, and a valid email when present", () => {
    const base = { firstName: "Marie", phone: "514-555-0102", language: "FR" as const };
    expect(clientSchema.safeParse(base).success).toBe(true);
    expect(clientSchema.safeParse({ ...base, email: "not-an-email" }).success).toBe(false);
    expect(clientSchema.safeParse({ ...base, firstName: "" }).success).toBe(false);
    expect(clientSchema.safeParse({ ...base, phone: "123" }).success).toBe(false);
  });
});

describe("appointmentSchema", () => {
  it("validates HH:mm time and defaults the duration to 60 minutes", () => {
    const base = { clientId: "c1", title: "Brakes", date: "2026-12-10", time: "09:30" };
    expect(appointmentSchema.parse(base).durationMinutes).toBe(60);
    expect(appointmentSchema.safeParse({ ...base, time: "9:30" }).success).toBe(false);
    expect(appointmentSchema.safeParse({ ...base, durationMinutes: 5 }).success).toBe(false);
  });
});
