import { business } from "@/config/business";
import {
  CHECKOUT_START_WORK_TICK,
  CONSUMER_REFUND_ANSWER,
  START_WORK_WORDING_VERSION,
  STATUTORY_RIGHTS_LINE,
} from "@/legal/refundCopy";

export function paymentConfirmationEmailHtml(options: {
  studentName: string;
  amountDisplay: string;
  startWorkRequested: boolean;
  startWorkRequestedAt?: string | null;
}): string {
  const earlyStart = options.startWorkRequested
    ? `<p><strong>Early start request:</strong> ${CHECKOUT_START_WORK_TICK}</p>
       <p>We recorded this request${options.startWorkRequestedAt ? ` at ${options.startWorkRequestedAt}` : ""}. Wording version: ${START_WORK_WORDING_VERSION}.</p>`
    : "";

  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h1>Payment confirmation</h1>
      <p>Hello ${options.studentName},</p>
      <p>Thank you. We have received your payment of ${options.amountDisplay} for UniDoxia Agent-Supported guidance.</p>
      <h2>Cancellation and refunds</h2>
      <p>${CONSUMER_REFUND_ANSWER}</p>
      <p>${STATUTORY_RIGHTS_LINE}</p>
      ${earlyStart}
      <h2>Model cancellation form</h2>
      <p>Complete and return this form only if you wish to withdraw from the contract.</p>
      <p>To ${business.legalName}, trading as ${business.name}, ${business.registeredOffice}. Email: ${business.email}.</p>
      <p>I/We [*] hereby give notice that I/We [*] cancel my/our [*] contract of sale of the following goods [*]/for the supply of the following service [*],</p>
      <p>Ordered on [*]/received on [*],</p>
      <p>Name of consumer(s),</p>
      <p>Address of consumer(s),</p>
      <p>Signature of consumer(s) (only if this form is notified on paper),</p>
      <p>Date</p>
      <p>[*] Delete as appropriate.</p>
      <p>You can also cancel by emailing ${business.email}.</p>
    </div>
  `;
}
