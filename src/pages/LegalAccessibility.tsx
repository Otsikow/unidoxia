import { SEO } from "@/components/SEO";

const LegalAccessibility = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <SEO
        title="Accessibility Statement | UniDoxia"
        description="How to use UniDoxia and how to tell us if you find an accessibility barrier on unidoxia.com."
        canonicalPath="/accessibility"
      />
      <header className="border-b bg-background/60 backdrop-blur">
        <div className="container mx-auto max-w-3xl px-4 py-6">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-primary">Legal</p>
            <h1 className="text-2xl font-semibold md:text-3xl">Accessibility statement</h1>
            <p className="text-sm text-muted-foreground">Last updated 29 December 2026.</p>
          </div>
        </div>
      </header>
      <main className="container mx-auto max-w-3xl space-y-6 px-4 py-10 text-muted-foreground">
        <p>
          UniDoxia wants as many people as possible to be able to use unidoxia.com. We aim to keep
          pages readable, keyboard usable, and compatible with common assistive technologies.
        </p>
        <h2 className="text-xl font-semibold text-foreground">What you can do</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Use your browser zoom to make text larger.</li>
          <li>Move through pages with a keyboard, using Tab, Shift+Tab and Enter.</li>
          <li>Use your device or browser accessibility settings, including a screen reader.</li>
        </ul>
        <h2 className="text-xl font-semibold text-foreground">If you find a barrier</h2>
        <p>
          If a page is difficult to use, email{" "}
          <a className="text-primary underline underline-offset-2" href="mailto:info@unidoxia.com">
            info@unidoxia.com
          </a>{" "}
          and tell us the page address and what happened. We will try to help and to fix the problem.
        </p>
        <p>
          UniDoxia is a trading name of Global Talent Gateway Ltd, company number 16172129.
        </p>
      </main>
    </div>
  );
};

export default LegalAccessibility;
