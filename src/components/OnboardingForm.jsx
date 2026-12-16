import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Minimal onboarding form directly on pure black.
 * Thin underlined inputs, no card or container box, fade-in editorial entry.
 */
export default function OnboardingForm({ initialProfile, onSubmit, reducedMotion }) {
  const [birthDate, setBirthDate] = useState(initialProfile?.birthDate || '');
  const [birthTime, setBirthTime] = useState(initialProfile?.birthTime || '');
  const [birthCity, setBirthCity] = useState(initialProfile?.birthCity || '');
  const [error, setError] = useState('');

  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const items = el.querySelectorAll('[data-fade]');
    if (reducedMotion) {
      gsap.fromTo(items, { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.04 });
      return undefined;
    }

    const tween = gsap.fromTo(
      items,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' }
    );
    return () => tween.kill();
  }, [reducedMotion]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!birthDate) {
      setError('Please enter your date of birth.');
      return;
    }
    if (!birthTime) {
      setError('Please enter your time of birth.');
      return;
    }
    setError('');
    onSubmit({
      birthDate,
      birthTime,
      birthCity: birthCity.trim(),
    });
  };

  return (
    <main className="onboarding" ref={containerRef}>
      <div className="onboarding-inner">
        <p className="eyebrow" data-fade>
          Lunar · Daily Ephemeris
        </p>

        <h1 className="onboarding-title" data-fade>
          Enter the hour of your arrival.
        </h1>

        <p className="onboarding-subtitle" data-fade>
          Your birth date and time orient today’s reading across six quiet turns of the moon.
        </p>

        <form className="onboarding-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group" data-fade>
            <label htmlFor="birth-date" className="field-label">
              Date of birth
            </label>
            <input
              id="birth-date"
              type="date"
              value={birthDate}
              max="2026-12-31"
              min="1900-01-01"
              onChange={(e) => setBirthDate(e.target.value)}
              className="field-input"
              required
            />
          </div>

          <div className="field-group" data-fade>
            <label htmlFor="birth-time" className="field-label">
              Time of birth
            </label>
            <input
              id="birth-time"
              type="time"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              className="field-input"
              required
            />
          </div>

          <div className="field-group" data-fade>
            <label htmlFor="birth-city" className="field-label">
              Birth city <span className="field-optional">(optional)</span>
            </label>
            <input
              id="birth-city"
              type="text"
              value={birthCity}
              onChange={(e) => setBirthCity(e.target.value)}
              placeholder="e.g. Kyoto, New York, London"
              autoComplete="address-level2"
              className="field-input"
            />
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="form-actions" data-fade>
            <button type="submit" className="begin-button">
              <span>Begin</span>
              <span className="begin-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
