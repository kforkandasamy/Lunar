/**
 * Minimal full-screen loader displaying a softly pulsing moon while WebGL
 * textures initialize. Fades out smoothly once ready.
 */
export default function LoadingScreen({ visible }) {
  return (
    <div
      className={`loading-screen ${visible ? 'is-visible' : 'is-hidden'}`}
      aria-hidden={!visible}
      role="status"
      aria-label="Loading lunar chart"
    >
      <div className="loading-moon" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
          <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="1" opacity="0.28" />
          <path
            d="M37 13.5A19.5 19.5 0 1 0 50.5 39.5A16 16 0 0 1 37 13.5Z"
            fill="currentColor"
            opacity="0.88"
          />
        </svg>
      </div>
      <p className="loading-label">Aligning the moon</p>
    </div>
  );
}
