import { describe, expect, it } from "vitest";
import { FALLBACK_SCHOLARSHIPS, SCHOLARSHIP_COUNTRIES } from "./scholarships";

describe("fallback scholarship catalogue", () => {
  it("does not include the unconfirmed African Women in STEM Fellowship", () => {
    expect(FALLBACK_SCHOLARSHIPS.some((item) => item.id === "african-women-stem-2025")).toBe(false);
    expect(FALLBACK_SCHOLARSHIPS.some((item) => item.title === "African Women in STEM Fellowship")).toBe(false);
    expect(FALLBACK_SCHOLARSHIPS.some((item) => item.officialLink === "https://au.int/en/scholarships")).toBe(false);
    expect(SCHOLARSHIP_COUNTRIES).not.toContain("Multiple African Countries");
  });
});
