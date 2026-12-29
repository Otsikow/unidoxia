import { describe, expect, it } from "vitest";
import { restrictedToAfricanApplicants } from "./useScholarshipSearch";

describe("African students scholarship tag", () => {
  it("shows the tag only when the award is restricted to African applicants", () => {
    expect(restrictedToAfricanApplicants(["African countries"])).toBe(true);
    expect(restrictedToAfricanApplicants(["African"])).toBe(true);
    expect(restrictedToAfricanApplicants(["Nigeria"])).toBe(false);
    expect(restrictedToAfricanApplicants(["Chevening-eligible countries/territories"])).toBe(false);
    expect(restrictedToAfricanApplicants([], "Open to international students")).toBe(false);
    expect(restrictedToAfricanApplicants([], "Restricted to African applicants")).toBe(true);
  });
});
