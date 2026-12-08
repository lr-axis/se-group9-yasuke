import { useState } from "react";

/**
 * Free-text question box. Disabled while a reply is loading (constraints principle).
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
      <label htmlFor="msg" className="label">Or type your own question</label>
      <div className="input-row">
        <input id="msg" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. What was Honno-ji?" maxLength={300} disabled={disabled} autoComplete="off" />
        <button type="submit" aria-label="Send" disabled={disabled || !text.trim()}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      </div>
    </form>
  );
}
