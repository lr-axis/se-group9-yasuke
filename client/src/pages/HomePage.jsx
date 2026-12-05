import { useEffect } from "react";
import { Link } from "react-router-dom";

/** Landing page: who Yasuke is and who this experience is for. */
export default function HomePage() {
  useEffect(() => { document.title = "Speak with Yasuke"; }, []);
  return (
    <main className="home">
      <h1>Speak with Yasuke</h1>
      <p>Meet the African man who crossed the world and served the warlord Oda Nobunaga in 1580s Japan.</p>
      <Link className="primary" to="/chat">Begin the conversation</Link>
    </main>
  );
}
