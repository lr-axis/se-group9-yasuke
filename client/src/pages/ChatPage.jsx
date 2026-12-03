import { useCallback, useEffect, useState } from "react";
import { getFigure, sendMessage } from "../api.js";
import AvatarSlot from "../components/AvatarSlot.jsx";
import StoryTimeline from "../components/StoryTimeline.jsx";
import MessageLog from "../components/MessageLog.jsx";
import SuggestionChips from "../components/SuggestionChips.jsx";
import MessageInput from "../components/MessageInput.jsx";

/**
 * The conversation screen (layout from Josh's UI v2 design).
 * Holds history and conversation state; display components receive props.
 */
export default function ChatPage() {
  const [figure, setFigure] = useState(null);
  const [messages, setMessages] = useState([]);
  const [suggest, setSuggest] = useState([]);
  const [convState, setConvState] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const start = useCallback(() => {
    setLoading(true);
    setError("");
    setConvState({});
    getFigure()
      .then((f) => {
        setFigure(f);
        setMessages([{ from: "figure", text: f.greeting }]);
        setSuggest(f.suggest);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.title = "Conversations with Yasuke";
    start();
  }, [start]);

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
    <div className="page">
      <header className="topbar">
        <div>
          <h1>Conversations with Yasuke</h1>
          <p className="sub">{figure?.title || "Retainer to Oda Nobunaga, 1581-1582"}</p>
        </div>
        <nav>
          <a href="https://github.com/lr-axis/se-group9-yasuke/blob/main/docs/sources.md" target="_blank" rel="noreferrer">Sources</a>
          <button type="button" className="ghost" onClick={start} aria-label="Restart the conversation">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
            <span className="restart-text">Restart</span>
          </button>
        </nav>
      </header>
      <main className="layout">
        <aside className="side" aria-label="Yasuke">
          <AvatarSlot speaking={loading} />
          <StoryTimeline eras={figure?.eras} topics={convState.topics} />
        </aside>
        <section className="conversation" aria-label="Conversation">
          <MessageLog messages={messages} typing={loading} />
          {error && <p className="error" role="alert">{error}</p>}
          <div className="controls">
            <SuggestionChips items={suggest} onPick={onSend} disabled={loading} />
            <MessageInput onSend={onSend} disabled={loading} />
          </div>
        </section>
      </main>
    </div>
  );
}
