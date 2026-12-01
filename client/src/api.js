/**
 * All calls to the Express backend live here, so components stay about display.
 * The server address comes from VITE_API_URL, defaulting to the local dev server.
 */
const BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

/** @returns {Promise<{name:string,title:string,greeting:string,suggest:string[]}>} */
export async function getFigure() {
  const res = await fetch(`${BASE}/figure`);
  if (!res.ok) throw new Error("Could not reach Yasuke. Is the server running?");
  return res.json();
}

/**
 * Sends a message with the current conversation state.
 * @param {string} message
 * @param {object} state
 * @returns {Promise<{reply:string,suggest:string[],state:object,matched:boolean}>}
 */
export async function sendMessage(message, state) {
  const res = await fetch(`${BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, state }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || "Your message did not go through.");
  return body;
}
