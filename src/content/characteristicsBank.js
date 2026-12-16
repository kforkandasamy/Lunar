/**
 * Natal characteristic profiles per Sun sign and Rising demeanor notes,
 * plus element-to-element synastry notes for Friends' Days.
 */

export const SIGN_CHARACTERISTICS = {
  aries: {
    essence: 'First light breaking through stillness; direct, unvarnished, allergic to waiting.',
    temperament:
      'You meet life head-on and trust instinct long before consensus catches up. Hesitation drains you faster than difficulty ever does, because your clarity arrives in motion rather than endless rehearsal.',
    loveStyle:
      'You love openly and without strategic distance. When drawn to someone, you want honesty, shared momentum, and a partner strong enough to meet your candor without shrinking.',
    workStyle:
      'Built for beginnings, sharp pivots, and rooms that need courage. You thrive when given clear ownership and falter only when trapped inside slow committees.',
    shadow:
      'Confusing urgency with importance, or moving on to the next spark before letting the first fire warm the room.',
    anchor: 'Iron & Bloodstone · Morning momentum',
  },
  taurus: {
    essence: 'Steady ground under shifting skies; tactile, loyal, quietly immovable.',
    temperament:
      'You experience truth through the senses—tone of voice, texture, rhythm, and follow-through. Once you choose something or someone, your patience outlasts almost every storm.',
    loveStyle:
      'Devotion for you is physical presence, unhurried meals, and reliability that never needs announcing. You guard your heart slowly, then hold fast.',
    workStyle:
      'Methodical and quality-obsessed. You prefer building something durable over chasing noise, bringing calm gravity to chaotic teams.',
    shadow:
      'Outgrowing a comfort or habit long before admitting it is time to let the root shift.',
    anchor: 'Emerald & Copper · Unhurried craft',
  },
  gemini: {
    essence: 'Quick silver between worlds; curious, observant, fluent in nuance.',
    temperament:
      'Your mind moves in constellations, linking stray remarks, books, and moods into sudden clarity. Boredom hits harder than stress; you come alive whenever conversation turns genuine.',
    loveStyle:
      'Mental electricity is non-negotiable. You fall for wit, attentive listening, and someone who lets you remain wonderfully multifaceted.',
    workStyle:
      'Agile translator and connector. You excel at synthesis, writing, negotiation, and seeing three viable exits before anyone notices a bottleneck.',
    shadow:
      'Intellectualizing a feeling from three steps away instead of letting yourself stay inside one quiet emotion.',
    anchor: 'Agate & Quicksilver · Twilight dialogue',
  },
  cancer: {
    essence: 'Tidal memory beneath calm water; protective, intuitive, fiercely devoted.',
    temperament:
      'You register the emotional temperature of every space before a word is spoken. Your outer reserve protects a deep, fiercely loyal interior world.',
    loveStyle:
      'Tenderness and emotional safety matter more than spectacle. When you feel truly seen, your warmth transforms ordinary rooms into sanctuary.',
    workStyle:
      'Deeply perceptive leader and caretaker of craft. You sense unspoken team needs and build culture with quiet intuition.',
    shadow:
      'Retreating behind silence and expecting those you love to read the tide without a lantern.',
    anchor: 'Moonstone & Silver · Late-night clarity',
  },
  leo: {
    essence: 'Generous heat at center stage; proud, warm-hearted, unapologetically alive.',
    temperament:
      'You bring natural gravity and warmth wherever you enter, instinctively lifting the room’s morale. Beneath your poise lies a deeply romantic need to create something lasting.',
    loveStyle:
      'Wholehearted and protective. You adore grand affection paired with fierce mutual loyalty—half-heartedness cools you faster than conflict.',
    workStyle:
      'Visionary presence. You shine when championing creative conviction, mentoring others, and stamping work with unmistakable signature.',
    shadow:
      'Carrying pride too high when asking softly for reassurance would immediately mend the distance.',
    anchor: 'Amber & Gold · High noon radiance',
  },
  virgo: {
    essence: 'Precision in the service of care; discerning, understated, quietly indispensable.',
    temperament:
      'You notice the misaligned stitch, the subtle shift in phrasing, the small fix that spares everyone hours of friction. Your attentiveness is how your affection speaks.',
    loveStyle:
      'Thoughtful, observant, and deeply steady. You remember small preferences and prove care through presence rather than hollow promises.',
    workStyle:
      'Master editor and systems builder. You turn sprawling ambition into clean execution without needing applause.',
    shadow:
      'Turning your sharpest scrutiny inward, holding yourself to standards you would never impose on someone you love.',
    anchor: 'Sapphire & Linen · Early morning focus',
  },
  libra: {
    essence: 'Poise between opposing truths; aesthetic, diplomatic, quietly decisive once balanced.',
    temperament:
      'You feel disharmony almost physically and possess an uncanny instinct for proportion—both in rooms and in relationships. Beauty for you is never superficial; it is order made gentle.',
    loveStyle:
      'Partnership-oriented and deeply romantic. You crave reciprocity, shared taste, and conversations that feel like an equal dance.',
    workStyle:
      'Refined collaborator and strategist. You mediate competing agendas gracefully and elevate every deliverable’s clarity and tone.',
    shadow:
      'Delaying a clean boundary out of fear of disturbing a fragile peace.',
    anchor: 'Opal & Rose Quartz · Blue hour poise',
  },
  scorpio: {
    essence: 'Still depths below dark water; perceptive, magnetic, immune to pretense.',
    temperament:
      'Small talk exhausts you; you move straight toward what is real, hidden, or transformative. People trust you with secrets because nothing human startles you.',
    loveStyle:
      'Intense, private, and all-in. Once trust is earned, your loyalty is unshakable—yet betrayal or half-truths sever cleanly.',
    workStyle:
      'Fearless investigator and strategist. You thrive in high-stakes environments requiring focus, discretion, and nerve.',
    shadow:
      'Testing people quietly from the shadows instead of naming the vulnerability directly.',
    anchor: 'Obsidian & Garnet · Midnight focus',
  },
  sagittarius: {
    essence: 'Open horizon and candid flame; restless, philosophical, allergic to cages.',
    temperament:
      'You orient toward meaning, distance, and truth spoken plainly. Even in routine weeks, your spirit stays healthiest when there is something larger on the horizon to learn or explore.',
    loveStyle:
      'Playful, honest, and freedom-loving. You stay closest to partners who feel like fellow travelers rather than gatekeepers.',
    workStyle:
      'Big-picture synthesizer and catalyst. You inspire rooms with optimism grounded in lived curiosity.',
    shadow:
      'Mistaking constant movement for growth when sitting with one commitment would deepen everything.',
    anchor: 'Turquoise & Cedar · Late-afternoon air',
  },
  capricorn: {
    essence: 'Stone carved by patience; dry-witted, enduring, quietly sovereign.',
    temperament:
      'You play the long game instinctively. While others chase quick applause, you build foundations meant to still be standing ten winters from now.',
    loveStyle:
      'Reserved at first, astonishingly tender once the door opens. Your devotion shows in protection, time, and steady presence.',
    workStyle:
      'Natural architect of lasting things. Calm under pressure, allergic to fluff, trusted when outcomes actually matter.',
    shadow:
      'Treating rest as something you have to earn through exhaustion.',
    anchor: 'Onyx & Slate · Quiet dusk discipline',
  },
  aquarius: {
    essence: 'Clear air above the crowd; inventive, independent, quietly humanitarian.',
    temperament:
      'You observe patterns from a slight altitude, spotting tomorrow’s shifts while others defend yesterday’s habits. You value authenticity over conformity every time.',
    loveStyle:
      'Unconventional and deeply loyal once respected as an individual. Friendship sits at the core of every lasting romance you build.',
    workStyle:
      'Original thinker and systems reformer. You flourish where experimentation and autonomy are trusted.',
    shadow:
      'Detaching into cool observation the exact moment intimacy asks you to stay present.',
    anchor: 'Amethyst & Chrome · Clear midnight sky',
  },
  pisces: {
    essence: 'Porous edges and dreaming tide; empathetic, poetic, subtly wise.',
    temperament:
      'You absorb moods, music, and unspoken undercurrents effortlessly. Solitude is not loneliness for you—it is where you wring out everything you picked up from the world.',
    loveStyle:
      'Tender, imaginative, and forgiving. You see the quiet potential inside people and love through intuition and grace.',
    workStyle:
      'Creative channel and nuanced storyteller. You bring soul and emotional resonance to whatever craft you touch.',
    shadow:
      'Blurring someone else’s crisis with your own peace because saying no feels sharp.',
    anchor: 'Aquamarine & Sea Glass · Dawn mist',
  },
};

export const ELEMENT_SYNASTRY = {
  'Fire-Fire': 'Two bright sparks—fast candor, shared momentum, and zero patience for dullness.',
  'Fire-Earth': 'Your heat meets steady ground; one initiates, the other makes it last.',
  'Fire-Air': 'Air feeds fire effortlessly—conversations catch light within minutes.',
  'Fire-Water': 'Steam and contrast; deep fascination when neither rushes the other.',
  'Earth-Earth': 'Unspoken reliability; silence together feels comfortable and restorative.',
  'Earth-Air': 'Concept meets craft; you anchor their ideas while they widen your view.',
  'Earth-Water': 'Natural nourishment—grounded tenderness and quiet mutual loyalty.',
  'Air-Air': 'Endless shorthand and quick laughter; hours disappear inside one conversation.',
  'Air-Water': 'Mind meets tide; curiosity softens into genuine empathy.',
  'Water-Water': 'Deep intuitive current—you read each other’s weather without explaining.',
};

export function getElementSynastryNote(elementA, elementB) {
  return (
    ELEMENT_SYNASTRY[`${elementA}-${elementB}`] ||
    ELEMENT_SYNASTRY[`${elementB}-${elementA}`] ||
    'Quiet balance across differing rhythms.'
  );
}
