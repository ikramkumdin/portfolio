export type ChatMsg = { role: "user" | "assistant"; content: string };

// A per-tab session id so the assistant can follow a continuous conversation.
let sessionId = "";
export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  if (!sessionId) {
    try {
      sessionId = crypto.randomUUID();
    } catch {
      sessionId = "s-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    }
  }
  return sessionId;
}

// Send the running conversation to the server route and get the reply.
export async function askEkram(messages: ChatMsg[]): Promise<string> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages, sessionId: getSessionId() }),
    });
    const data = await res.json();
    return data?.reply || "Sorry, no answer came back.";
  } catch {
    return "Couldn't reach the assistant. Check your connection and try again.";
  }
}

export const CHAT_SUGGESTIONS = [
  "What's Ekram's cloud experience?",
  "Is she a good fit for an SRE role?",
  "What did she build at 10 Academy?",
  "What certifications does she hold?",
];
