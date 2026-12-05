/**
 * Clickable suggested questions (guided conversation alongside free typing).
 * @param {{ items: string[], onPick: (q: string) => void, disabled: boolean }} props
 */
export default function SuggestionChips({ items, onPick, disabled }) {
  if (!items?.length) return null;
  return (
    <div className="chips" role="group" aria-label="Suggested questions">
      {items.map((q) => (
        <button key={q} type="button" onClick={() => onPick(q)} disabled={disabled}>{q}</button>
      ))}
    </div>
  );
}
