/**
 * Deterministic hashing and pseudo-random number generation.
 * Ensures a user receives the exact same horoscope throughout a given day
 * and a fresh reading once the calendar date rolls over.
 */

/**
 * FNV-1a 32-bit string hash.
 * @param {string} input
 * @returns {number} Unsigned 32-bit integer
 */
export function hashString(input) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Mulberry32 seeded PRNG.
 * @param {number|string} seed
 */
export function createSeededRng(seed) {
  let state = typeof seed === 'number' ? seed >>> 0 : hashString(String(seed));
  if (state === 0) state = 0x6d2b79f5;

  const next = () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  return {
    next,
    int(min, max) {
      return Math.floor(next() * (max - min + 1)) + min;
    },
    pick(list) {
      if (!list || list.length === 0) return undefined;
      return list[Math.floor(next() * list.length)];
    },
    pickDistinct(list, count) {
      const copy = [...list];
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(next() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy.slice(0, count);
    },
  };
}
