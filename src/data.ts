export type Series = 'myth' | 'modern-india';

export interface Figure {
  slug: string;
  series: Series;
  number: string;
  name: string;
  subtitle: string;
  era: string;
  motif: string;
  object: string;
  hook: string;
  summary: string;
  designAngle: string;
  afterStory: string;
  drawPrompt: string;
  palette: string[];
  status: 'live' | 'proposed' | 'archive';
  externalUrl?: string;
}

export const modernFigures: Figure[] = [
  {
    slug: 'ramanujan', series: 'modern-india', number: '01', name: 'Ramanujan', subtitle: 'After the slate',
    era: '1887–1920 · Mathematics', motif: 'Slate and elbow', object: 'Slate, chalk, red ink, notebook',
    hook: 'Do not draw a genius. Draw the cost of seeing.',
    summary: 'He left destinations without roads. A century later, other people are still building the roads — into computers, networks, signals and black holes.',
    designAngle: 'Seated triangle, slate rectangle, wiping forearm. The chalk-blackened elbow is part of the pose, not a caption.',
    afterStory: 'The notebooks kept working: a relay of readers he never met carried thousands of results into pi computation, black-hole counting, signal processing and network design.',
    drawPrompt: 'Thumbnail the elbow: veranda timetable, harbour scraps, notebook relay. No face detail until the silhouette reads.',
    palette: ['Slate black', 'Chalk', 'Red ink', 'Marigold', 'Harbour teal', 'Cambridge stone'], status: 'live',
  },
  {
    slug: 'sawai-jai-singh-ii', series: 'modern-india', number: '02', name: 'Sawai Jai Singh II', subtitle: 'The city as calculator',
    era: '1688–1743 · Astronomy & instruments', motif: 'Stone observatory', object: 'Giant masonry instruments',
    hook: 'A king who built instruments so large the sky had to answer precisely.',
    summary: 'Founder of Jaipur and builder of Jantar Mantar observatories, where stairs, arcs and shadows measure time and celestial position at architectural scale.',
    designAngle: 'The figure is small inside his own instrument: a human silhouette crossing a stone sundial whose shadow is the real protagonist.',
    afterStory: 'The observatories still work as public instruments — astronomy you can climb, centuries after the court that built them.',
    drawPrompt: 'Draw one instrument as a character: give the shadow a direction, a speed and an intention.',
    palette: ['Sandstone', 'Shadow blue', 'Lime white', 'Turmeric'], status: 'proposed',
  },
  {
    slug: 'jagadish-chandra-bose', series: 'modern-india', number: '03', name: 'Jagadish Chandra Bose', subtitle: 'Instruments that listen',
    era: '1858–1937 · Plant physiology & wireless', motif: 'Plant pulse and wireless', object: 'Crescograph, coherer, leaf',
    hook: 'He built machines delicate enough to hear a plant respond.',
    summary: 'Physicist and biologist who pioneered radio-wave research and invented instruments to record plant growth and response.',
    designAngle: 'A leaf wired to a needle: the character sheet is half botanical plate, half laboratory instrument.',
    afterStory: 'Wireless communication and plant electrophysiology both carry his fingerprints, long under-credited.',
    drawPrompt: 'Draw a signal travelling from leaf to needle to sky in one continuous line.',
    palette: ['Leaf green', 'Brass', 'Ink black', 'Signal violet'], status: 'proposed',
  },
  {
    slug: 'prafulla-chandra-ray', series: 'modern-india', number: '04', name: 'Prafulla Chandra Ray', subtitle: 'The teacher who built an industry',
    era: '1861–1944 · Chemistry', motif: 'Flask and classroom', object: 'Mercurous nitrite, Bengal Chemicals',
    hook: 'A chemist who treated students and factories as the same experiment: build capacity.',
    summary: 'Founder of Bengal Chemicals, historian of Hindu chemistry, and mentor to a generation of Indian chemists who built laboratories and industries of their own.',
    designAngle: 'Flask in one hand, class register in the other — the silhouette of a founder, not a lone genius.',
    afterStory: 'His students seeded chemistry departments and companies across India; the after-story is an ecosystem.',
    drawPrompt: 'Draw a laboratory bench that slowly becomes a factory skyline, same glassware, larger scale.',
    palette: ['Reagent amber', 'Bottle green', 'Chalk white', 'Iron black'], status: 'proposed',
  },
  {
    slug: 'satyendra-nath-bose', series: 'modern-india', number: '05', name: 'Satyendra Nath Bose', subtitle: 'Counting light, together',
    era: '1894–1974 · Quantum statistics', motif: 'Photons in chorus', object: 'Letter to Einstein, blackboard',
    hook: 'He changed how the universe counts identical particles — bosons carry his name.',
    summary: 'His 1924 paper on Planck’s law, sent to Einstein, founded Bose–Einstein statistics and predicted a new state of matter confirmed decades later.',
    designAngle: 'Many identical figures occupying one state: a crowd drawn as a single silhouette with repeated edges.',
    afterStory: 'Bose–Einstein condensates, lasers and superfluidity all live downstream of one short paper.',
    drawPrompt: 'Draw five identical characters merging into one shared shadow without losing their outlines.',
    palette: ['Photon gold', 'Chalk blue', 'Slate', 'Condensate cyan'], status: 'proposed',
  },
  {
    slug: 'c-v-raman', series: 'modern-india', number: '06', name: 'C. V. Raman', subtitle: 'Why the sea is blue',
    era: '1888–1970 · Light scattering', motif: 'Scattered light', object: 'Prism, spectrometer, sea horizon',
    hook: 'A sea voyage question became a Nobel Prize: light changes colour when it meets matter.',
    summary: 'The Raman effect — inelastic scattering of light — turned spectroscopy into a fingerprinting tool for molecules, from laboratories to planetary rovers.',
    designAngle: 'One beam entering a scene and leaving changed: composition built around a single colour shift.',
    afterStory: 'Raman spectroscopy now identifies materials in medicine, art conservation, security and space exploration.',
    drawPrompt: 'Draw the same object lit by one beam, then by its scattered twin — show what the shift reveals.',
    palette: ['Sea blue', 'Spectral violet', 'Prism white', 'Brass'], status: 'proposed',
  },
  {
    slug: 'kamala-sohonie', series: 'modern-india', number: '07', name: 'Kamala Sohonie', subtitle: 'The door that opened a crack',
    era: '1911–1998 · Biochemistry', motif: 'Neera and nutrition', object: 'Flask of neera, institute bench',
    hook: 'First Indian woman to earn a PhD in a scientific discipline — after being refused entry for being a woman.',
    summary: 'Biochemist who studied proteins in pulses and the nutritional value of neera, working on food for a malnourished country.',
    designAngle: 'A laboratory door as the recurring frame: closed, ajar, then held open for the next figure behind her.',
    afterStory: 'Her career and advocacy widened who could enter Indian science; nutrition research remained her through-line.',
    drawPrompt: 'Draw three doorways, same figure: refused, admitted, holding the door for someone else.',
    palette: ['Palm green', 'Neera gold', 'Lab white', 'Ink maroon'], status: 'proposed',
  },
  {
    slug: 'vikram-sarabhai', series: 'modern-india', number: '08', name: 'Vikram Sarabhai', subtitle: 'Institutions that launch',
    era: '1919–1971 · Space & institutions', motif: 'Rocket and institute', object: 'Sounding rocket, Thumba coastline',
    hook: 'He built the institutions before the rockets — ISRO, IIM Ahmedabad, a space programme for development.',
    summary: 'Physicist and institution-builder who argued space technology should serve communication, weather and education for ordinary people.',
    designAngle: 'A small sounding rocket carried like a banner by a team — the character is the organisation chart made human.',
    afterStory: 'India’s space programme, from Thumba’s first launches to lunar and Mars missions, is his after-story still unfolding.',
    drawPrompt: 'Draw a launch where the ground crew, teachers and farmers are as large in frame as the rocket.',
    palette: ['Launch white', 'Coastal teal', 'Flame orange', 'Night indigo'], status: 'proposed',
  },
];


