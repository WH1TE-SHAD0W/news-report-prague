// Every word and number on the page. Each statement has its standing (confirmed, reported, not known yet) and its sources.

/** How sure a statement is. Each has its own mark on the page. */
export type Standing = 'confirmed' | 'reported' | 'estimate' | 'unknown' | 'quote';
export const STANDING: Record<Standing, string> = { confirmed: 'Confirmed', reported: 'Reported', estimate: 'Estimate', unknown: 'Not known yet', quote: 'Quote' };
/** Read out after the numbers of the sources. */
export const SOURCES_WORD = 'sources';

export const SITE = {
  url: 'https://prague-train-collision.pages.dev',
  title: 'Prague train collision: it left on red · Nicholas Kave',
  description: 'Two trains met head-on in Prague on 17 November 2026 and 46 people were hurt. Scroll through about half a minute, and see what might have stopped it.',
  author: 'Nicholas Kave',
  video: { label: 'Watch the video by Unfold that this story draws on', url: 'https://www.youtube.com/watch?v=faEnel54t_0' },
  modified: '2026-12-31',
};

export const HERO = {
  heading: ['The signal was red.', 'The train left.'],
  deck: 'Prague, 17 November 2026. Two trains collided. 46 people were hurt, nobody died.',
  by: 'By Nicholas Kave',
  scroll: 'Scroll to move time',
  note: 'Drawing, not to scale',
  alt: 'Drawing: platform 7 seen from behind the train; past the red signal the tracks run on to the bridge.',
};

/** About half a minute. `at` is the place on the scroll (see components/scene/shots.js); `still` the picture for a page that doesn't move. */
export const CRASH = {
  heading: 'About half a minute, from 7:19:32',
  beats: [
    { at: 1, clock: 'before', standing: 'confirmed', text: 'A CityElefant waits at platform 7 of Prague Main Station. Its signal is red: do not leave.', src: [1], alt: 'Drawing: a white double-deck train stands at the platform; ahead of it a signal shows red.', labels: ['a'] },
    { at: 2, clock: '7:19:32', standing: 'confirmed', text: 'It starts to move, past the red signal.', src: [1, 9], alt: 'Drawing: the front of the train passes the red signal. The track behind the signal turns red under it.', labels: [] },
    { at: 3, clock: '7:19', standing: 'confirmed', text: 'A red signal is only a light. The old safety system here checks that the driver is awake. It does not brake for red.', src: [5, 9], alt: 'Drawing: close to the red signal, the train slides by behind it.', labels: [] },
    { at: 4, clock: '7:19', standing: 'confirmed', text: 'It forces its way through the points, where two tracks join, and damages them. Next: the viaduct.', src: [11], alt: 'Drawing: seen from the front, the train rolls over the place where two tracks join, marked with a red ring.', labels: ['points'] },
    { at: 5, clock: '7:19', standing: 'confirmed', text: 'Coming the other way, through the Vítkov tunnels: a RegioFox from Mladá Boleslav.', src: [1, 3], alt: 'Drawing: from above, a second train comes round the curve towards the first one.', labels: ['a', 'b'] },
    { at: 6, clock: '7:19', standing: 'reported', text: 'The curve hides the CityElefant. From the RegioFox it can be seen only at the last moment.', src: [10, 12], alt: 'Drawing: a dashed line runs from the second train towards the first and ends at a house inside the curve. The house is a stand-in; reports name only the curve.', labels: ['sight', 'house'] },
    { at: 7, clock: '7:19', standing: 'confirmed', text: 'Dispatch sends a stop by radio. It brakes every train in range by itself. When exactly is not known.', src: [3, 4], alt: 'Drawing: the two trains on the bridge, a short stretch of track between them.', labels: ['stopA', 'stopB'] },
    { at: 9, clock: 'about 7:20', standing: 'confirmed', text: 'At about 7:20 they still collide, on the bridge above Seifertova Street. Neither train leaves the rails.', src: [3, 20], alt: '', labels: [] },
  ] as { at: number; clock: string; standing: Standing; text: string; src: number[]; alt: string; labels: string[] }[],
  photo: { name: 'bridge', alt: 'Photo: two trains stand front to front on a railway bridge. Below it fire engines and ambulances with blue lights fill the wet street.', caption: 'Prague, 17 November 2026. Photo from the scene', w: 1024, h: 768 },
  labels: { a: 'CityElefant, Os 9409', b: 'RegioFox, Os 9507', points: 'Points', sight: 'Line of sight', house: 'House: a stand-in, not reported', stopA: 'Radio stop', stopB: 'Radio stop' } as Record<string, string>,
};

