/**
 * Placeholder for the talking avatar.
 * Josh's YasukeAvatar component (UI v2) replaces the portrait here: pass it `speaking`.
 * @param {{ speaking: boolean }} props
 */
export default function AvatarSlot({ speaking }) {
  return (
    <div className="avatar-card">
      <div className="portrait" role="img" aria-label="Portrait of Yasuke">
        <span aria-hidden="true">弥助</span>
      </div>
      <p className="status" aria-live="polite">
        <span className={`dot ${speaking ? "on" : ""}`} aria-hidden="true" />
        {speaking ? "Yasuke is speaking" : "Yasuke is listening"}
      </p>
    </div>
  );
}
