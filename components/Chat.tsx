"use client";

import { useEffect, useRef, useState } from "react";
import { askEkram, CHAT_SUGGESTIONS, type ChatMsg } from "@/lib/chat";

/* ── Terminal: a self-contained answer that fetches on mount ──────────────────
   Receives the running conversation (so follow-ups have context) and reports
   its reply back via onReply so the terminal can keep the session going. */
export function ChatAnswer({
  messages,
  onReply,
}: {
  messages: ChatMsg[];
  onReply?: (reply: string) => void;
}) {
  const [reply, setReply] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    askEkram(messages).then((r) => {
      if (alive) {
        setReply(r);
        onReply?.(r);
      }
    });
    return () => {
      alive = false;
    };
    // run once on mount — the messages for this turn are fixed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="out para">
      <span className="chat-tag">assistant</span>{" "}
      {reply === null ? <span className="muted">thinking…</span> : reply}
    </div>
  );
}

/* ── GUI: a full chat box with history + suggestions ──────────────────────── */
export function ChatBox() {
  const [msgs, setMsgs] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs, busy]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next = [...msgs, { role: "user", content: q } as ChatMsg];
    setMsgs(next);
    setInput("");
    setBusy(true);
    const reply = await askEkram(next);
    setMsgs((m) => [...m, { role: "assistant", content: reply }]);
    setBusy(false);
  }

  return (
    <div className="chatbox">
      <div className="chat-log">
        {msgs.length === 0 && (
          <div className="chat-empty">
            <p>👋 Ask me anything about Ekram — her experience, stack, projects, or fit for a role.</p>
            <div className="chat-suggest">
              {CHAT_SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => send(s)} className="chat-chip">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`chat-msg ${m.role}`}>
            <span className="chat-who">{m.role === "user" ? "you" : "ekram·ai"}</span>
            <span className="chat-text">{m.content}</span>
          </div>
        ))}
        {busy && (
          <div className="chat-msg assistant">
            <span className="chat-who">ekram·ai</span>
            <span className="chat-text muted">thinking…</span>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Ekram…"
          aria-label="Ask about Ekram"
        />
        <button type="submit" disabled={busy || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
