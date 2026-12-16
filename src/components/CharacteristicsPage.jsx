import { SIGN_CHARACTERISTICS } from '../content/characteristicsBank.js';
import ZodiacGlyph from './ZodiacGlyph.jsx';

/**
 * General Natal Characteristics page:
 * Editorial portrait of the user's Sun sign, Rising sign, element, and tendencies.
 */
export default function CharacteristicsPage({ reading }) {
  const { sunSign, risingSign, birthCity } = reading;
  const sunProfile = SIGN_CHARACTERISTICS[sunSign.id] || SIGN_CHARACTERISTICS.aries;
  const risingProfile = SIGN_CHARACTERISTICS[risingSign.id] || SIGN_CHARACTERISTICS.aries;

  return (
    <main className="subpage-shell">
      <div className="subpage-header">
        <div>
          <p className="eyebrow">Natal Signature · General Characteristics</p>
          <h1 className="subpage-title title-with-glyph">
            <ZodiacGlyph signId={sunSign.id} size={26} className="title-glyph" />
            <span>
              {sunSign.name} Sun, {risingSign.name} Rising.
            </span>
          </h1>
          <p className="subpage-intro">{sunProfile.essence}</p>
        </div>
      </div>

      <section className="characteristics-grid" aria-label="Chart placements">
        <div className="char-stat">
          <span className="char-label">Sun Sign</span>
          <span className="char-value value-with-glyph">
            <ZodiacGlyph signId={sunSign.id} size={15} />
            <span>{sunSign.name}</span>
          </span>
          <span className="char-note">Ruled by {sunSign.ruler}</span>
        </div>

        <div className="char-stat">
          <span className="char-label">Rising Sign</span>
          <span className="char-value value-with-glyph">
            <ZodiacGlyph signId={risingSign.id} size={15} />
            <span>{risingSign.name}</span>
          </span>
          <span className="char-note">First-house lens</span>
        </div>

        <div className="char-stat">
          <span className="char-label">Element & Modality</span>
          <span className="char-value">
            {sunSign.element} · {sunSign.modality}
          </span>
          <span className="char-note">{sunSign.archetype}</span>
        </div>

        <div className="char-stat">
          <span className="char-label">Celestial Anchor</span>
          <span className="char-value">{sunProfile.anchor.split('·')[0].trim()}</span>
          <span className="char-note">
            {birthCity ? `Born in ${birthCity}` : sunProfile.anchor.split('·')[1]?.trim()}
          </span>
        </div>
      </section>

      <section className="characteristics-essays" aria-label="Detailed character study">
        <article className="essay-row">
          <h2 className="essay-title">Inner Temperament</h2>
          <p className="essay-copy">{sunProfile.temperament}</p>
        </article>

        <article className="essay-row">
          <h2 className="essay-title">How the World Meets You ({risingSign.name} Rising)</h2>
          <p className="essay-copy">
            While your {sunSign.name} core sets your deeper values, your {risingSign.name}{' '}
            ascendant shapes your first impression and instincts in unfamiliar rooms:{' '}
            {risingProfile.essence.charAt(0).toLowerCase() + risingProfile.essence.slice(1)}
          </p>
        </article>

        <article className="essay-row">
          <h2 className="essay-title">Love & Devotion</h2>
          <p className="essay-copy">{sunProfile.loveStyle}</p>
        </article>

        <article className="essay-row">
          <h2 className="essay-title">Work & Craft</h2>
          <p className="essay-copy">{sunProfile.workStyle}</p>
        </article>

        <article className="essay-row">
          <h2 className="essay-title">Shadow & Growth Edge</h2>
          <p className="essay-copy">{sunProfile.shadow}</p>
        </article>
      </section>
    </main>
  );
}