/** A statement in one of the lists the reader opens. */
export type Note = { standing: Standing; text: string; src: number[] };

export const AFTER = {
  heading: '46 people were hurt. Nobody died.',
  look: { text: 'The same bridge, that morning.', scroll: 'Scroll to look around.', caption: 'Film from the scene, shortened', alt: 'Film: the camera turns from the two crushed fronts along the red and white train to firefighters beside the track; after a cut, over a fence to the street, where ambulances and fire engines wait.' },
  groups: [
    { n: 4, label: 'seriously', note: 'among them both drivers', look: 'serious' },
    { n: 12, label: 'moderately', look: 'moderate' },
    { n: 30, label: 'lightly', look: 'light' },
  ],
  people: '10 ambulance crews and 4 doctors’ crews came. Five hospitals treated the injured. 16 of the 46 were foreigners.',
  src: [3, 15, 23],
  rescue: { region: 'Wide photo of the bridge, scrolls sideways', name: 'rescue', alt: 'Photo: the red and white train on the bridge, rescuers along the railing, orange stretchers standing upright beside them.', caption: 'Prague, 17 November 2026. Photo: Sky News, cropped', w: 1240, h: 278 },
  films: {
    label: 'Two more films, one with a person on a stretcher',
    note: 'Nobody who was hurt can be recognised.',
    items: [
      { name: 'carry', w: 360, h: 640, show: 300, caption: 'Police officers carry a person on a stretcher past the two trains.', label: 'Film from the scene, shortened', alt: 'Film, 4 seconds, with sound: police officers walk past the crushed train fronts and carry an orange stretcher. Legs and straps are in the picture, not the face of the person on it.' },
      { name: 'care', w: 368, h: 396, show: 368, caption: 'Rescuers stand and kneel close together beside the RegioFox.', label: 'Film from the scene, shortened and cropped', alt: 'Film, 3 seconds, with sound: behind a fence, many rescuers in yellow jackets and helmets stand and kneel beside the train. A gold rescue blanket lies between them. The people they treat are not in the picture.' },
    ],
  },
  later: 'Trains ran again by 12:38. The damage: more than 16 million crowns, about 650,000 euros.',
  laterSrc: [20, 21, 23],
  more: {
    label: 'More about that day',
    items: [
      { standing: 'reported', text: 'Witnesses said that people fell out of their seats and that some were bleeding.', src: [14] },
      { standing: 'reported', text: 'A spokesman for the ambulance service said that several of the seriously hurt were at risk of their vital functions failing.', src: [15] },
      { standing: 'confirmed', text: 'Czech Railways apologised to the passengers and explained how to claim for injuries and lost property.', src: [4] },
    ] as Note[],
  },
  quote: { text: 'We can thank God it didn’t hit more tragically.', by: 'Ivan Bednárik, transport minister', src: [3] },
};

