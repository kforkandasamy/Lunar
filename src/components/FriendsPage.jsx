import { useMemo, useState } from 'react';
import { getElementSynastryNote } from '../content/characteristicsBank.js';
import { generateDailyReading } from '../lib/horoscopeService.js';
import ZodiacGlyph from './ZodiacGlyph.jsx';

const FRIENDS_STORAGE_KEY = 'lunar.friends.v1';

const DEFAULT_FRIENDS = [
  {
    id: 'friend-maya',
    name: 'Maya Lin',
    relation: 'Close Friend',
    birthDate: '1996-11-08',
    birthTime: '22:40',
    birthCity: 'San Francisco',
  },
  {
    id: 'friend-julian',
    name: 'Julian Vance',
    relation: 'Collaborator',
    birthDate: '1995-03-29',
    birthTime: '07:15',
    birthCity: 'London',
  },
  {
    id: 'friend-soren',
    name: 'Soren K.',
    relation: 'Old Friend',
    birthDate: '1998-01-27',
    birthTime: '14:20',
    birthCity: 'Copenhagen',
  },
];

function loadFriends() {
  try {
    const raw = window.localStorage.getItem(FRIENDS_STORAGE_KEY);
    if (!raw) return DEFAULT_FRIENDS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // Fallback to defaults
  }
  return DEFAULT_FRIENDS;
}

/**
 * Friends page: displays today's forecast for people in your orbit
 * along with deterministic Sun-element synastry notes.
 */
export default function FriendsPage({ userReading }) {
  const [friends, setFriends] = useState(() => loadFriends());
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('12:00');
  const [error, setError] = useState('');

  const persistFriends = (next) => {
    setFriends(next);
    try {
      window.localStorage.setItem(FRIENDS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const friendReadings = useMemo(() => {
    const today = new Date();
    return friends.map((friend) => {
      const reading = generateDailyReading(friend, today);
      const overview = reading.sections[0];
      const synastry = getElementSynastryNote(
        userReading.sunSign.element,
        reading.sunSign.element
      );
      return { friend, reading, overview, synastry };
    });
  }, [friends, userReading.sunSign.element]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || !birthDate) {
      setError('Please enter a name and birth date.');
      return;
    }
    setError('');
    const next = [
      {
        id: `friend-${Date.now()}`,
        name: name.trim(),
        relation: relation.trim() || 'Friend',
        birthDate,
        birthTime: birthTime || '12:00',
        birthCity: '',
      },
      ...friends,
    ];
    persistFriends(next);
    setName('');
    setRelation('');
    setBirthDate('');
    setBirthTime('12:00');
    setShowAdd(false);
  };

  const handleRemove = (id) => {
    persistFriends(friends.filter((f) => f.id !== id));
  };

  return (
    <main className="subpage-shell">
      <div className="subpage-header friends-intro-block">
        <div>
          <p className="eyebrow">Friends · {userReading.formattedDate}</p>
          <h1 className="subpage-title">How your friends’ days are turning.</h1>
          <p className="subpage-intro">
            Shared planetary weather and daily tones for the people closest to your chart.
          </p>
        </div>

        <button
          type="button"
          className="text-action-btn"
          onClick={() => setShowAdd((v) => !v)}
        >
          {showAdd ? 'Close' : '+ Add a friend'}
        </button>
      </div>

      {showAdd && (
        <form className="inline-add-form" onSubmit={handleAdd} noValidate>
          <div className="inline-fields">
            <div className="field-group">
              <label htmlFor="friend-name" className="field-label">
                Name
              </label>
              <input
                id="friend-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Elena"
                className="field-input"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="friend-relation" className="field-label">
                Bond <span className="field-optional">(optional)</span>
              </label>
              <input
                id="friend-relation"
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="e.g. Sister, Partner"
                className="field-input"
              />
            </div>

            <div className="field-group">
              <label htmlFor="friend-date" className="field-label">
                Birth date
              </label>
              <input
                id="friend-date"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="field-input"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="friend-time" className="field-label">
                Birth time
              </label>
              <input
                id="friend-time"
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="field-input"
              />
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="begin-button">
            <span>Save to orbit</span>
            <span className="begin-arrow" aria-hidden="true">
              →
            </span>
          </button>
        </form>
      )}

      <div className="friends-section-divider">
        <span className="friends-section-label">
          In Your Orbit · {String(friends.length).padStart(2, '0')}
        </span>
      </div>

      <section className="friends-list" aria-label="Friends daily horoscopes">
        {friendReadings.map(({ friend, reading, overview, synastry }) => (
          <article key={friend.id} className="friend-row">
            <div className="friend-identity">
              <p className="friend-relation">{friend.relation}</p>
              <h2 className="friend-name">{friend.name}</h2>
              <p className="friend-signs">
                <ZodiacGlyph signId={reading.sunSign.id} size={11} />
                <span>{reading.sunSign.name} Sun</span>
                <span className="sig-sep" aria-hidden="true">
                  ·
                </span>
                <span>↑ {reading.risingSign.name} Rising</span>
              </p>
              <p className="friend-meta-line">{overview.energy}</p>
            </div>

            <div className="friend-reading">
              <h3 className="friend-headline">{overview.headline}</h3>
              <p className="friend-summary">{overview.summary}</p>
              <p className="friend-synastry">
                <span className="synastry-label">Between your charts — </span>
                {synastry}
              </p>
            </div>

            <div className="friend-actions">
              {friends.length > 1 && (
                <button
                  type="button"
                  className="subtle-remove-btn"
                  onClick={() => handleRemove(friend.id)}
                  aria-label={`Remove ${friend.name}`}
                >
                  Remove
                </button>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
