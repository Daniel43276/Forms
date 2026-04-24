const API_URL = "http://localhost:4000";

export async function getSignups() {
  const res = await fetch(`${API_URL}/signups`);
  return res.json();
}

export async function createSignup(data) {
  const res = await fetch(`${API_URL}/signups`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to save");

  return res.json();
}
