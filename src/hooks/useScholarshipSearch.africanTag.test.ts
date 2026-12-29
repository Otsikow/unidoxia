import { describe, expect, it } from "vitest";
import type { Scholarship } from "@/types/scholarship";
import { applyRestrictedAfricanStudentsTag, restrictedToAfricanApplicants } from "./useScholarshipSearch";

const edgeResult = (overrides: Partial<Scholarship> = {}): Scholarship => ({
  id: "edge-1",
  title: "Global award",
  country: "United Kingdom",
  institution: "Example University",
  level: "Masters",
  awardAmount: "£1,000",
  fundingType: "Partial",
  eligibility: { nationality: ["Chevening-eligible countries/territories"] },
  eligibilitySummary: "Open to international students from eligible countries.",
  deadline: "2026-10-06",
  description: "",
  applicationSteps: [],
  documentsRequired: [],
  officialLink: "https://example.test",
  tags: ["Masters", "African students"],
  ...overrides,
});

describe("African students scholarship tag", () => {
  it("shows the tag only when the award is restricted to African applicants", () => {
    expect(restrictedToAfricanApplicants(["African countries"])).toBe(true);
    expect(restrictedToAfricanApplicants(["African"])).toBe(true);
    expect(restrictedToAfricanApplicants(["Nigeria"])).toBe(false);
    expect(restrictedToAfricanApplicants(["Chevening-eligible countries/territories"])).toBe(false);
    expect(restrictedToAfricanApplicants([], "Open to international students")).toBe(false);
    expect(restrictedToAfricanApplicants([], "Restricted to African applicants")).toBe(true);
  });

  it("removes a generic African students tag from unrestricted edge-function results", () => {
    const unrestricted = applyRestrictedAfricanStudentsTag(edgeResult());
    expect(unrestricted.tags).toEqual(["Masters"]);

    const restricted = applyRestrictedAfricanStudentsTag(edgeResult({
      title: "Bath Spa Africa Regional Scholarship",
      eligibility: { nationality: ["African countries"] },
      eligibilitySummary: "Eligible applicants are African students.",
      tags: ["Masters", "African students"],
    }));
    expect(restricted.tags).toContain("African students");
  });
});
