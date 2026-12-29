import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import en from "@/i18n/locales/en";
import { CONSUMER_REFUND_ANSWER, CHECKOUT_START_WORK_TICK, FAQ_FEE_ANSWER, FAQ_HELP_ANSWER } from "@/legal/refundCopy";
import { PRICING_FAQ, PAYMENT_TERMS, getPlanDisplayName } from "@/types/billing";
import { comparisonDataStatusLabel, publicScholarshipStatusLabel } from "@/lib/publicCheckLabels";
import { VISA_INFORMATION_LONG_DISCLAIMER, VISA_INFORMATION_SHORT_DISCLAIMER } from "@/lib/visaInformationLinks";

const read = (file: string) => readFileSync(join(process.cwd(), file), "utf8");

describe("Kojo 29 December 2026 legal copy", () => {
  it("uses the consumer refund answer and removes flat non-refundable claims", () => {
    expect(PRICING_FAQ.find((item) => item.question === "Are payments refundable?")?.answer).toBe(CONSUMER_REFUND_ANSWER);
    expect(PAYMENT_TERMS.items).toContain(CONSUMER_REFUND_ANSWER);
    for (const file of [
      "src/pages/HelpCenter.tsx",
      "src/pages/student/Checkout.tsx",
      "src/pages/LegalTerms.tsx",
      "src/pages/Pricing.tsx",
      "src/types/billing.ts",
    ]) {
      expect(read(file), file).not.toMatch(/non-refundable/i);
    }
    expect(read("src/pages/HelpCenter.tsx")).toContain("CONSUMER_REFUND_ANSWER");
    expect(read("src/pages/student/Checkout.tsx")).toContain("CHECKOUT_START_WORK_TICK");
    expect(CHECKOUT_START_WORK_TICK).toBe(
      "I ask UniDoxia to start work on my application now. I understand that if I cancel within 14 days I will pay for work already done, and that I lose my right to cancel once the service has been fully carried out.",
    );
  });

  it("replaces the FAQ verified-agents claim with Kojo's wording", () => {
    const answers = en.pages.faq.sections.flatMap((section) => section.items.map((item) => item.answer));
    expect(answers).toContain(FAQ_HELP_ANSWER);
    expect(answers).toContain(FAQ_FEE_ANSWER);
    expect(JSON.stringify(en.pages.faq)).not.toMatch(/verified agents/i);
    expect(read("src/i18n/locales/en.ts")).not.toMatch(/verified agents/i);
  });

  it("uses the visa disclaimer line and one-month privacy response", () => {
    expect(VISA_INFORMATION_SHORT_DISCLAIMER).toContain("UniDoxia does not give visa or immigration advice.");
    expect(VISA_INFORMATION_LONG_DISCLAIMER).toContain("UniDoxia does not give visa or immigration advice.");
    expect(read("src/pages/About.tsx")).toContain("UniDoxia does not give visa or immigration advice.");
    expect(read("src/pages/LegalPrivacy.tsx")).toContain("We respond to requests within one month.");
    expect(read("src/pages/LegalPrivacy.tsx")).not.toMatch(/verified requests/);
  });

  it("publishes England and Wales terms, the trading name and a cancellation form", () => {
    const terms = read("src/pages/LegalTerms.tsx");
    expect(terms).toContain("29 December 2026");
    expect(terms).toContain("UniDoxia is a trading name of Global Talent Gateway Ltd, company number 16172129.");
    expect(terms).toContain("These terms are governed by the laws of England and Wales.");
    expect(terms).toContain("Model cancellation form");
    expect(terms).toContain("CONSUMER_REFUND_ANSWER");
    expect(terms).toContain("Nothing in these terms affects your statutory rights.");
  });

  it("keeps public check labels free of verified wording", () => {
    expect(publicScholarshipStatusLabel("Verified")).toBe("Checked");
    expect(comparisonDataStatusLabel("verified")).toBe("Checked");
    expect(comparisonDataStatusLabel("unverified")).toBe("Not checked");
    expect(comparisonDataStatusLabel("needs_review")).toBe("Needs review");
    expect(comparisonDataStatusLabel("outdated")).toBe("Outdated");
    expect(comparisonDataStatusLabel(undefined)).toBe("Not checked");
    expect(read("src/pages/ScholarshipDetail.tsx")).toContain("Checked</Badge>");
    expect(read("src/pages/ScholarshipDetail.tsx")).not.toMatch(/> Verified</);
    expect(read("src/pages/ScholarshipShareLanding.tsx")).toContain("Scholarship redirect");
    expect(read("src/pages/ScholarshipShareLanding.tsx")).not.toMatch(/Verified scholarship redirect/);
    expect(read("src/pages/Scholarships.tsx")).toContain("Checked funding opportunities");
    expect(read("src/components/course-discovery/ProgramComparison.tsx")).toContain("comparisonDataStatusLabel");
    expect(read("public/feed.xml")).not.toMatch(/verified/i);
    expect(getPlanDisplayName("agent_supported")).toBe("Agent-Supported: Full Guidance (One-Time Payment)");
    expect(getPlanDisplayName("free")).not.toMatch(/[—–]/);
    expect(getPlanDisplayName("self_service")).not.toMatch(/[—–]/);
    expect(getPlanDisplayName("agent_supported")).not.toMatch(/[—–]/);
  });

  it("uses worldwide wording and keeps award-specific Africa eligibility", () => {
    const feed = read("public/feed.xml");
    const pack = read("src/content/scholarships/2026-07-uk-african-students-autumn.ts");
    expect(feed).toContain("4 UK Scholarships for International Students Before Autumn 2026");
    expect(feed).toContain("open to international students");
    expect(feed).toContain("https://unidoxia.com/blog/4-uk-scholarships-african-students-before-autumn-2026");
    expect(feed).not.toMatch(/for African Students|open to African students/);
    expect(pack).toContain("For international students, checked 16 July 2026");
    expect(pack).toContain("If you are an international student planning to study in the United Kingdom");
    expect(pack).toContain("Four UK scholarships international students should review before autumn 2026");
    expect(pack).toContain("tuition awards that international students should review before autumn 2026");
    expect(pack).toContain('slug: "4-uk-scholarships-african-students-autumn-2026"');
    expect(pack).toContain("Bath Spa University Africa Regional Scholarship");
    expect(pack).toContain("Eligible applicants are African students");
    expect(pack).toContain("Nigerian citizen or passport holder");
    expect(pack).toContain("Eligible applicants can be of any nationality but must be living in (domiciled in) one of the selected countries listed on the official Birmingham page. That list includes countries in Africa, Asia, Latin America and the Caribbean. Check the official page for the current list.");
    expect(pack).not.toMatch(/selected African countries|Cameroon, Egypt, Ghana/);
    expect(read("src/data/scholarshipsEditorial.ts")).toContain("Eligible applicants can be of any nationality but must be living in (domiciled in) one of the selected countries listed on the official Birmingham page.");
    expect(read("src/data/scholarshipsEditorial.ts")).toContain("Any nationality; domicile in a selected country listed on the official Birmingham page");
    expect(read("src/data/scholarshipsEditorial.ts")).not.toContain("selected African countries");
    expect(read("src/data/scholarshipsEditorial.ts")).not.toContain("listed African countries");
    expect(read("public/llms.txt")).toContain("4 UK Scholarships for International Students Before Autumn 2026");
    expect(read("public/llms.txt")).toContain("https://unidoxia.com/blog/4-uk-scholarships-african-students-before-autumn-2026");
    expect(read("src/lib/editorialReview.mjs")).toContain("UK Scholarships for International Students: 2026 Archive");
    expect(pack).not.toMatch(/[—–]/);
    expect(read("index.html")).toContain("Study Abroad | UniDoxia");
    expect(read("index.html")).not.toContain("Study Abroad from Africa");
    expect(read("src/lib/homepage.mjs")).toContain('homeTitle = "Study Abroad | UniDoxia"');
    expect(read("src/pages/StudyUK.tsx")).toContain("Planning your move");
    expect(read("src/pages/StudyUK.tsx")).not.toContain("Planning from Africa");
    expect(read("scripts/prerender-static-pages.mjs")).toContain("Planning your move");
    expect(read("scripts/prerender-static-pages.mjs")).not.toContain("Planning from Africa");
  });

  it("uses worldwide homepage and partnership wording", () => {
    expect(read("src/lib/homepage.mjs")).toContain('homeEyebrow = "For students worldwide"');
    expect(read("src/pages/Index.tsx")).toContain("for international students worldwide.");
    expect(read("scripts/first-paint.mjs")).toContain("for international students worldwide.");
    expect(read("src/lib/homeEditorial.mjs")).toContain("Recruit international students.");
    expect(read("src/components/landing/HomePartnerships.tsx")).toContain("recruiting international students");
    expect(read("scripts/first-paint.mjs")).toContain("recruiting international students");
    expect(read("src/lib/homepage.mjs")).not.toContain("For students from Africa");
    expect(read("src/pages/Index.tsx")).not.toContain("students from Africa");
    expect(read("src/data/scholarshipsEditorial.ts")).not.toContain("africa-eligible");
    expect(read("public/share/chevening-scholarships-2027-28-application-checks.html")).not.toContain("African graduate");
    expect(read("public/share/uk-student-visa-brake-2026-cameroon-sudan.html")).not.toContain("African students");
  });
});
