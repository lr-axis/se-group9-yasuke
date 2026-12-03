/**
 * Suggested next questions: the guided path. Free typing below is the exploratory path.
 * @param {{ items: string[], onPick: (q: string) => void, disabled: boolean }} props
 */
export default function SuggestionChips({ items, onPick, disabled }) {
  if (!items?.length) return null;
  return (
    <div className="next">
      <p className="label" id="next-label">Choose what to ask next</p>
      <div className="chips" role="group" aria-labelledby="next-label">
        {items.map((q) => (
          <button key={q} type="button" onClick={() => onPick(q)} disabled={disabled}>{q}</button>
        ))}
      </div>
    </div>
  );
}
