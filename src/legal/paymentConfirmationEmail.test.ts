import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { paymentConfirmationEmailHtml } from "./paymentConfirmationEmail";
import { CHECKOUT_START_WORK_TICK, CONSUMER_REFUND_ANSWER } from "./refundCopy";

describe("student payment confirmation email", () => {
  it("includes the cancellation terms, model form and early-start statement", () => {
    const html = paymentConfirmationEmailHtml({
      studentName: "Amina",
      amountDisplay: "USD 200.00",
      startWorkRequested: true,
      startWorkRequestedAt: "2026-12-29T12:00:00.000Z",
    });
    expect(html).toContain(CONSUMER_REFUND_ANSWER);
    expect(html).toContain("Complete and return this form only if you wish to withdraw from the contract.");
    expect(html).toContain("[*] Delete as appropriate.");
    expect(html).toContain(CHECKOUT_START_WORK_TICK);
    expect(html).toContain("Nothing in these terms affects your statutory rights.");
    expect(html).not.toMatch(/[—–]/);
    expect(html).not.toMatch(/verified/i);
  });

  it("records the start-work request in checkout, webhook and the unapplied migration", () => {
    const checkout = readFileSync(join(process.cwd(), "supabase/functions/create-checkout-session/index.ts"), "utf8");
    const webhook = readFileSync(join(process.cwd(), "supabase/functions/stripe-webhook/index.ts"), "utf8");
    const migration = readFileSync(join(process.cwd(), "supabase/migrations/20261229120000_record_checkout_start_work.sql"), "utf8");
    expect(checkout).toContain("start_work_requested");
    expect(checkout).toContain("Confirm the start-work request before paying.");
    expect(webhook).toContain("Your UniDoxia payment confirmation");
    expect(webhook).toContain("Admin alert: payment confirmed");
    expect(webhook).toContain("start_work_requested_at");
    expect(migration).toContain("ADD COLUMN IF NOT EXISTS start_work_requested boolean");
    expect(migration).toContain("start_work_requested_at");
  });
});
