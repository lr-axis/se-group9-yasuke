import { useState } from "react";

/**
 * Text box and send button. Disabled while a reply is loading (constraints principle).
 * @param {{ onSend: (text: string) => void, disabled: boolean }} props
 */
export default function MessageInput({ onSend, disabled }) {
  const [text, setText] = useState("");
  function submit(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setText("");
  }
  return (
    <form className="input" onSubmit={submit}>
      <label htmlFor="msg" className="sr-only">Your message</label>
      <input id="msg" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask Yasuke anything..." maxLength={300} disabled={disabled} autoComplete="off" />
      <button type="submit" disabled={disabled || !text.trim()}>Send</button>
    </form>
  );
}
