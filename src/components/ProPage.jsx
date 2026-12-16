import { useState } from 'react';
import { SIGN_CHARACTERISTICS } from '../content/characteristicsBank.js';

function formatCardNumber(value) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

function buildProReply(question, reading) {
  const q = question.toLowerCase();
  const { sunSign, risingSign, moonPhase, sections } = reading;
  const char = SIGN_CHARACTERISTICS[sunSign.id] || SIGN_CHARACTERISTICS.aries;

  if (q.includes('love') || q.includes('partner') || q.includes('relationship') || q.includes('crush')) {
    return `${sections[1].summary} With your ${sunSign.name} Sun and ${risingSign.name} Rising under a ${moonPhase.name}, ${char.loveStyle}`;
  }
  if (q.includes('work') || q.includes('career') || q.includes('job') || q.includes('project')) {
    return `${sections[4].summary} Your ${sunSign.element} momentum favors ${sections[4].bestTime.toLowerCase()}. ${char.workStyle}`;
  }
  if (q.includes('friend') || q.includes('social')) {
    return `${sections[2].summary} Today's ${moonPhase.name} (${moonPhase.illumination}% lit) spotlights genuine shorthand—reach out during ${sections[2].bestTime.replace('Best Window: ', '')}.`;
  }
  if (q.includes('luck') || q.includes('advice') || q.includes('when') || q.includes('time')) {
    return `${sections[5].headline}: ${sections[5].summary} Watch ${sections[5].bestTime}.`;
  }

  return `Under today’s ${moonPhase.name}, your ${sunSign.name} Sun and ${risingSign.name} Rising point toward "${sections[0].headline.toLowerCase()}." ${sections[0].summary} Keep an eye on ${sections[0].bestTime.replace('Best Window: ', '')}.`;
}

/**
 * Lunar Pro payment & Celestial Chat unlock page.
 * Minimal editorial checkout that unlocks an interactive chart-aware chat preview.
 */
export default function ProPage({ reading, isPro, onActivatePro }) {
  const [billing, setBilling] = useState('annual');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [error, setError] = useState('');

  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState(() => [
    {
      role: 'assistant',
      text: `Lunar Pro is open for your ${reading.sunSign.name} Sun · ${reading.risingSign.name} Rising chart. Ask about love, work, timing, or today’s ${reading.moonPhase.name}.`,
    },
  ]);

  const handleCheckout = (e) => {
    e.preventDefault();
    const digits = cardNumber.replace(/\s/g, '');
    if (!cardName.trim() || digits.length < 12 || expiry.length < 5 || cvc.length < 3) {
      setError('Please complete the demo payment fields to preview Lunar Pro.');
      return;
    }
    setError('');
    onActivatePro();
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed) return;
    const reply = buildProReply(trimmed, reading);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply },
    ]);
    setPrompt('');
  };

  return (
    <main className="subpage-shell">
      <div className="subpage-header">
        <div>
          <p className="eyebrow">Lunar Pro · Deeper Ephemeris & Dialogue</p>
          <h1 className="subpage-title">
            {isPro ? 'Your Pro sanctuary is active.' : 'Ask the sky directly.'}
          </h1>
          <p className="subpage-intro">
            Unlock private celestial chat, full transit commentary, and unlimited friend synastry
            woven from your exact birth chart.
          </p>
        </div>
      </div>

      {!isPro ? (
        <div className="pro-layout">
          <section className="pro-benefits" aria-label="Lunar Pro features">
            <p className="right-kicker">Included with membership</p>
            <ul className="benefit-list">
              <li>
                <strong>Private Celestial Chat</strong> — Ask follow-up questions about today’s
                transits, timing, relationships, or dreams anytime.
              </li>
              <li>
                <strong>Deep Transit Commentary</strong> — Hourly planetary shifts mapped directly
                to your Sun and Rising houses.
              </li>
              <li>
                <strong>Unlimited Friend Synastry</strong> — Compare your daily emotional weather
                across your entire circle.
              </li>
              <li>
                <strong>Lunar Phase Ritual Notes</strong> — Quiet New & Full Moon prompts tailored
                to your element.
              </li>
            </ul>

            <div className="billing-toggle" role="group" aria-label="Billing frequency">
              <button
                type="button"
                className={`billing-option ${billing === 'monthly' ? 'is-active' : ''}`}
                onClick={() => setBilling('monthly')}
              >
                Monthly · $9 / mo
              </button>
              <button
                type="button"
                className={`billing-option ${billing === 'annual' ? 'is-active' : ''}`}
                onClick={() => setBilling('annual')}
              >
                Annual · $72 / yr (Save 33%)
              </button>
            </div>
          </section>

          <form className="pro-checkout" onSubmit={handleCheckout} noValidate>
            <p className="right-kicker">
              Checkout · {billing === 'annual' ? '$72 / year' : '$9 / month'}
            </p>

            <div className="field-group">
              <label htmlFor="pro-name" className="field-label">
                Name on card
              </label>
              <input
                id="pro-name"
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="Full name"
                className="field-input"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="pro-card" className="field-label">
                Card number
              </label>
              <input
                id="pro-card"
                type="text"
                inputMode="numeric"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder="4242 4242 4242 4242"
                className="field-input"
                required
              />
            </div>

            <div className="checkout-row">
              <div className="field-group">
                <label htmlFor="pro-exp" className="field-label">
                  Expiry
                </label>
                <input
                  id="pro-exp"
                  type="text"
                  inputMode="numeric"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  placeholder="MM/YY"
                  className="field-input"
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="pro-cvc" className="field-label">
                  CVC
                </label>
                <input
                  id="pro-cvc"
                  type="text"
                  inputMode="numeric"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="424"
                  className="field-input"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <div className="checkout-actions">
              <button type="submit" className="begin-button">
                <span>Unlock Lunar Pro</span>
                <span className="begin-arrow" aria-hidden="true">
                  →
                </span>
              </button>
              <p className="demo-note">
                Portfolio demo checkout — no real card is charged.
              </p>
            </div>
          </form>
        </div>
      ) : (
        <section className="pro-chat-shell" aria-label="Lunar Pro Celestial Chat">
          <div className="pro-chat-thread">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-entry is-${msg.role}`}>
                <span className="chat-role">
                  {msg.role === 'assistant' ? 'Lunar' : 'You'}
                </span>
                <p className="chat-text">{msg.text}</p>
              </div>
            ))}
          </div>

          <form className="pro-chat-form" onSubmit={handleSendChat}>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask about love, timing, work, or your chart today..."
              className="field-input"
              aria-label="Ask Lunar Pro"
            />
            <button type="submit" className="begin-button">
              <span>Ask</span>
              <span className="begin-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </form>
        </section>
      )}
    </main>
  );
}
