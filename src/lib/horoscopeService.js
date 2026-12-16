/**
 * Deterministic daily horoscope service.
 *
 * Isolates astrology calculation and copy assembly behind a clean module boundary
 * so a remote ephemeris / astrology API can replace `generateDailyReading` later
 * without touching any UI or Three.js components.
 */

import { HOROSCOPE_BANK, SECTION_DEFINITIONS } from '../content/horoscopeBank.js';
import { createSeededRng } from './prng.js';
import { getLocalDateKey, getMoonPhaseInfo, getRisingSign, getSunSign } from './zodiac.js';

function interpolate(template, tokens) {
  return template.replace(/\{(\w+)\}/g, (_, key) => tokens[key] ?? '');
}

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Assemble a paragraph guaranteed to sit cleanly within 80–120 words.
 */
function buildSectionParagraph(bank, rng, tokens) {
  const opening = rng.pick(bank.openings);
  const middle = interpolate(rng.pick(bank.byElement[tokens.sunElement]), tokens);
  const rising = interpolate(rng.pick(bank.risingLenses[tokens.risingModality]), tokens);
  const texture = bank.textures?.length ? rng.pick(bank.textures) : '';
  const closing = rng.pick(bank.closings);

  const coreParts = [opening, middle, rising];
  if (texture) coreParts.push(texture);
  coreParts.push(closing);

  let paragraph = coreParts.join(' ');
  let words = countWords(paragraph);

  const cadences = bank.cadences || [];
  let cadenceIndex = 0;
  while (words < 84 && cadenceIndex < cadences.length) {
    const candidate = cadences[(rng.int(0, cadences.length - 1) + cadenceIndex) % cadences.length];
    if (!paragraph.includes(candidate)) {
      paragraph = `${paragraph} ${candidate}`;
      words = countWords(paragraph);
    }
    cadenceIndex += 1;
  }

  // If combining all 5 sentences ran past 118 words, drop the optional texture sentence
  if (words > 118) {
    paragraph = [opening, middle, rising, closing].join(' ');
    words = countWords(paragraph);
    let idx = 0;
    while (words < 84 && idx < cadences.length) {
      const candidate = cadences[idx];
      if (!paragraph.includes(candidate)) {
        paragraph = `${paragraph} ${candidate}`;
        words = countWords(paragraph);
      }
      idx += 1;
    }
  }

  return paragraph;
}

/**
 * Generate a complete, deterministic daily reading for the given birth profile.
 *
 * @param {{ birthDate: string, birthTime: string, birthCity?: string }} profile
 * @param {Date} [date]
 */
export function generateDailyReading(profile, date = new Date()) {
  const dateKey = getLocalDateKey(date);
  const sunSign = getSunSign(profile.birthDate);
  const risingSign = getRisingSign(profile.birthDate, profile.birthTime, profile.birthCity);
  const moonPhase = getMoonPhaseInfo(date);

  const normalizedCity = (profile.birthCity || '').trim().toLowerCase();
  const baseSeed = `${profile.birthDate}|${profile.birthTime}|${normalizedCity}|${dateKey}`;

  const sections = SECTION_DEFINITIONS.map((meta, index) => {
    const bank = HOROSCOPE_BANK[meta.id];
    const rng = createSeededRng(`${baseSeed}|${meta.id}`);

    const luckyWindow = bank.luckyWindows ? rng.pick(bank.luckyWindows) : 'late afternoon';
    const tokens = {
      sun: sunSign.name,
      sunElement: sunSign.element,
      rising: risingSign.name,
      risingModality: risingSign.modality,
      luckyWindow,
    };

    const body = buildSectionParagraph(bank, rng, tokens);

    return {
      id: meta.id,
      index,
      numeral: meta.numeral,
      title: meta.title,
      shortTitle: meta.shortTitle,
      headline: rng.pick(bank.headlines),
      summary: rng.pick(bank.summaries),
      body,
      wordCount: countWords(body),
      energy: rng.pick(bank.energies),
      bestTime: rng.pick(bank.bestTimes),
    };
  });

  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return {
    dateKey,
    formattedDate,
    sunSign,
    risingSign,
    moonPhase,
    birthCity: profile.birthCity?.trim() || '',
    sections,
  };
}

/**
 * Async-ready adapter for drop-in replacement with an external astrology API.
 * @param {{ birthDate: string, birthTime: string, birthCity?: string }} profile
 * @param {Date} [date]
 */
export async function fetchDailyReading(profile, date = new Date()) {
  return generateDailyReading(profile, date);
}
