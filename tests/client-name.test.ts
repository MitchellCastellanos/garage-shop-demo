import { describe, expect, it } from "vitest";
import { formatAppointmentLabel, formatClientName, sortClientsByName } from "@/lib/client-name";

describe("client names", () => {
  it("joins first and last name and trims blanks", () => {
    expect(formatClientName({ firstName: " Marie ", lastName: " Gagnon " })).toBe("Marie Gagnon");
    expect(formatClientName({ firstName: "Acme Inc.", lastName: "" })).toBe("Acme Inc.");
    expect(formatClientName({ firstName: "Acme Inc.", lastName: null })).toBe("Acme Inc.");
  });

  it("sorts ignoring case and accents", () => {
    const sorted = sortClientsByName([
      { firstName: "zoé" },
      { firstName: "Émile", lastName: "A" },
      { firstName: "adam" },
    ]);
    expect(sorted.map((c) => c.firstName)).toEqual(["adam", "Émile", "zoé"]);
  });

  it("labels appointments, tolerating a missing client or vehicle", () => {
    expect(formatAppointmentLabel({ firstName: "Marie" }, { make: "Honda", model: "Civic" })).toBe("Marie - Honda Civic");
    expect(formatAppointmentLabel({ firstName: "Marie" })).toBe("Marie");
    expect(formatAppointmentLabel(null)).toBe("Sin cliente");
  });
});
