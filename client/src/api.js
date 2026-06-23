const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export async function createLead(lead) {
  const response = await fetch(`${API_BASE_URL}/api/leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(lead),
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
}

export async function getLeads(service) {
  const query = service ? `?service=${encodeURIComponent(service)}` : "";
  const response = await fetch(`${API_BASE_URL}/api/leads${query}`);

  if (!response.ok) {
    throw new Error("Failed to fetch leads.");
  }

  return response.json();
}
