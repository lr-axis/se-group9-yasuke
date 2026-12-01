import { useEffect, useRef } from "react";

/**
 * Shows the conversation, newest at the bottom, with a typing indicator.
 * @param {{ messages: {from:"user"|"figure", text:string}[], typing: boolean }} props
 */
export default function MessageLog({ messages, typing }) {
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);
  return (
    <section className="log" aria-live="polite" aria-label="Conversation">
      {messages.map((m, i) => (
        <p key={i} className={`bubble ${m.from}`}>
          <span className="sr-only">{m.from === "user" ? "You: " : "Yasuke: "}</span>
          {m.text}
        </p>
      ))}
      {typing && <p className="bubble figure typing" aria-label="Yasuke is typing">...</p>}
      <div ref={end} />
    </section>
  );
}