/** One choice. `steps` say what is happening from a point in time on (0..1); the last word, `text`, comes at `shows`. */
export type Option = { id: 'was' | 'consent' | 'etcs'; name: string; standing: Standing; steps: [number, string][]; shows: number; text: string; src: number[]; alt: string };
export const WHATIF = {
  heading: 'What might have stopped it?',
  etcs: { text: 'ETCS is a system that brakes a train by itself before a red signal.', src: [5] },
  intro: 'Choose one, and watch.',
  legend: 'What is in place',
  time: 'Time',
  from: '7:19:32', to: 'about 7:20',
  play: 'Play', pause: 'Pause',
  options: [
    { id: 'was', name: 'As it was', standing: 'confirmed', steps: [[0, 'The signal is red. The train waits.'], [0.02, 'It leaves. The driver check does not brake.'], [0.55, 'The other train is coming.'], [0.86, 'The radio stop goes out.']], shows: 0.985,
      text: 'Neither the driver check nor the radio stop prevented it.', src: [3, 9], alt: 'Drawing: a red trail from the signal to the bridge, where the two trains stand front to front.' },
    { id: 'consent', name: 'A second person', standing: 'unknown', steps: [[0, 'Someone else must agree before the train leaves.'], [0.1, 'Would the second person have said no? Then it stays.'], [0.5, 'Or would the train have left all the same?']], shows: 0.9,
      text: 'No source says. The rail inspectorate proposes this check; it is not in force.', src: [2, 7], alt: 'Drawing: a person stands on the platform. The train is shown twice, as an outline: once still at the platform, once on the bridge. Which it would have been is not known.' },
    { id: 'etcs', name: 'ETCS', standing: 'reported', steps: [[0, 'ETCS is on the track and on the train.'], [0.02, 'The train starts to move.'], [0.16, 'ETCS brakes it before the red signal.'], [0.5, 'The other train comes in.']], shows: 0.9,
      text: 'With ETCS, the crash would almost certainly not have happened, reports Zdopravy.', src: [7], alt: 'Drawing: with ETCS on the track and on the train, the train stands before the red signal. The other train passes.' },
  ] as Option[],
  labels: { kit: 'ETCS on the track', kitTrain: 'ETCS on the train', person: 'A second person', stay: 'It stays?', leave: 'It leaves?', contact: 'They met here' } as Record<string, string>,
};

export const GAP = {
  heading: 'ETCS ends before the main station',
  here: { name: 'liben', alt: 'Photo: a blue and white train at the platforms of Praha-Libeň.', title: 'Praha-Libeň', text: 'ETCS ends here.', caption: 'Another day', w: 1024, h: 618 },
  there: { name: 'station', alt: 'Photo: the empty platforms and glass hall of Prague Main Station.', title: 'Main station', text: 'Planned for 2029. This train, unit 471.011, had none on board either.', caption: 'Another day', w: 1280, h: 773 },
  src: [5, 9],
};

export const FIELD = {
  heading: '177 times in 2025, a train passed a stop signal',
  beats: [
    { at: 1, standing: 'confirmed', text: 'Without permission, about once every two days.', src: [17], alt: 'Drawing: a field of 177 signals, all red.' },
    { at: 2, standing: 'confirmed', text: '70 of them at departure, as in Prague.', src: [2], alt: 'Drawing: 70 of the signals stay red in front; the other 107 stand dark behind them.' },
    { at: 3, standing: 'confirmed', text: 'On lines run purely under ETCS: none.', src: [16], alt: 'Drawing: two empty tracks with ETCS plates between the rails and no red signal.' },
  ] as { at: number; standing: Standing; text: string; src: number[]; alt: string }[],
};

