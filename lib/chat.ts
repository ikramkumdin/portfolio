export type ChatMsg = { role: "user" | "assistant"; content: string };

// Send the conversation to the server route and get Ekram-assistant's reply.
export async function askEkram(messages: ChatMsg[]): Promise<string> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages }),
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
