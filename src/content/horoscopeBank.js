/**
 * Editorial content bank for Lunar's six daily horoscope stops.
 * Each section combines sign element, rising modality, and daily seed
 * to assemble an 80–120 word reflection in a quiet, observant register.
 */

export const SECTION_DEFINITIONS = [
  {
    id: 'overview',
    numeral: '01',
    title: "Today's Overview",
    shortTitle: 'Overview',
  },
  {
    id: 'love',
    numeral: '02',
    title: 'Love and Partner',
    shortTitle: 'Love',
  },
  {
    id: 'friends',
    numeral: '03',
    title: 'Friends',
    shortTitle: 'Friends',
  },
  {
    id: 'family',
    numeral: '04',
    title: 'Family',
    shortTitle: 'Family',
  },
  {
    id: 'work',
    numeral: '05',
    title: 'Work and Career',
    shortTitle: 'Work',
  },
  {
    id: 'advice',
    numeral: '06',
    title: 'Advice and Lucky Moment of the Day',
    shortTitle: 'Advice',
  },
];

export const HOROSCOPE_BANK = {
  overview: {
    headlines: [
      'Quiet gravity before the turn',
      'What lingers beneath the surface',
      'An unhurried shift in weather',
      'Listening to the second thought',
      'Light arriving at an angle',
      'A day built from small pauses',
    ],
    summaries: [
      'The pace slows just enough for you to notice what you have been walking past.',
      'Clarity today arrives sideways, inside moments you nearly treated as ordinary.',
      'Nothing demands urgency; the sharpest thing you can offer is unhurried attention.',
      'Your instincts are ahead of your schedule, asking for room before you commit.',
      'A subtle change in atmosphere reveals where your energy has been leaking.',
    ],
    openings: [
      'Today carries the hush of an early train platform, where everything essential is already packed and only your attention needs to catch up.',
      'The sky asks less for dramatic gestures than for clean edges, inviting you to separate what genuinely moves you from what merely fills the hours.',
      'You wake into a day with low, steady tide lines, the kind that uncover small details along the shore you overlooked all week.',
      'Something in the air slows the usual static, letting an unanswered question sit comfortably beside you without demanding an immediate verdict.',
      'Rather than pushing against the grain of the morning, notice how effortlessly the hours rearrange themselves once you stop rehearsing tomorrow.',
    ],
    byElement: {
      Fire: [
        'As a {sun} sun, your instinct is to ignite first and edit later, yet your {sunElement} temperament gains twice its reach when paired with restraint.',
        'Your {sun} vitality wants immediate motion, though the sharper victory comes from holding your heat until the room actually asks for light.',
        'For {sun}, restraint is rarely natural, yet pacing your spark today turns fleeting enthusiasm into something other people can rely on.',
      ],
      Earth: [
        'With {sun} steadiness anchoring your morning, practical choices feel unusually luminous, as if small acts of order were quietly rearranging your luck.',
        'Your {sun} realism catches the practical flaw everyone else glossed over, allowing you to mend a loose thread before it unravels.',
        'As a {sun} native, you trust what can be held and measured, and today rewards that patience with an unexpected sense of ease.',
      ],
      Air: [
        'Your {sun} mind wants to map every angle before noon, yet the truest insight today hides between words rather than inside a clever argument.',
        'With {sun} curiosity humming underneath, conversations spark easily, provided you resist smoothing over a silence that still has something to teach.',
        'As an {sunElement} sign, {sun} sees patterns quickly; let a single clear observation breathe before chasing the next three.',
      ],
      Water: [
        'Your {sun} sensitivity picks up the emotional undercurrent of every room you enter, so protecting a pocket of solitude keeps your compass true.',
        'With {sun} intuition running deep, a half-remembered dream or passing remark carries more diagnostic truth than any loud announcement.',
        'As a {sun} soul, you absorb what others leave unspoken; step back near midday to tell your own weather apart from theirs.',
      ],
    },
    risingLenses: {
      Cardinal: [
        'Your {rising} rising pushes you to initiate, and a modest first move after lunch sets a steadier tone for the week.',
        'Seen through a {rising} ascendant, your composure reads as quiet authority even while you are still deciding.',
      ],
      Fixed: [
        'With {rising} rising framing how you meet the world, stubborn loyalty becomes an anchor once you release one outdated expectation.',
        'Your {rising} ascendant keeps you grounded through shifting plans, reminding others that constancy need not feel heavy.',
      ],
      Mutable: [
        'Because {rising} rises in your chart, adaptability is your quiet gift—bend around minor delays and you arrive right on time.',
        'Your {rising} ascendant notices exits and alternate paths early, helping you pivot without bruising anyone’s pride.',
      ],
    },
    closings: [
      'By evening, a smaller circle feels richer than a crowded calendar, leaving you strangely restored.',
      'Trust the quieter option when two invitations compete; it holds the conversation you actually need.',
      'Let the final hour before sleep stay unscheduled so the day can settle into memory cleanly.',
      'Notice who checks in without wanting anything; their timing tells you more than words could.',
    ],
    textures: [
      'Even ordinary errands carry a subtle symmetry today, reminding you that alignment rarely needs fireworks to announce its presence.',
      'Pay close attention to the small shift in your shoulders around mid-afternoon; relief is already pointing toward your better decision.',
      'The hours between noon and dusk reward quiet honesty with yourself before any promise is spoken aloud to anyone else.',
    ],
    cadences: [
      'Give the day room to answer you back.',
      'Nothing true needs to be forced before dusk.',
      'Let stillness finish what effort began.',
    ],
    energies: [
      'Energy: Rising',
      'Energy: Measured',
      'Energy: Luminous',
      'Energy: Contained',
      'Energy: Grounded',
    ],
    bestTimes: [
      'Best Window: Morning Light · 9:15 AM',
      'Best Window: Late Afternoon · 4:30 PM',
      'Best Window: Blue Hour · 6:20 PM',
      'Best Window: Quiet Evening · 8:45 PM',
    ],
  },

  love: {
    headlines: [
      'The unsaid carries weight',
      'Softness without performance',
      'Closer than the words allow',
      'A truce with old defenses',
      'Warmth in the unguarded pause',
      'Desire speaks in lower tones',
    ],
    summaries: [
      'Affection asks for presence over polish, whether you are partnered or simply open.',
      'A small, honest admission clears more air than an hour of careful diplomacy.',
      'Notice who softens when you drop the need to seem effortlessly composed.',
      'Intimacy deepens today in the unscripted spaces between practical plans.',
      'Tenderness looks ordinary from the outside, yet leaves a lasting mark.',
    ],
    openings: [
      'In matters of love and partnership, today strips away theatrical gesture and asks what remains when nobody is keeping score.',
      'Romantic weather favors unhurried eye contact and sentences left unfinished until the other person has space to step inside them.',
      'Whether you share a kitchen or live across the city from someone on your mind, emotional honesty travels best without armor today.',
      'Affection is less about grand declarations right now than about noticing the small fatigue someone tries to hide behind competence.',
      'Desire feels quieter and more discerning today, drawn toward steadiness, humor, and the relief of not having to translate yourself.',
    ],
    byElement: {
      Fire: [
        'Your {sun} warmth can overwhelm a hesitant partner if you rush ahead; slow your cadence until curiosity and tenderness share the same breath.',
        'As {sun}, you love cleanly and fiercely, yet letting someone else set the tempo tonight brings an intimacy you could not have scripted.',
        'With {sun} passion near the surface, choose curiosity over certainty if a minor misunderstanding flickers across the evening.',
      ],
      Earth: [
        'Your {sun} devotion shows through reliability and touch, though naming what you feel aloud gives your partner the reassurance action alone hides.',
        'As a {sun} heart, you build trust inch by inch; one unguarded compliment today melts a reserve that lingered all week.',
        'With {sun} steadiness guiding you, shared routines turn unexpectedly tender when you linger five minutes longer than planned.',
      ],
      Air: [
        'Your {sun} tendency to analyze feelings from three paces back softens once you let a simple question sit unanswered beside you.',
        'As {sun}, you bond through conversation, yet the truest connection today arrives when you stop editing your reply and simply listen.',
        'With {sun} wit lighting the room, remember that playfulness opens the door while vulnerability is what makes someone stay.',
      ],
      Water: [
        'Your {sun} heart remembers every tone shift, so check gently before assuming distance means anything larger than ordinary tiredness.',
        'As a {sun} romantic, you sense unspoken longing immediately; offer warmth without absorbing another person’s unresolved mood.',
        'With {sun} depth leading the way, an old tenderness resurfaces in a healthier form, reminding you how far you have grown.',
      ],
    },
    risingLenses: {
      Cardinal: [
        'Your {rising} rising encourages the first reach—send the message or suggest the walk without waiting for a formal sign.',
        'Through your {rising} ascendant, directness reads as care when spoken softly and without an ultimatum.',
      ],
      Fixed: [
        'With {rising} rising, loyalty runs deep; release a quiet score you have been keeping and watch the air clear.',
        'Your {rising} ascendant craves permanence, making tonight ideal for affirming what still feels unmistakably mutual.',
      ],
      Mutable: [
        'Guided by {rising} rising, humor defuses tension before it hardens, leaving room for honesty without heaviness.',
        'Your {rising} ascendant adapts quickly to changing moods, helping you meet someone halfway with genuine grace.',
      ],
    },
    closings: [
      'If single, a fleeting exchange with someone observant lingers longer than you expect.',
      'In close partnership, letting a minor annoyance pass unopened leaves space for real closeness tonight.',
      'Say the simple true thing before the evening closes; you will be met with more warmth than doubt.',
      'Shared silence tonight feels easy rather than tense, confirming more than speech ever could.',
    ],
    textures: [
      'What softens the distance between two people today is never perfection, only the willingness to stay present through an awkward beat.',
      'Notice how quickly defenses dissolve when you speak from what you hope for rather than what you are guarding against.',
      'Even a brief, unpolished check-in carries more resonance than a carefully rehearsed speech delivered two days too late.',
    ],
    cadences: [
      'Gentleness travels farther than certainty.',
      'Let affection remain uncomplicated tonight.',
      'Stay close to what feels mutual and unforced.',
    ],
    energies: [
      'Energy: Magnetic',
      'Energy: Tender',
      'Energy: Unhurried',
      'Energy: Open',
      'Energy: Resonant',
    ],
    bestTimes: [
      'Best Window: Dusk · 6:05 PM',
      'Best Window: Dinner Hour · 7:40 PM',
      'Best Window: Late Evening · 9:30 PM',
      'Best Window: Mid-Afternoon · 3:15 PM',
    ],
  },

  friends: {
    headlines: [
      'Easy company, honest echoes',
      'Who knows your older self',
      'A thread picked back up',
      'Laughter without the performance',
      'Signal inside casual chatter',
      'The relief of familiar shorthand',
    ],
    summaries: [
      'A brief check-in with the right friend restores perspective faster than solitary overthinking.',
      'Social energy favors one real conversation over a room full of small talk.',
      'Someone in your circle reflects back a truth you have been too close to see.',
      'Old shorthand makes today feel lighter, especially if recent days ran solitary.',
      'Choose company that asks nothing of your armor.',
    ],
    openings: [
      'Friendship today feels less like a social obligation and more like stepping onto solid ground after walking on gravel all morning.',
      'Among friends, the best moments arrive unannounced—a stray voice note, an inside joke, or an invitation that asks zero preparation.',
      'Your social radar is finely tuned today, distinguishing immediately between people who drain your attention and those who quietly return it.',
      'A casual exchange with someone who knew you before your current ambitions could remind you of a part of yourself worth keeping.',
      'Group plans hold less appeal than a single unhurried conversation where nobody checks the clock or curates the story.',
    ],
    byElement: {
      Fire: [
        'Your {sun} enthusiasm rallies people effortlessly, though asking one genuine question before sharing your own news makes the bond feel twice as mutual.',
        'As {sun}, your candor is refreshing when softened by humor; a friend appreciates your directness more than polite hesitation.',
        'With {sun} energy running bright, organize nothing elaborate—an impromptu walk or shared coffee sparks the best exchange.',
      ],
      Earth: [
        'Friends lean on your {sun} steadiness today, yet allowing yourself to admit a small uncertainty invites the care you usually give away.',
        'As a {sun} companion, you show affection through practical presence; sending an article or checking on a detail means more than you realize.',
        'With {sun} discernment active, you recognize which friendship deserves your weekend hours and which obligation can wait.',
      ],
      Air: [
        'Your {sun} curiosity turns an ordinary catch-up into an electric exchange of ideas, sketching possibilities neither of you saw yesterday.',
        'As {sun}, you connect disparate people naturally; introducing two minds or bridging a quiet misunderstanding comes effortlessly today.',
        'With {sun} wit in play, keep one conversation grounded in how you actually feel rather than staying strictly clever.',
      ],
      Water: [
        'Your {sun} empathy reads between a friend’s lines instantly, catching the fatigue beneath their cheerful update before they explain it.',
        'As {sun}, you crave real loyalty over surface chatter, so reach out to the person whose silence never feels awkward.',
        'With {sun} intuition sharpened, a long-overdue message lands on the exact day the other person hoped to hear from you.',
      ],
    },
    risingLenses: {
      Cardinal: [
        'With {rising} rising, you are the one who breaks the inertia and names the time and place.',
        'Your {rising} ascendant makes you easy to confide in when someone needs practical courage.',
      ],
      Fixed: [
        'Through {rising} rising, long-standing friendships feel newly valuable compared with louder, shorter acquaintances.',
        'Your {rising} ascendant holds space patiently, letting a friend talk through a knot without rushing them.',
      ],
      Mutable: [
        'Guided by {rising} rising, spontaneous detours after work lead to the liveliest laugh of the week.',
        'Your {rising} ascendant keeps the mood nimble, welcoming new faces without losing familiar warmth.',
      ],
    },
    closings: [
      'Answer the message sitting in your drafts; the timing is gentler today than tomorrow.',
      'Leave room for an unexpected detour if a trusted friend asks for twenty minutes of your evening.',
      'You leave the conversation lighter than you arrived, reminded that nothing has to be carried alone.',
      'One honest laugh resets the tone of an otherwise demanding stretch.',
    ],
    textures: [
      'A passing remark over coffee or text may quietly unlock an idea you have been turning over privately all month.',
      'The friends who matter most right now are the ones who recognize your quiet seasons without asking you to perform.',
      'Even ten unhurried minutes with someone who speaks your language restores the lightness you thought the week had worn down.',
    ],
    cadences: [
      'Good company requires very little staging.',
      'Keep your circle small and real today.',
      'Shared shorthand does half the work.',
    ],
    energies: [
      'Energy: Buoyant',
      'Energy: Warm',
      'Energy: Candid',
      'Energy: Selective',
      'Energy: Connected',
    ],
    bestTimes: [
      'Best Window: Midday Break · 1:10 PM',
      'Best Window: Early Evening · 5:45 PM',
      'Best Window: Night Walk · 8:20 PM',
      'Best Window: Late Morning · 11:05 AM',
    ],
  },

  family: {
    headlines: [
      'Roots asking for softer hands',
      'Old patterns in new light',
      'Patience across familiar walls',
      'What home remembers quietly',
      'Generosity with clear edges',
      'Stepping outside an old role',
    ],
    summaries: [
      'Family dynamics soften when you respond to the person in front of you rather than the old script.',
      'A small domestic ritual brings unexpected grounding before the afternoon accelerates.',
      'Kindness and clear boundaries belong in the same sentence today.',
      'An inherited habit becomes easier to recognize—and gently set down.',
      'Warmth at home arrives through quiet care rather than fixing everything.',
    ],
    openings: [
      'Within family and home life, today highlights the difference between genuine responsibility and habits you absorbed years ago without noticing.',
      'Domestic air carries a nostalgic hum, drawing your attention toward small comforts—warm light, clean surfaces, and voices that shaped your early instincts.',
      'When speaking with relatives or those who feel like family, notice the exact moment an old defensive script tries to speak for you.',
      'Home feels restorative today if you resist turning every shared conversation into a problem that needs your immediate repair.',
      'A subtle memory or familiar phrase surfaces unexpectedly, offering perspective on why certain boundaries matter so deeply to you now.',
    ],
    byElement: {
      Fire: [
        'Your {sun} instinct to resolve tension swiftly can startle slower tempers at home; pause long enough for everyone else to finish a thought.',
        'As {sun}, you protect the people you love fiercely, yet gentler pacing today prevents a helpful suggestion from landing like criticism.',
        'With {sun} candor close to the surface, lead with warmth first so honest feedback feels safe to receive.',
      ],
      Earth: [
        'Your {sun} care often wears practical clothing—cooking, fixing, organizing—and today those quiet gestures carry deep unspoken affection.',
        'As a {sun} anchor in the family, remember you do not have to absorb every logistical detail to prove you care.',
        'With {sun} patience steadying the afternoon, clearing one neglected corner of your space settles your mind almost immediately.',
      ],
      Air: [
        'Your {sun} habit of keeping family emotions at a polite, conversational distance softens when you ask someone what they truly miss.',
        'As {sun}, you translate easily between differing viewpoints at home, calming friction simply by naming what each side meant.',
        'With {sun} perspective working in your favor, a brief phone call bridges more distance than a long debate ever could.',
      ],
      Water: [
        'Your {sun} loyalty runs through memory and mood; honor your tenderness toward family while keeping clear boundaries around your peace.',
        'As {sun}, you feel ancestral and household undercurrents vividly, making quiet home routines especially healing tonight.',
        'With {sun} empathy guiding you, forgiving an imperfect remark becomes easier once you see the worry underneath it.',
      ],
    },
    risingLenses: {
      Cardinal: [
        'Your {rising} rising makes you the natural organizer—delegate one task instead of carrying the entire household rhythm.',
        'Through {rising} rising, setting a calm boundary early keeps the evening warm and unhurried.',
      ],
      Fixed: [
        'With {rising} rising, traditions feel grounding when chosen deliberately rather than repeated out of sheer duty.',
        'Your {rising} ascendant brings steady calm to someone who feels unmoored by recent changes.',
      ],
      Mutable: [
        'Guided by {rising} rising, shifting plans at home feel painless once you release perfectionism.',
        'Your {rising} ascendant keeps conversations nimble, steering past old sore spots with grace.',
      ],
    },
    closings: [
      'A quiet hour in your own space tonight restores the balance between belonging and independence.',
      'Send a brief note to someone older or younger in your circle; small bridges hold longest.',
      'Let the evening smell like comfort and move slowly, untouched by outside urgency.',
      'Recognize how far you have grown out of an old role without needing to announce it.',
    ],
    textures: [
      'Tenderness toward family grows sturdier when you stop trying to rewrite past conversations and simply meet today’s weather as it is.',
      'Small acts of domestic care—a tidy table, a thoughtful call, a shared meal—quietly mend friction words could never untangle.',
      'You can love where you come from deeply while still choosing which inherited expectations belong in the past.',
    ],
    cadences: [
      'Home settles when nothing is rushed.',
      'Tend the root without losing your own sky.',
      'Warmth and boundaries grow side by side.',
    ],
    energies: [
      'Energy: Restorative',
      'Energy: Anchored',
      'Energy: Reflective',
      'Energy: Protective',
      'Energy: Steady',
    ],
    bestTimes: [
      'Best Window: Early Morning · 8:10 AM',
      'Best Window: Late Afternoon · 5:00 PM',
      'Best Window: Nightfall · 7:50 PM',
      'Best Window: Quiet Hour · 9:10 PM',
    ],
  },

  work: {
    headlines: [
      'Sharp focus in small rooms',
      'Precision over sheer volume',
      'The quiet advantage of preparation',
      'Finishing what others abandoned',
      'Measured ambition, clean execution',
      'Seeing the seam before it splits',
    ],
    summaries: [
      'One deeply finished piece of work outweighs five half-started gestures.',
      'Your judgment is sharpest when you step back from urgency and check the structure.',
      'Colleagues notice calm competence far more than visible busyness today.',
      'A small revision made now saves hours of repair later this month.',
      'Protect your best focus window from scattered meetings.',
    ],
    openings: [
      'In work and creative craft, today rewards surgical focus over noise, inviting you to choose the single task that quietly anchors everything else.',
      'Professional momentum builds through restraint rather than spectacle, as careful preparation puts you two steps ahead of a shifting timeline.',
      'An understated detail in a project or conversation reveals where leverage actually sits, letting you solve the root problem in half the motions.',
      'If the morning arrives crowded with small requests, guard ninety uninterrupted minutes for the work only you can shape properly.',
      'Ambition feels cleaner and less anxious today when measured against quality rather than constant visibility.',
    ],
    byElement: {
      Fire: [
        'Your {sun} drive thrives on bold starts, yet staying twenty minutes longer with the unglamorous middle section turns a rough sketch into real authority.',
        'As {sun}, your conviction rallies a stalled room once you back instinct with two concrete next steps.',
        'With {sun} initiative running high, aim your energy at one worthy obstacle instead of scattering sparks across minor errands.',
      ],
      Earth: [
        'Your {sun} eye for craft and sequence shines today, spotting quiet efficiencies that turn a heavy workload into steady rhythm.',
        'As a {sun} builder, you know lasting reputations rest on follow-through; finishing an overdue deliverable brings immediate relief.',
        'With {sun} pragmatism leading, trust the slower, sturdier method even if someone nearby prefers shortcuts.',
      ],
      Air: [
        'Your {sun} clarity untangles a messy brief in minutes, translating vague ambitions into language everyone around the table can finally act on.',
        'As {sun}, you see connections across disciplines quickly; capture your stray ideas before noon and edit ruthlessly afterward.',
        'With {sun} precision guiding your writing and calls, saying less makes your point land with twice the weight.',
      ],
      Water: [
        'Your {sun} intuition reads the unspoken politics of a meeting before a single slide changes, helping you time your input cleanly.',
        'As {sun}, creative work flows best when protected from constant chatter; trust the subtle hunch about where a project wants to go.',
        'With {sun} sensitivity tuned to nuance, you elevate functional work into something unmistakably human and memorable.',
      ],
    },
    risingLenses: {
      Cardinal: [
        'Your {rising} rising projects decisive calm, making this a strong window to propose direction or claim ownership.',
        'Through {rising} rising, taking the first structured step breaks someone else’s stalemate.',
      ],
      Fixed: [
        'With {rising} rising, sustained concentration becomes your edge while others lose patience mid-afternoon.',
        'Your {rising} ascendant signals reliability, earning quiet trust from people who watch outcomes closely.',
      ],
      Mutable: [
        'Guided by {rising} rising, shifting priorities mid-morning fail to rattle you; you rearrange pieces gracefully.',
        'Your {rising} ascendant spots alternative tools and smarter routes before the deadline tightens.',
      ],
    },
    closings: [
      'Close your tabs deliberately at day’s end so tomorrow’s focus begins unclouded.',
      'Decline one unnecessary commitment to keep room for the work that genuinely matters.',
      'Recognition may arrive quietly rather than loudly, yet its footing is solid.',
      'Leave clear notes for your future self before stepping away.',
    ],
    textures: [
      'The satisfaction you are looking for hides inside clean execution rather than rushing from one half-built draft into the next.',
      'When you trust your own pacing, the noise of other people’s urgency stops dictating how you measure a productive afternoon.',
      'Small refinements made calmly before three o’clock will carry surprising weight when larger decisions come up later this week.',
    ],
    cadences: [
      'Craft speaks louder than pace.',
      'Depth today outlasts speed tomorrow.',
      'Leave clean edges wherever you finish.',
    ],
    energies: [
      'Energy: Focused',
      'Energy: Lucid',
      'Energy: Deliberate',
      'Energy: Incisive',
      'Energy: Formidable',
    ],
    bestTimes: [
      'Best Window: Deep Morning · 10:20 AM',
      'Best Window: Early Afternoon · 2:15 PM',
      'Best Window: Golden Hour · 4:50 PM',
      'Best Window: Quiet Sprint · 11:30 AM',
    ],
  },

  advice: {
    headlines: [
      'Leave room for the quiet turn',
      'Do not hurry the threshold',
      'Small rituals hold the day',
      'Follow what lowers your shoulders',
      'Wait for the second signal',
      'Keep one hour unowned',
    ],
    summaries: [
      'Your lucky moment arrives when you pause long enough to let coincidence catch up.',
      'Subtract one obligation before adding a single new intention.',
      'What feels unforced today is quietly aligned with where you are going.',
      'Attention is your rarest currency; spend it on what grows warmer under scrutiny.',
      'A small shift in timing turns an ordinary errand into a quiet turning point.',
    ],
    openings: [
      'If today carries a single piece of counsel, it is to stop mistaking speed for momentum and notice what steadies your breathing.',
      'Your fortunate turn hides inside an unscheduled ten minutes—an unhurried walk, a second look at a passing thought, or choosing the scenic street.',
      'Nothing essential slips away because you paused to verify how it actually feels in your body before saying yes.',
      'Treat small coincidences gently today: a song overheard twice, an open seat, or a sudden urge to check in with someone quiet.',
      'Let simplicity carry the day’s weight; the cleanest decision is usually the one that requires the least explanation afterward.',
    ],
    byElement: {
      Fire: [
        'For {sun}, fortune answers patience—wait one beat before replying, and your clarity lands with effortless precision.',
        'Your {sun} spirit stays luckiest when paired with ease rather than force, trusting that what belongs to you needs no ambush.',
        'As {sun}, step outside into open air when restlessness peaks; movement clears the static immediately.',
      ],
      Earth: [
        'For {sun}, luck lives inside tactile grounding—warm tea, clean paper, or finishing one small promise you made yourself.',
        'Your {sun} rhythm prospers when you loosen your grip on one rigid outcome and allow a pleasant surprise through the door.',
        'As {sun}, touch something real and unhurried this afternoon to reset your sense of proportion.',
      ],
      Air: [
        'For {sun}, luck arrives through words written down without editing—three honest lines in a notebook clarify an entire week.',
        'Your {sun} mind finds its lucky break the moment you step away from screens and let stray thoughts link on their own.',
        'As {sun}, ask the simple question you hesitated to voice; the answer opens an unexpected path.',
      ],
      Water: [
        'For {sun}, fortune follows your first quiet hunch rather than your third anxious revision.',
        'Your {sun} intuition stays clearest near water, twilight, or music without lyrics—let one of those anchor your afternoon.',
        'As {sun}, protect your mood as carefully as your schedule, and the right timing meets you halfway.',
      ],
    },
    risingLenses: {
      Cardinal: [
        'With {rising} rising, a small brave choice around {luckyWindow} tilts the rest of the evening in your favor.',
        'Your {rising} ascendant turns hesitation into quiet luck the instant you step toward what you already know.',
      ],
      Fixed: [
        'With {rising} rising, staying true to your own tempo near {luckyWindow} brings an unexpected green light.',
        'Your {rising} ascendant attracts steady good timing when you refuse to rush for someone else’s panic.',
      ],
      Mutable: [
        'With {rising} rising, saying yes to a minor detour around {luckyWindow} reveals the day’s brightest surprise.',
        'Your {rising} ascendant catches lucky timing on the fly—keep your afternoon slightly loose.',
      ],
    },
    closings: [
      'Look up once after sunset; the night sky settles whatever felt unfinished.',
      'Pocket the day’s quiet confidence and carry nothing heavier into tomorrow.',
      'End the evening with one small gratitude spoken only to yourself.',
      'Trust the subtle click when timing aligns—no fanfare required.',
    ],
    textures: [
      'Chance favors unhurried eyes today; the small window you leave open between errands is precisely where grace likes to enter.',
      'Keep your attention light enough to notice a helpful coincidence without over-explaining why it arrived at the exact right moment.',
      'When two paths look identical on paper, choose the one that leaves your breath unhurried and your curiosity intact.',
    ],
    cadences: [
      'Lucky timing rarely announces itself twice.',
      'Notice what arrives without struggle.',
      'Keep your eyes open near dusk.',
    ],
    energies: [
      'Energy: Serene',
      'Energy: Aligned',
      'Energy: Attentive',
      'Energy: Quietly Lucky',
      'Energy: Clear',
    ],
    bestTimes: [
      'Lucky Moment: 3:18 PM · A quiet doorway',
      'Lucky Moment: 5:42 PM · An unscheduled detour',
      'Lucky Moment: 11:11 AM · First clear thought',
      'Lucky Moment: 7:24 PM · Dusk light on glass',
    ],
    luckyWindows: [
      'mid-afternoon',
      'the turn toward dusk',
      'late morning',
      'early evening',
    ],
  },
};
