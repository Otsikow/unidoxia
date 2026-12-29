const CONSUMER_REFUND_ANSWER =
  "If you are a consumer, you can cancel within 14 days of paying. If we have not started work, we refund you in full. If you asked us to start straight away, we refund what you paid minus a fair amount for the work already done, and you lose the right to cancel once the service has been fully carried out. This does not affect your legal rights.";

const CHECKOUT_START_WORK_TICK =
  "I ask UniDoxia to start work on my application now. I understand that if I cancel within 14 days I will pay for work already done, and that I lose my right to cancel once the service has been fully carried out.";

const STATUTORY_RIGHTS_LINE = "Nothing in these terms affects your statutory rights.";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatUkTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return `${iso} UK time`;
  const formatted = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
  return `${formatted} UK time`;
}

export function paymentConfirmationEmailHtml(options: {
  studentName: string;
  amountDisplay: string;
  startWorkRequested: boolean;
  startWorkRequestedAt?: string | null;
  wordingVersion?: string | null;
}): string {
  const recordedAt = options.startWorkRequestedAt
    ? ` at ${formatUkTime(options.startWorkRequestedAt)}`
    : "";
  const earlyStart = options.startWorkRequested
    ? `<p><strong>Early start request:</strong> ${CHECKOUT_START_WORK_TICK}</p>
       <p>We recorded this request${recordedAt}. Wording version: ${options.wordingVersion || "2026-12-29-u1"}.</p>`
    : "";

  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h1>Payment confirmation</h1>
      <p>Hello ${escapeHtml(options.studentName)},</p>
      <p>Thank you. We have received your payment of ${options.amountDisplay} for UniDoxia Agent-Supported guidance.</p>
      <h2>Cancellation and refunds</h2>
      <p>${CONSUMER_REFUND_ANSWER}</p>
      <p>${STATUTORY_RIGHTS_LINE}</p>
      ${earlyStart}
      <h2>Model cancellation form</h2>
      <p>Complete and return this form only if you wish to withdraw from the contract.</p>
      <p>To Global Talent Gateway Ltd, trading as UniDoxia, 54 Blakey Close, Redcar, England, TS10 4PB. Email: info@unidoxia.com.</p>
      <p>I/We [*] hereby give notice that I/We [*] cancel my/our [*] contract of sale of the following goods [*]/for the supply of the following service [*],</p>
      <p>Ordered on [*]/received on [*],</p>
      <p>Name of consumer(s),</p>
      <p>Address of consumer(s),</p>
      <p>Signature of consumer(s) (only if this form is notified on paper),</p>
      <p>Date</p>
      <p>[*] Delete as appropriate.</p>
      <p>You can also cancel by emailing info@unidoxia.com.</p>
    </div>
  `;
}
