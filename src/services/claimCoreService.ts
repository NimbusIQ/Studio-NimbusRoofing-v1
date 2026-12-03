export interface ForensicAuditResult {
  missing_items: string[];
  code_citations: string[];
  estimated_delta_value: number;
  technical_summary: string;
}

export const performForensicAudit = async (adjusterNotes: string): Promise<ForensicAuditResult> => {
  try {
    const response = await fetch("/api/claimcore/audit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ adjuster_notes: adjusterNotes })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Server responded with status ${response.status}`);
    }

    return await response.json();
  } catch (error: any) {
    console.error("Forensic Audit API Call Failed:", error);
    throw new Error(error.message || "ClaimCore analysis failed to bridge the logic gap.");
  }
};

