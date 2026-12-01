import { useEffect, useState } from "react";
import { getFigure, sendMessage } from "../api.js";
import MessageLog from "../components/MessageLog.jsx";
import SuggestionChips from "../components/SuggestionChips.jsx";
import MessageInput from "../components/MessageInput.jsx";

/**
 * The conversation screen. Holds the message history and conversation state,
 * and passes data down to display components as props.
 */
export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [suggest, setSuggest] = useState([]);
  const [convState, setConvState] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Yasuke - conversation";
    getFigure()
      .then((f) => {
        setMessages([{ from: "figure", text: f.greeting }]);
        setSuggest(f.suggest);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  /** @param {string} text */
  async function onSend(text) {
    setError("");
    setMessages((m) => [...m, { from: "user", text }]);
    setLoading(true);
    try {
      const d = await sendMessage(text, convState);
      setMessages((m) => [...m, { from: "figure", text: d.reply }]);
      setSuggest(d.suggest);
      setConvState(d.state);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="chat">
      <header className="chat-header">
        <h1>Yasuke</h1>
        <span className="progress" aria-label="Story progress">Story learned: {convState.knowledge || 0}</span>
      </header>
      <MessageLog messages={messages} typing={loading} />
      {error && <p className="error" role="alert">{error}</p>}
      <SuggestionChips items={suggest} onPick={onSend} disabled={loading} />
      <MessageInput onSend={onSend} disabled={loading} />
    </main>
  );
}