export const EARLIER = {
  heading: 'Five earlier crashes in Czechia, the same gap',
  text: 'In each, ETCS was missing or not yet active. For Vinohrady and the approach to Prague, we know no source for that.',
  standing: 'reported' as Standing, src: [33, 34, 35, 36, 37],
  rows: [
    { date: '4 Aug 2021', iso: '2021-08-04', place: 'Milavče', result: '3 killed', note: 'about 77 km/h', src: [36, 37] },
    { date: '24 May 2024', iso: '2024-05-24', place: 'Prague Vinohrady', result: '3 hurt', note: 'damage 100 million crowns', src: [] },
    { date: '5 Jun 2024', iso: '2024-06-05', place: 'Pardubice', result: '4 killed', note: '', src: [35] },
    { date: '18 Sep 2024', iso: '2024-09-18', place: 'Approach to Prague', result: '35 hurt', note: '', src: [] },
    { date: '20 Nov 2025', iso: '2025-11-20', place: 'Zliv / Dívčice', result: '40+ hurt', note: '', src: [33, 34] },
  ],
  voices: [
    { standing: 'reported', text: 'After Zliv, an official of the track operator said: with ETCS on that line, it would not have happened.', src: [5] },
    { standing: 'reported', text: 'After Milavče, the minister of the time said: no safety device can prevent all collisions. We know no source for this.', src: [] },
  ] as Note[],
  spain: {
    heading: 'In Spain in 2026: crashes with other causes',
    text: 'They prove nothing about ETCS.',
    opinion: 'Nicholas Kave’s own conclusion from Toledo: protection is not infallible.',
    rows: [
      { date: '28 Oct 2026', what: 'Toledo', result: 'dozens killed', note: 'A high-speed line. The signalling computer had failed. A train hit another from behind under manual clearance.', src: [28, 21, 29] },
      { date: '18 Jan 2026', what: 'Adamuz', result: '', note: 'Train derailments', src: [30] },
      { date: '2026', what: 'Gelida', result: '', note: 'Train derailment', src: [31] },
      { date: '4 Nov 2026', what: 'Runaway wagons', result: '', note: 'They hit a Renfe train.', src: [32] },
    ],
  },
  more: {
    label: 'More about red signals',
    items: [
      { standing: 'confirmed', text: 'In 2024, trains passed a stop signal 178 times, one more than in 2025.', src: [17] },
      { standing: 'confirmed', text: 'The rail inspectorate counts almost 600 stop signals passed at departure over the decades.', src: [2, 7] },
      { standing: 'reported', text: 'The minister said that the government’s rail safety commission had dealt with this exact problem the week before.', src: [19] },
      { standing: 'confirmed', text: 'Units of the type that left platform 7 leave service in 2029.', src: [4] },
    ] as Note[],
  },
  head: ['Date', 'Place', 'People'],
};

export const OPEN = {
  heading: 'Why the train left is not known',
  text: 'Human error or a technical fault: police and the rail inspectorate are looking into it. Findings are expected within months.',
  alt: 'Drawing: platform 7 again. The signal is red; the train beside it is only an outline.',
  tests: 'Both drivers tested negative for alcohol.',
  src: [2, 3, 24],
};

export const FOOTER = {
  heading: 'Background',
  note: 'The story ends here. What follows is for those who want to know more.',
  groups: { crash: 'That day', signals: 'Red signals and ETCS', others: 'Other crashes', place: 'The place', page: 'This page' },
  goal: { label: 'The country’s goal for ETCS', text: 'The goal for this decade was cut, because of cost.', from: 4800, to: 730, fromLabel: '4,800 km', toLabel: 'about 730 km', standing: 'reported' as Standing, src: [18] },
  history: { label: 'The station and the tracks', station: 'Prague Main Station opened in 1871. Its Art Nouveau building is from 1901 to 1909, by Josef Fanta.', src: [39] },
  textLabel: 'The story as plain text',
  sourcesLabel: 'All sources',
  sourcesNote: 'Sources without a link were quoted in the video by Unfold.',
  drawingLabel: 'How the drawing was made',
  drawing: [
    'The place follows aerial views and the trains follow photographs. The order of events is as officials gave it. Distances, speeds and the seconds after 7:19:32 are not known, so the drawing is not to scale. The house inside the curve is a stand-in for what hid the train: reports name only the curve. One journalist assumes the RegioFox did about 50 km/h.',
    'At the bridge the drawing stands where the photographer stood, so that the photo can take its place.',
  ],
  place: { name: 'place', alt: 'Aerial view: tracks run from the main station over a bridge and curve towards Vítkov hill.', caption: 'The place on Google Earth, not the event. The New Connection, the viaducts and tunnels between the main station and Libeň, was completed in 2008.', src: [40, 41], w: 1130, h: 610 },
  points: { name: 'points', alt: 'Aerial view: where the platforms end, many tracks come together over points and curve away behind houses. A blue train stands on one of them.', caption: 'Where the platforms end: the points and the curve. Google Earth, not the event; the train has nothing to do with it.', w: 1390, h: 611 },
  credit: 'By Nicholas Kave, drawing on a video by Unfold. Sky News photos: © Sky News. The photographers of the other pictures from the scene are not known to us.',
  toolsLabel: 'Made with',
  tools: [
    { name: 'Google Earth', url: 'https://earth.google.com/' }, { name: 'Google AI Studio', url: 'https://aistudio.google.com/' }, { name: 'Google Stitch', url: 'https://stitch.google.com/' },
    { name: 'Gemini', url: 'https://gemini.google.com/' }, { name: 'Claude', url: 'https://claude.ai/' },
  ],
};

