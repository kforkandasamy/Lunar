/**
 * Minimal section progress dots/ticks.
 * Clicking any stop smoothly rotates the moon to that chapter of the day.
 */
export default function ProgressIndicator({ sections, activeIndex, onSelect }) {
  return (
    <nav className="progress-nav" aria-label="Daily horoscope sections">
      <ol className="progress-list">
        {sections.map((section, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li key={section.id} className="progress-item">
              <button
                type="button"
                className={`progress-dot-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelect(idx)}
                aria-label={`${section.numeral} ${section.title}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="progress-label">{section.shortTitle}</span>
                <span className="progress-dot" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
