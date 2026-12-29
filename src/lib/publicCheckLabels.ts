/** Public labels for source-check status. Never show "verified" or "unverified". */
export function publicScholarshipStatusLabel(status?: string | null): string {
  if (!status) return "";
  if (status === "Verified") return "Checked";
  return status;
}

export function comparisonDataStatusLabel(status?: string | null): string {
  const labels: Record<string, string> = {
    verified: "Checked",
    needs_review: "Needs review",
    outdated: "Outdated",
    unverified: "Not checked",
  };
  return labels[status ?? ""] ?? "Not checked";
}