/** The whole story in ordinary sentences, for those who want to read it and for machines. */
export const SUMMARY = [
  'On the morning of 17 November 2026 two passenger trains collided head-on in Prague. 46 people were hurt, four of them seriously, and nobody died.',
  'At 7:19:32 a CityElefant, train Os 9409, left platform 7 of Prague Main Station although its signal was red. It damaged a set of points and reached the Žižkov viaduct, where the RegioFox Os 9507 from Mladá Boleslav was coming the other way. A radio general stop did not prevent the collision at about 7:20, above Seifertova Street.',
  'ETCS, which brakes a train before a red signal, ends at Praha-Libeň and is planned for the main station in 2029. Czech trains passed 178 stop signals without permission in 2024 and 177 in 2025. Why this train left is still under investigation.',
];

/** What the summary leaves out, in the same plain words: under it on the page, and in llms.txt. */
export const SUMMARY_MORE = [
  'The train that left was unit 471.011 and had no ETCS on board. An older system, LS, checks that the driver is awake; it does not brake for a red signal. According to media reports the curve hid the CityElefant from the RegioFox until the last moment. The exact second of the collision, the distances and the speeds are not known; one journalist assumed about 50 km/h for the RegioFox. Both drivers were among the seriously hurt and tested negative for alcohol.',
  'Of the 46 people hurt, 4 were hurt seriously, 12 moderately and 30 lightly; 16 were foreigners. 10 ambulance crews and 4 doctors’ crews came, and five hospitals treated the injured. Trains ran again by 12:38. The damage is more than 16 million crowns, about 650,000 euros. Czech Railways apologised and explained how to claim for injuries and lost property.',
  '70 of the 177 stop signals in 2025 were passed at departure, and almost 600 over the decades. On lines run purely under ETCS there were none in 2025. The inspectorate has proposed that a second person must agree before a departure; the rule is not in force. Zdopravy reports that with ETCS this crash would almost certainly not have happened. After the crash near Zliv in 2025 an official of the track operator said that it would not have happened with ETCS on that line; after the one at Milavče in 2021 the minister of the time said that no safety device can prevent all collisions; no source is known for this.',
  'Crashes in Spain in 2026 had other causes and prove nothing about ETCS. At Toledo, on a high-speed line, dozens were killed on 28 October 2026: the signalling computer had failed, and a train hit another from behind under manual clearance. Reports from Spain in 2026 also name derailments at Adamuz (18 January) and Gelida, and runaway wagons that hit a Renfe train in November.',
];

export const NOT_FOUND = { title: 'Page not found', text: 'There is only one page here: the story of the Prague train collision.', link: 'Go to the story' };