export const mythFigures: Figure[] = [
  {
    slug: 'prahlada', series: 'myth', number: 'M01', name: 'Prahlada', subtitle: 'After Narasimha',
    era: 'Bhagavata tradition', motif: 'Fire and devotion', object: 'Pillar, flame, folded hands',
    hook: 'The boy who would not burn, ruling after the roar.',
    summary: 'Prahlada survives his father Hiranyakashipu’s attempts to kill him, witnesses Narasimha’s emergence from the pillar, and then must become a king — devotion tested by power rather than persecution.',
    designAngle: 'A child’s stillness inside violent architecture: pillars, fire and a lion-shadow that protects rather than threatens. The crown sits too large; that is the point.',
    afterStory: 'The “after” is kingship without cruelty: Prahlada’s reign and his later role as grandfather of Mahabali turn survival into lineage.',
    drawPrompt: 'Draw the coronation from the child’s height: throne, pillar scar, and one small hand raised to stop a celebration turning vengeful.',
    palette: ['Ember red', 'Antique gold', 'Aged paper', 'Ash grey'], status: 'archive',
  },
  {
    slug: 'ashwatthama', series: 'myth', number: 'M02', name: 'Ashwatthama', subtitle: 'After Kurukshetra',
    era: 'Mahabharata', motif: 'Gem and curse', object: 'Forehead gem, bow, wound',
    hook: 'The gem, the curse, and the long after.',
    summary: 'Drona’s son, born with a gem in his forehead, commits the night massacre after Kurukshetra and is cursed by Krishna to wander with his wound unhealed.',
    designAngle: 'A warrior silhouette slowly becoming a wanderer: armour shed piece by piece, the gem’s absence drawn as a scar of light.',
    afterStory: 'His afterlife is duration itself — immortality as consequence, retold in folk traditions of a still-wandering figure.',
    drawPrompt: 'Draw the same figure at three distances from the battlefield: night raid, curse, centuries later on an empty road.',
    palette: ['Night blue', 'Blood red', 'Dust ochre', 'Gem white'], status: 'archive',
  },
  {
    slug: 'parashurama', series: 'myth', number: 'M03', name: 'Parashurama', subtitle: 'After the axe',
    era: 'Mahabharata and Puranas', motif: 'Axe laid down', object: 'Axe, bow, ascetic cloth',
    hook: 'The axe laid down, the teacher remaining.',
    summary: 'The warrior-sage who repeatedly destroys corrupt Kshatriya power, then becomes guru to Bhishma, Drona and Karna — and must live with what his teaching produces.',
    designAngle: 'Two silhouettes in one body: executioner’s arc and teacher’s stillness, the axe planted like a tree.',
    afterStory: 'His after is mentorship and withdrawal to Mahendra mountain, waiting in tradition as a future guru.',
    drawPrompt: 'Draw a weapon becoming a landmark: axe, stump, sapling, shrine.',
    palette: ['Axe steel', 'Forest green', 'Saffron', 'Stone grey'],
    status: 'archive',
  },
  {
    slug: 'hanuman', series: 'myth', number: 'M04', name: 'Hanuman', subtitle: 'After Rama',
    era: 'Ramayana', motif: 'Service and memory', object: 'Mace, mountain herb, torn chest',
    hook: 'Service after the king is gone.',
    summary: 'After Rama’s reign, Hanuman remains as witness and guardian — the devotee whose story continues wherever the Ramayana is told.',
    designAngle: 'Scale as emotion: tiny messenger, city-sized leap, mountain carried like a lantern.',
    afterStory: 'Tradition keeps him present in the world, listening wherever Rama’s name is sung.',
    drawPrompt: 'Draw devotion as posture, not expression: three sizes of the same bowed figure.',
    palette: ['Sindoor orange', 'Banana green', 'Gold', 'Sky blue'],
    status: 'archive',
  },
  {
    slug: 'mahabali', series: 'myth', number: 'M05', name: 'Mahabali', subtitle: 'After Vamana',
    era: 'Bhagavata and Kerala tradition', motif: 'Exile and return', object: 'Third step, crown, Onam flowers',
    hook: 'The exile king who returns every Onam.',
    summary: 'The generous asura king gives Vamana three steps, loses the three worlds, receives Sutala, and returns each year to his people in Kerala’s Onam.',
    designAngle: 'A king whose crown survives exile: grandeur below the earth, flowers above it.',
    afterStory: 'Living tradition, not only text: Onam is the after-story, celebrated annually.',
    drawPrompt: 'Draw a homecoming where the whole landscape is the welcoming committee.',
    palette: ['Onam yellow', 'Banana leaf', 'Royal purple', 'Earth red'],
    status: 'archive',
  },
  {
    slug: 'markandeya', series: 'myth', number: 'M06', name: 'Markandeya', subtitle: 'After death',
    era: 'Markandeya Purana', motif: 'Boy and noose', object: 'Shiva lingam, Yama’s noose',
    hook: 'The boy who beat death and kept walking.',
    summary: 'Fated to die at sixteen, Markandeya clings to Shiva as Yama’s noose falls, and is granted enduring youth — then becomes a witness across ages.',
    designAngle: 'A boy’s silhouette against cosmic scale: noose, flood and banyan leaf.',
    afterStory: 'He survives dissolution itself in tradition, carrying memory between worlds.',
    drawPrompt: 'Draw a small figure holding one fixed point while the world floods around it.',
    palette: ['Flood teal', 'Shiva ash', 'Marigold', 'Night black'],
    status: 'archive',
  },
  {
    slug: 'jambavan', series: 'myth', number: 'M07', name: 'Jambavan', subtitle: 'After Rama',
    era: 'Ramayana to Bhagavata', motif: 'Ancient witness', object: 'Bear form, Syamantaka jewel',
    hook: 'The ancient witness across ages.',
    summary: 'Born from Brahma’s yawn, present at the churning of the ocean, counsellor in Rama’s war, awakener of Hanuman’s memory, later fighting Krishna over the Syamantaka jewel.',
    designAngle: 'Age as texture: a bear-king whose fur carries eras, eyes that have seen the ocean churned.',
    afterStory: 'He bridges yugas, proving a supporting character can outlast every protagonist.',
    drawPrompt: 'Draw one witness in four eras, changing only the light and the objects at his feet.',
    palette: ['Bear brown', 'Ocean foam', 'Jewel red', 'Old gold'],
    status: 'archive',
  },
  {
    slug: 'nachiketa', series: 'myth', number: 'M08', name: 'Nachiketa', subtitle: 'After Yama',
    era: 'Katha Upanishad', motif: 'Three questions', object: 'Worthless cows, fire altar',
    hook: 'The boy who asked Death three questions.',
    summary: 'Sent to Yama by his father’s rash words, Nachiketa waits three nights and refuses every substitute gift, asking instead what lies beyond death.',
    designAngle: 'A boy at a door too large for him; three nights drawn as three shades of waiting.',
    afterStory: 'He returns home carrying the Nachiketa fire — the after is a life lived knowing the answer.',
    drawPrompt: 'Draw a threshold scene: door, boy, and everything Death offers instead of the truth.',
    palette: ['Death-door black', 'Fire orange', 'Cow white', 'Dawn rose'],
    status: 'archive',
  },
  {
    slug: 'parikshit', series: 'myth', number: 'M09', name: 'Parikshit', subtitle: 'After the curse',
    era: 'Mahabharata and Bhagavata', motif: 'Seven-day countdown', object: 'Dead snake, riverbank, listening seat',
    hook: 'Seven days, one listening king.',
    summary: 'Cursed to die by snakebite in seven days, Parikshit abdicates and spends his last week on the Ganga listening to Shuka narrate the Bhagavata.',
    designAngle: 'A countdown made visible: seven suns, a river, a king becoming an audience.',
    afterStory: 'His son Janamejaya’s snake sacrifice continues the story; listening itself becomes the heroic act.',
    drawPrompt: 'Draw seven panels, same riverbank, light changing, listener stiller each day.',
    palette: ['Ganga green', 'Curse black', 'Dawn gold', 'Snake scale'],
    status: 'archive',
  },
];

export const alternates = [
  'Meghnad Saha', 'Homi Bhabha', 'Anna Mani', 'E. K. Janaki Ammal',
  'G. N. Ramachandran', 'Asima Chatterjee', 'Subrahmanyan Chandrasekhar', 'A. P. J. Abdul Kalam',
];

export const allFigures = [...modernFigures, ...mythFigures];
