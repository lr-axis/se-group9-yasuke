/**
 * "His story so far": lights up each era of Yasuke's life once a topic from it has been discussed.
 * Eras come from the persona JSON via GET /api/figure, so content owners can change them without code.
 * @param {{ eras: {id:string,label:string,intents:string[]}[], topics: string[] }} props
 */
export default function StoryTimeline({ eras, topics = [] }) {
  if (!eras?.length) return null;
  const done = eras.filter((e) => e.intents.some((i) => topics.includes(i))).length;
  return (
    <section className="timeline" aria-label="His story so far">
      <h2>His story so far</h2>
      <ol>
        {eras.map((e) => {
          const reached = e.intents.some((i) => topics.includes(i));
          return (
            <li key={e.id} className={reached ? "reached" : ""}>
              {e.label}
              <span className="sr-only">{reached ? " (discussed)" : " (not yet discussed)"}</span>
            </li>
          );
        })}
      </ol>
      <p className="timeline-count">{done} of {eras.length} chapters explored</p>
    </section>
  );
}
