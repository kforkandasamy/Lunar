/**
 * Minimalist monochrome SVG zodiac symbols matching Lunar's muted gold/off-white palette.
 * Avoids OS color-emoji rendering for Unicode zodiac codepoints across platforms.
 */

const GLYPH_PATHS = {
  aries: (
    <>
      <path d="M5 10c0-3.5 2.2-6 4.5-6 1.6 0 2.5 1.2 2.5 3v12" />
      <path d="M19 10c0-3.5-2.2-6-4.5-6-1.6 0-2.5 1.2-2.5 3v12" />
    </>
  ),
  taurus: (
    <>
      <circle cx="12" cy="14" r="5" />
      <path d="M6.5 4.5c1.2 3 3.2 4.5 5.5 4.5s4.3-1.5 5.5-4.5" />
    </>
  ),
  gemini: (
    <>
      <path d="M6 5c3.8 1.5 8.2 1.5 12 0" />
      <path d="M6 19c3.8-1.5 8.2-1.5 12 0" />
      <path d="M9.5 6v12M14.5 6v12" />
    </>
  ),
  cancer: (
    <>
      <circle cx="7.5" cy="9" r="2.5" />
      <circle cx="16.5" cy="15" r="2.5" />
      <path d="M7.5 6.5c4.5 0 8.5 1.5 11 4.5" />
      <path d="M16.5 17.5c-4.5 0-8.5-1.5-11-4.5" />
    </>
  ),
  leo: (
    <>
      <circle cx="8" cy="14" r="3" />
      <path d="M10.5 12.2c1-4 3.5-6.7 6-6.7 2 0 3.2 1.5 2.5 3.8-.7 2.4-2.5 5-1.8 7.5.4 1.4 1.8 2 3 1.2" />
    </>
  ),
  virgo: (
    <>
      <path d="M5 6v11M5 10c0-2.5 1.8-4 3.3-4s2.5 1.5 2.5 4v7M10.8 10c0-2.5 1.8-4 3.3-4s2.5 1.5 2.5 4v9.5" />
      <path d="M16.6 12c1.8-1 3.4.5 3.4 2.5 0 2.5-2.8 4.8-6 6" />
    </>
  ),
  libra: (
    <>
      <path d="M4.5 17.5h15" />
      <path d="M4.5 13.5h4a3.5 3.5 0 1 1 7 0h4" />
    </>
  ),
  scorpio: (
    <>
      <path d="M4.5 6v11M4.5 10c0-2.5 1.7-4 3.2-4s2.5 1.5 2.5 4v7M10.2 10c0-2.5 1.7-4 3.2-4s2.5 1.5 2.5 4v7.5c0 1.4 1.2 2.2 2.6 1.5l1.5-1" />
      <path d="M18.2 16.5l1.8 1.5-.8 2" />
    </>
  ),
  sagittarius: (
    <>
      <path d="M5.5 18.5L18.5 5.5" />
      <path d="M12.5 5.5h6v6" />
      <path d="M7.5 11.5l5 5" />
    </>
  ),
  capricorn: (
    <>
      <path d="M5 6l3.5 10.5L12 8l3 9.5" />
      <circle cx="17.2" cy="15.5" r="2.6" />
      <path d="M15 17.5c-.5 1.8-1.8 2.8-3.5 3" />
    </>
  ),
  aquarius: (
    <>
      <path d="M4.5 9.5l3-2.5 3 2.5 3-2.5 3 2.5 3-2.5" />
      <path d="M4.5 15.5l3-2.5 3 2.5 3-2.5 3 2.5 3-2.5" />
    </>
  ),
  pisces: (
    <>
      <path d="M7.5 4.5c3 3.8 3 11.2 0 15" />
      <path d="M16.5 4.5c-3 3.8-3 11.2 0 15" />
      <path d="M5 12h14" />
    </>
  ),
};

export default function ZodiacGlyph({ signId, size = 13, className = '' }) {
  const paths = GLYPH_PATHS[signId] || GLYPH_PATHS.aries;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`zodiac-glyph ${className}`.trim()}
      aria-hidden="true"
    >
      {paths}
    </svg>
  );
}
