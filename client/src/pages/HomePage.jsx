import { useEffect } from "react";
import { Link } from "react-router-dom";

/** Intro screen: who Yasuke is, then into the conversation. */
export default function HomePage() {
  useEffect(() => { document.title = "Conversations with Yasuke"; }, []);
  return (
    <main className="intro">
      <div className="portrait big" role="img" aria-label="Portrait of Yasuke"><span aria-hidden="true">弥助</span></div>
      <h1>Conversations with Yasuke</h1>
      <p>In 1581 an African man walked into the court of Oda Nobunaga, the most powerful warlord in Japan, and entered his service. Ask him how.</p>
      <Link className="primary" to="/chat">Start the conversation</Link>
    </main>
  );
}