export type Source = { n: number; who: string; when: string; what: string; kind: 'official' | 'media'; url?: string };
export const SOURCE_KINDS = { official: 'Officials', media: 'Media' } as const;
/** `n` is the address of a source (#source-N), as on the first version of the page: old links still land. Readers see `sourceNumber`. */
export const SOURCES: Source[] = [
  { n: 1, who: 'Station webcam', when: '17 Nov 2026', what: 'Live footage of platform 7: the departure signal at red, Os 9409 starting to move at 7:19:32. Held by the inspectorate.', kind: 'official' },
  { n: 2, who: 'Rail Safety Inspectorate', when: '2025–2026', what: 'The investigation; 70 stop signals passed at departure in 2025, almost 600 over the decades; the proposed check before departure.', kind: 'official' },
  { n: 3, who: 'Transport Ministry, minister Ivan Bednárik', when: '17 Nov 2026', what: 'The radio general stop, the quote on this page, findings expected within months.', kind: 'official' },
  { n: 4, who: 'Czech Railways (České dráhy)', when: '17 Nov 2026', what: 'Statements by the head of Czech Railways: the general stop, the apology, claims for injuries and lost property, units of this type in service until 2029.', kind: 'official' },
  { n: 5, who: 'Správa železnic, the track operator', when: '2025–2029', what: 'ETCS ends at Praha-Libeň; the main station is planned for 2029. Its statement after Zliv / Dívčice.', kind: 'official' },
  { n: 6, who: 'ČT24', when: 'Nov 2026', what: 'Statements after the safety commission met. In Czech.', kind: 'media', url: 'https://ct24.ceskatelevize.cz/clanek/domaci/vyjadreni-po-jednani-bezpecnostni-komise-ke-srazce-vlaku-v-praze-379783' },
  { n: 7, who: 'Zdopravy.cz', when: 'Nov 2026', what: 'Reporting on ETCS, on the proposed check before departure and on signals passed over the decades.', kind: 'media' },
  { n: 9, who: 'Hospodářské noviny', when: '17 Nov 2026', what: 'The webcam time, the missing ETCS on board, the plan for 2029.', kind: 'media' },
  { n: 10, who: 'Novinky.cz', when: '17 Nov 2026', what: 'The curve kept the train out of the other driver’s sight until late.', kind: 'media' },
  { n: 11, who: 'Accident report, quoted by Hospodářské noviny', when: '17 Nov 2026', what: 'The train forced its way through a set of points, damaged them and went out onto the viaduct.', kind: 'official' },
  { n: 12, who: 'PrahaIN', when: '17 Nov 2026', what: 'The RegioFox driver saw the other train only at the last moment.', kind: 'media' },
  { n: 13, who: 'A railway journalist, on X', when: '17 Nov 2026', what: 'Shared the webcam clip; assumes about 50 km/h for the RegioFox.', kind: 'media' },
  { n: 14, who: 'TV Nova', when: '17 Nov 2026', what: 'What witnesses said.', kind: 'media' },
  { n: 15, who: 'Prague Ambulance Service', when: '17 Nov 2026', what: 'The number of people hurt and how badly; the crews sent; its spokesman on the seriously hurt.', kind: 'official' },
  { n: 16, who: 'National Audit Office', when: '2025', what: 'No stop signal passed in 2025 on lines run purely under ETCS.', kind: 'official' },
  { n: 17, who: 'Rail authority', when: '2024–2025', what: '178 stop signals passed without permission in 2024, 177 in 2025.', kind: 'official' },
  { n: 18, who: 'Railtech', when: '', what: 'The national ETCS target cut from 4,800 km to about 730 km because of cost.', kind: 'media' },
  { n: 19, who: 'Ekonomický deník', when: '17 Nov 2026', what: 'The minister on the rail safety commission, which had dealt with this problem the week before.', kind: 'media' },
  { n: 20, who: 'Sky News', when: '17 Nov 2026', what: '46 people hurt; photographs from the bridge.', kind: 'media', url: 'https://news.sky.com/story/prague-train-crash-leaves-46-people-injured-13613217' },
  { n: 21, who: 'Euro Weekly News', when: '17 Nov 2026', what: '46 people hurt in Prague; recent rail accidents in Spain and across Europe.', kind: 'media', url: 'https://euroweeklynews.com/2026/11/17/spain-is-not-the-only-country-suffering-train-accidents-as-prague-collision-injures-46/' },
  { n: 22, who: 'Radio Prague International', when: 'Nov 2026', what: 'The minister’s remarks, in English.', kind: 'media', url: 'https://english.radio.cz/minister-bednarik-says-human-error-likely-cause-prague-train-collision-8902883' },
  { n: 23, who: 'Expats.cz', when: '17 Nov 2026', what: '46 people hurt, 16 of them foreigners; trains running again.', kind: 'media', url: 'https://www.expats.cz/czech-news/article/prague-train-crash-injures-46-including-16-foreigners-services-restored' },
  { n: 24, who: 'Expats.cz', when: 'Nov 2026', what: 'The police investigation.', kind: 'media', url: 'https://www.expats.cz/czech-news/article/prague-train-crash-police-investigate-suspected-negligence-after-46-injured' },
  { n: 25, who: 'Noviny kraje', when: '18 Nov 2026', what: 'Regional report. In Czech.', kind: 'media', url: 'https://www.novinykraje.cz/2026/11/18/u-prazskeho-hlavniho-nadrazi-se-srazily-dva-osobni-vlaky-zranilo-se-46-lidi' },
  { n: 26, who: 'AOL News', when: 'Nov 2026', what: 'News agency report.', kind: 'media', url: 'https://www.aol.com/articles/dozens-injured-trains-collide-head-114813000.html' },
  { n: 27, who: 'Post on X', when: 'Nov 2026', what: 'A post about the coverage and footage of the collision.', kind: 'media', url: 'https://twitter.com/i/status/2122582646341370310' },
  { n: 28, who: 'Wikipedia', when: '28 Oct 2026', what: 'The Toledo collision, Spain.', kind: 'media', url: 'https://en.wikipedia.org/wiki/2026_Toledo_train_collision' },
  { n: 29, who: 'ABC News', when: '28 Oct 2026', what: 'The Toledo collision, on a high-speed line. Its address still gives the first count of people killed.', kind: 'media', url: 'https://abcnews.com/International/10-killed-train-collision-high-speed-line-spain/story?id=137633323' },
  { n: 30, who: 'Wikipedia', when: '18 Jan 2026', what: 'The Adamuz derailments, Spain.', kind: 'media', url: 'https://en.wikipedia.org/wiki/2026_Adamuz_train_derailments' },
  { n: 31, who: 'Wikipedia', when: '2026', what: 'The Gelida derailment, Spain.', kind: 'media', url: 'https://en.wikipedia.org/wiki/2026_Gelida_train_derailment' },
  { n: 32, who: 'Euro Weekly News', when: '4 Nov 2026', what: 'Runaway wagons hit a Renfe train in Spain.', kind: 'media', url: 'https://euroweeklynews.com/2026/11/04/another-rail-scare-in-spain-as-three-runaway-wagons-crash-into-renfe-train/' },
  { n: 33, who: 'Wikipedia', when: '20 Nov 2025', what: 'The Zliv / Dívčice collision.', kind: 'media', url: 'https://en.wikipedia.org/wiki/2025_D%C3%ADv%C4%8Dice_train_collision' },
  { n: 34, who: 'Euronews', when: '20 Nov 2025', what: 'The Zliv / Dívčice collision.', kind: 'media', url: 'https://www.euronews.com/2025/11/20/dozens-injured-after-two-trains-collide-in-czech-republic' },
  { n: 35, who: 'Gulf News', when: 'Jun 2024', what: 'The Pardubice collision.', kind: 'media', url: 'https://gulfnews.com/amp/world/europe/four-dead-over-20-injured-in-czech-train-crash-1.102985463' },
  { n: 36, who: 'Wikipedia', when: '4 Aug 2021', what: 'The Milavče collision.', kind: 'media', url: 'https://en.wikipedia.org/wiki/Milav%C4%8De_train_crash' },
  { n: 37, who: 'The Irish Times', when: '4 Aug 2021', what: 'The Milavče collision.', kind: 'media', url: 'https://www.irishtimes.com/news/world/europe/three-killed-and-seven-seriously-injured-in-czech-republic-train-crash-1.4638686' },
  { n: 39, who: 'Prague City Tourism', when: '', what: 'The main station: opened in 1871, the present building from 1901 to 1909 by Josef Fanta.', kind: 'official', url: 'https://prague.eu/en/objevujte/prague-main-railway-station-praha-hlavni-nadrazi/' },
  { n: 40, who: 'Structurae', when: '', what: 'The New Connection, completed in 2008.', kind: 'media', url: 'https://structurae.net/structures/prague-rail-connection' },
  { n: 41, who: 'Wikipedia', when: '', what: 'Nové spojení, the New Connection.', kind: 'media', url: 'https://en.wikipedia.org/wiki/Nov%C3%A9_spojen%C3%AD' },
];

/** The number a reader sees: the place in the list, officials first. */
const ORDER = (['official', 'media'] as const).flatMap((kind) => SOURCES.filter((s) => s.kind === kind)).map((s) => s.n);
export const sourceNumber = (n: number) => ORDER.indexOf(n) + 1;
