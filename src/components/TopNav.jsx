import ZodiacGlyph from './ZodiacGlyph.jsx';

/**
 * Persistent top-edge editorial navigation across Lunar's four pages:
 * Today (Moon), Friends, Characteristics, and Pro.
 */
const NAV_ITEMS = [
  { id: 'today', label: 'Today' },
  { id: 'friends', label: 'Friends' },
  { id: 'characteristics', label: 'Characteristics' },
  { id: 'pro', label: 'Pro' },
];

export default function TopNav({
  activePage,
  onNavigate,
  reading,
  isPro,
  onEditProfile,
}) {
  const { formattedDate, moonPhase, sunSign, risingSign } = reading;

  return (
    <header className="top-bar">
      <div className="top-brand">
        <button
          type="button"
          className="wordmark-btn"
          onClick={() => onNavigate('today')}
        >
          Lunar
        </button>
        <span className="top-meta">
          {formattedDate} · {moonPhase.name} ({moonPhase.illumination}%)
        </span>
      </div>

      <nav className="top-nav" aria-label="Primary pages">
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`top-nav-link ${isActive ? 'is-active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.label}
              {item.id === 'pro' && isPro && <span className="pro-dot" aria-label="Active" />}
            </button>
          );
        })}
      </nav>

      <div className="top-right">
        <span
          className="chart-signature"
          aria-label={`Sun in ${sunSign.name}, Rising in ${risingSign.name}`}
        >
          <ZodiacGlyph signId={sunSign.id} size={12} />
          <span>{sunSign.name}</span>
          <span className="sig-sep" aria-hidden="true">
            ·
          </span>
          <span>↑ {risingSign.name}</span>
        </span>
        <button type="button" className="edit-link" onClick={onEditProfile}>
          Edit birth details
        </button>
      </div>
    </header>
  );
}
