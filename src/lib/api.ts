import { API_BASE_URL } from "@/lib/config";

export async function generateGovernmentDocs(payload: {
  companyName: string;
  amount: number;
  requestId: string;
}) {
  try {
    const res = await fetch(`${API_BASE_URL}/docs/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Failed to generate docs: ${res.status}`);
    return (await res.json()) as { certificateUrl?: string; documentUrl?: string };
  } catch (err) {
    console.warn("Docs generation API not available:", err);
    return {};
  }
}


