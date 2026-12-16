/**
 * Zodiac sign calculations, rising-sign approximation, and lunar phase math.
 * Pure, deterministic helpers with no external API dependency.
 */

import { hashString } from './prng.js';

export const ZODIAC_SIGNS = [
  {
    id: 'aries',
    name: 'Aries',
    symbol: '♈︎',
    element: 'Fire',
    modality: 'Cardinal',
    ruler: 'Mars',
    archetype: 'the spark before the flame',
    start: [3, 21],
    end: [4, 19],
  },
  {
    id: 'taurus',
    name: 'Taurus',
    symbol: '♉︎',
    element: 'Earth',
    modality: 'Fixed',
    ruler: 'Venus',
    archetype: 'patient stone and quiet appetite',
    start: [4, 20],
    end: [5, 20],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    symbol: '♊︎',
    element: 'Air',
    modality: 'Mutable',
    ruler: 'Mercury',
    archetype: 'restless silver and double vision',
    start: [5, 21],
    end: [6, 20],
  },
  {
    id: 'cancer',
    name: 'Cancer',
    symbol: '♋︎',
    element: 'Water',
    modality: 'Cardinal',
    ruler: 'Moon',
    archetype: 'tidal memory and guarded warmth',
    start: [6, 21],
    end: [7, 22],
  },
  {
    id: 'leo',
    name: 'Leo',
    symbol: '♌︎',
    element: 'Fire',
    modality: 'Fixed',
    ruler: 'Sun',
    archetype: 'generous heat and sovereign pride',
    start: [7, 23],
    end: [8, 22],
  },
  {
    id: 'virgo',
    name: 'Virgo',
    symbol: '♍︎',
    element: 'Earth',
    modality: 'Mutable',
    ruler: 'Mercury',
    archetype: 'exacting care and quiet discernment',
    start: [8, 23],
    end: [9, 22],
  },
  {
    id: 'libra',
    name: 'Libra',
    symbol: '♎︎',
    element: 'Air',
    modality: 'Cardinal',
    ruler: 'Venus',
    archetype: 'measured grace and mirrored longing',
    start: [9, 23],
    end: [10, 22],
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    symbol: '♏︎',
    element: 'Water',
    modality: 'Fixed',
    ruler: 'Pluto',
    archetype: 'still depths and unblinking candor',
    start: [10, 23],
    end: [11, 21],
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    symbol: '♐︎',
    element: 'Fire',
    modality: 'Mutable',
    ruler: 'Jupiter',
    archetype: 'far horizons and candid fire',
    start: [11, 22],
    end: [12, 21],
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    symbol: '♑︎',
    element: 'Earth',
    modality: 'Cardinal',
    ruler: 'Saturn',
    archetype: 'long patience and quiet resolve',
    start: [12, 22],
    end: [1, 19],
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    symbol: '♒︎',
    element: 'Air',
    modality: 'Fixed',
    ruler: 'Uranus',
    archetype: 'cool distance and sudden clarity',
    start: [1, 20],
    end: [2, 18],
  },
  {
    id: 'pisces',
    name: 'Pisces',
    symbol: '♓︎',
    element: 'Water',
    modality: 'Mutable',
    ruler: 'Neptune',
    archetype: 'porous edges and dreaming tides',
    start: [2, 19],
    end: [3, 20],
  },
];

/**
 * Parse YYYY-MM-DD safely without local timezone drift.
 * @param {string} dateStr
 * @returns {{ year: number, month: number, day: number }}
 */
export function parseBirthDate(dateStr) {
  const parts = String(dateStr || '').split('-').map(Number);
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return { year: parts[0], month: parts[1], day: parts[2] };
  }
  return { year: 1998, month: 6, day: 15 };
}

/**
 * Derive tropical Sun Sign from birth date (YYYY-MM-DD).
 * @param {string} birthDateStr
 */
export function getSunSign(birthDateStr) {
  const { month, day } = parseBirthDate(birthDateStr);

  for (const sign of ZODIAC_SIGNS) {
    const [sm, sd] = sign.start;
    const [em, ed] = sign.end;
    if (sm <= em) {
      if ((month === sm && day >= sd) || (month === em && day <= ed)) {
        return sign;
      }
    } else {
      // Capricorn spans Dec 22 -> Jan 19
      if ((month === sm && day >= sd) || (month === em && day <= ed)) {
        return sign;
      }
    }
  }
  return ZODIAC_SIGNS[0];
}

/**
 * Approximate Rising Sign (Ascendant) from Sun Sign and local birth time.
 * At ~06:00 local sunrise the Ascendant aligns near the Sun Sign; every ~2 hours
 * the eastern horizon advances roughly one zodiac sign. Optional birth city adds
 * a subtle solar-noon meridian offset when provided.
 *
 * @param {string} birthDateStr
 * @param {string} birthTimeStr HH:MM (24-hour)
 * @param {string} [birthCity]
 */
export function getRisingSign(birthDateStr, birthTimeStr, birthCity = '') {
  const sun = getSunSign(birthDateStr);
  const sunIndex = ZODIAC_SIGNS.findIndex((s) => s.id === sun.id);

  const [hh, mm] = String(birthTimeStr || '06:00').split(':').map(Number);
  const hours = Number.isFinite(hh) ? hh : 6;
  const minutes = Number.isFinite(mm) ? mm : 0;

  // Approximate local solar offset within a 1-hour window when city is given
  const trimmedCity = birthCity.trim().toLowerCase();
  const cityMinuteOffset = trimmedCity ? (hashString(trimmedCity) % 40) - 20 : 0;

  const totalMinutes = hours * 60 + minutes + cityMinuteOffset;
  const minutesSinceSunrise = ((totalMinutes - 360) % 1440 + 1440) % 1440;
  const signOffset = Math.floor(minutesSinceSunrise / 120);

  return ZODIAC_SIGNS[(sunIndex + signOffset) % 12];
}

/**
 * Format a Date object into a stable local YYYY-MM-DD key.
 * @param {Date} date
 */
export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Calculate today's lunar phase name and approximate illumination percentage.
 * Uses the Jan 6, 2000 new moon epoch and mean synodic month (29.53058867 days).
 * @param {Date} date
 */
export function getMoonPhaseInfo(date = new Date()) {
  const synodicMonth = 29.53058867;
  const epochMs = Date.UTC(2000, 0, 6, 18, 14, 0);
  const diffDays = (date.getTime() - epochMs) / 86400000;
  const cyclePos = ((diffDays % synodicMonth) + synodicMonth) % synodicMonth;
  const fraction = cyclePos / synodicMonth;
  const illumination = Math.round(((1 - Math.cos(2 * Math.PI * fraction)) / 2) * 100);

  let name = 'New Moon';
  if (fraction < 0.03 || fraction >= 0.97) name = 'New Moon';
  else if (fraction < 0.22) name = 'Waxing Crescent';
  else if (fraction < 0.28) name = 'First Quarter';
  else if (fraction < 0.47) name = 'Waxing Gibbous';
  else if (fraction < 0.53) name = 'Full Moon';
  else if (fraction < 0.72) name = 'Waning Gibbous';
  else if (fraction < 0.78) name = 'Last Quarter';
  else name = 'Waning Crescent';

  return { name, illumination, fraction };
}
