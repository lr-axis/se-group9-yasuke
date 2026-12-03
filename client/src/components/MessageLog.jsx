import { useEffect, useRef } from "react";

/**
 * The conversation, newest at the bottom, with a typing indicator while Yasuke replies.
 * @param {{ messages: {from:"user"|"figure", text:string}[], typing: boolean }} props
 */
export default function MessageLog({ messages, typing }) {
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, typing]);
  return (
    <div className="log" aria-live="polite">
      {messages.map((m, i) =>
        m.from === "figure" ? (
          <div key={i} className="figure-msg">
            <span className="who">Yasuke</span>
            <p className="bubble figure">{m.text}</p>
          </div>
        ) : (
          <p key={i} className="bubble user"><span className="sr-only">You: </span>{m.text}</p>
        )
      )}
      {typing && (
        <div className="figure-msg">
          <span className="who">Yasuke</span>
          <p className="bubble figure typing" aria-label="Yasuke is thinking"><span /><span /><span /></p>
        </div>
      )}
      <div ref={end} />
    </div>
  );
}
