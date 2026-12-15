import type { StaticImageData } from 'next/image';

export type MediaImage = string | StaticImageData;

export const EDITORIAL_IMAGES = {
  // Real Prague / Czech railway visuals provided by user
  bridgeWideEmergency: '/assets/aistudio/image_a0144b07.png',
  crashCloseUp: '/assets/aistudio/skynews-prague-crash_7408695_ea0f42d2.webp',
  bridgeTrainsSide: '/assets/aistudio/skynews-prague-train_7408693_a0838e38.webp',
  stretcherUnderBridge: '/assets/aistudio/skynews-train-prague_7408691_00efb5d1.webp',
  cabRedSignal: '/assets/aistudio/image_86a7b8f6.png',
  pragueMainStation: '/assets/aistudio/image_99f4a42f.png',
  prahaLibenStation: '/assets/aistudio/image_caba749a.png',
  aerialViaductVitkov: '/assets/aistudio/image_58b36378.png',
  aerialStationThroat: '/assets/aistudio/image_bbaae84f.png',
  aerialThroatTrains: '/assets/aistudio/image_ecc8cc48.png',
  cityElephantCurve: '/assets/aistudio/image_438dc882.png',
} as const;

export const SCENE_VIDEOS = [
  {
    id: 'clip-scene',
    title: 'Seifertova Viaduct Crash Site',
    caption: 'Crushed CityElefant and RegioFox front ends above Seifertova Street.',
    src: '/assets/aistudio/prague-scene_85081bf5.mp4',
    poster: EDITORIAL_IMAGES.crashCloseUp,
  },
  {
    id: 'clip-rescue',
    title: 'Viaduct Stretcher Evacuation',
    caption: 'Rescue crews evacuating an injured passenger past collided units.',
    src: '/assets/aistudio/prague-rescue_015944e5.mp4',
    poster: EDITORIAL_IMAGES.stretcherUnderBridge,
  },
  {
    id: 'clip-triage',
    title: 'On-Track Triage Beside RegioFox',
    caption: 'Medics and firefighters assisting passengers alongside Os 9507.',
    src: '/assets/aistudio/prague-triage_9a9610bf.mp4',
    poster: EDITORIAL_IMAGES.bridgeWideEmergency,
  },
] as const;

export const SITE_META = {
  title: 'PRAGUE TRAIN COLLISION: The Untold Stories Our Railways · By Nicholas Kave',
  description:
    'A video by ‘Unfold’ based on statements from the Czech Rail Safety Inspectorate, the Transport Ministry, Czech Railways, and infrastructure manager Správa železnic, and on reporting by ČT24, Zdopravy, caesair, and Hospodářské noviny.',
  brandWordmark: 'PRAGUE TRAIN COLLISION',
  ctaLabel: 'Read Timeline',
  ctaHref: '#timeline',
  navLinks: [
    { label: 'Story', href: '#story' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Cause', href: '#cause' },
    { label: 'Comparisons', href: '#comparisons' },
    { label: 'Sources', href: '#sources' },
  ],
};

export interface HeroSlide {
  id: string;
  indexLabel: string;
  label: string;
  headline: string;
  caption: string;
  telemetryNote: string;
  image: MediaImage;
  imageAlt: string;
}

export const HERO_CHROME = {
  extractTitle: 'PRAGUE TRAIN COLLISION · By Nicholas Kave',
  extractDate: '17 Nov · 07:19',
  extractCredit: 'Video by ‘Unfold’',
  extractRightSuffix: 'Press P for parallax',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    indexLabel: '01 / 05',
    label: '17 Nov · Platform 7 · By Nicholas Kave',
    headline: 'Prague Collision',
    caption:
      'Investigation by ‘Unfold’ citing Rail Safety Inspectorate, Transport Ministry, Czech Railways, and Správa železnic.',
    telemetryNote: '07:19 · Red signal',
    image: EDITORIAL_IMAGES.bridgeWideEmergency,
    imageAlt:
      'CityElefant and RegioFox trains stopped nose-to-nose on the viaduct bridge above Seifertova Street with emergency crews below',
  },
  {
    id: 'slide-2',
    indexLabel: '02 / 05',
    label: '07:19:32 · Departure Signal',
    headline: 'Red Signal',
    caption:
      'Webcam footage shows Os 9409 leaving past red at 7:19:32, forcing points onto the viaduct.',
    telemetryNote: 'Os 9409 · Unit 471.011',
    image: EDITORIAL_IMAGES.cabRedSignal,
    imageAlt:
      'View from inside a locomotive cab facing a red signal aspect on the track ahead',
  },
  {
    id: 'slide-3',
    indexLabel: '03 / 05',
    label: 'Dispatch · General Stop',
    headline: 'General Stop',
    caption:
      'Central dispatch issues a general stop radio command, braking every train in range.',
    telemetryNote: 'Os 9507 · RegioFox',
    image: EDITORIAL_IMAGES.bridgeTrainsSide,
    imageAlt:
      'Side view of the collided České dráhy CityElefant and RegioFox units on the railway bridge above Prague',
  },
  {
    id: 'slide-4',
    indexLabel: '04 / 05',
    label: '~07:20 · Seifertova Bridge',
    headline: '46 Injured',
    caption:
      'Head-on crash above Seifertova Street leaves 46 injured, 4 seriously, with zero fatalities.',
    telemetryNote: '4 serious · 12 moderate · 30 light',
    image: EDITORIAL_IMAGES.stretcherUnderBridge,
    imageAlt:
      'Firefighters and paramedics wheeling an injured person on a stretcher beneath the railway bridge at Žižkov',
  },
  {
    id: 'slide-5',
    indexLabel: '05 / 05',
    label: 'ETCS Gap · Main Station',
    headline: 'Missing ETCS',
    caption:
      'ETCS ends at Praha-Libeň; Prague Main Station and unit 471.011 lack coverage until 2029.',
    telemetryNote: 'Main Station ETCS: 2029',
    image: EDITORIAL_IMAGES.prahaLibenStation,
    imageAlt:
      'Praha-Libeň railway station platforms and overhead catenary where ETCS coverage ends',
  },
];

export interface DividerData {
  id: string;
  chapterNumber: string;
  sectionName: string;
  subtitle: string;
  image?: MediaImage;
  imageAlt?: string;
  tone: 'slate' | 'navy';
}

export const SECTION_DIVIDERS: DividerData[] = [
  {
    id: 'div-1',
    chapterNumber: '01',
    sectionName: 'The New Connection',
    subtitle: 'Main Station · U Bulhara',
    image: EDITORIAL_IMAGES.aerialViaductVitkov,
    imageAlt:
      'Aerial view of Prague Main Station tracks, the New Connection viaduct, and Vítkov Hill',
    tone: 'slate',
  },
  {
    id: 'div-2',
    chapterNumber: '02',
    sectionName: '7:19 to 7:20',
    subtitle: 'Os 9409 & Os 9507',
    image: EDITORIAL_IMAGES.crashCloseUp,
    imageAlt:
      'Close-up of the crushed front ends of the CityElefant and RegioFox trains',
    tone: 'navy',
  },
  {
    id: 'div-3',
    chapterNumber: '03',
    sectionName: 'Past Collisions',
    subtitle: 'Czechia & Spain',
    image: EDITORIAL_IMAGES.cityElephantCurve,
    imageAlt:
      'CityElefant double-deck train and rescue crews along a curved Czech railway line',
    tone: 'slate',
  },
];

export interface StorySectionContent {
  kicker: string;
  heading: string;
  metaLeft: string;
  metaRight: string;
  subSections: {
    id: string;
    subheading: string;
    paragraphs: { text: string; sourceRefs?: number[] }[];
  }[];
}

export const STORY_CONTENT: StorySectionContent = {
  kicker: 'Report · By Nicholas Kave',
  heading: 'PRAGUE TRAIN COLLISION: The Untold Stories Our Railways',
  metaLeft: '17 Nov · 07:19',
  metaRight: 'Main Station – U Bulhara',
  subSections: [
    {
      id: 'sub-opening',
      subheading: 'Platform 7 to U Bulhara',
      paragraphs: [
        {
          text: "At 7:19 on 17th November, webcam footage catches CityElefant Os 9409 (471.011) at Prague Main Station platform 7 departing past red at 7:19:32, forcing points onto the Žižkov viaduct.",
          sourceRefs: [1, 9, 11],
        },
        {
          text: "Inbound through Vítkov tunnels comes RegioFox Os 9507 from Mladá Boleslav, hidden around the curve until the last moment. Dispatch triggers a general stop command, yet both units collide head-on at 7:20 above Seifertova Street (~50 km/h est.).",
          sourceRefs: [3, 10, 12, 13],
        },
        {
          text: "Neither train derails; 46 people are injured—4 seriously (including both alcohol-negative drivers), 12 moderately, 30 lightly, with 16 foreigners—across five hospitals, and nobody dies. Traffic resumes at 12:38; damage tops 16M crowns (€650,000).",
          sourceRefs: [14, 15, 20, 21],
        },
      ],
    },
    {
      id: 'sub-ls-etcs',
      subheading: 'LS Vigilance & Missing ETCS',
      paragraphs: [
        {
          text: "Legacy LS checks driver alertness without supervising braking, whereas pure-ETCS lines recorded zero signal passings in 2025. Yet ETCS ends at Praha-Libeň; the main station and 471.011 await 2029.",
          sourceRefs: [3, 5, 7, 9, 16],
        },
        {
          text: "Amid 178 signal passings in 2024 and 177 in 2025—70 at departures without crew checks—CEO lenker hamplevar apologised as police and inspectors probe human or technical fault.",
          sourceRefs: [2, 4, 17],
        },
      ],
    },
  ],
};

export interface StoryClusterPlate {
  id: string;
  plateNumber: string;
  title: string;
  location: string;
  summary: string;
  frames: {
    image: MediaImage;
    alt: string;
    caption: string;
    aspect: 'wide' | 'tall' | 'square';
  }[];
}

export const STORY_CLUSTERS: StoryClusterPlate[] = [
  {
    id: 'cluster-corridor',
    plateNumber: 'Plate I',
    title: 'Main Station to U Bulhara',
    location: 'Žižkov viaduct',
    summary: '2008 New Connection links Main Station to Seifertova Street.',
    frames: [
      {
        image: EDITORIAL_IMAGES.pragueMainStation,
        alt: "Prague's main station platforms and historic Art Nouveau building",
        caption: 'Main Station (1871).',
        aspect: 'wide',
      },
      {
        image: EDITORIAL_IMAGES.aerialViaductVitkov,
        alt: 'Aerial view of the New Connection viaduct running from Prague main station toward Vítkov Hill',
        caption: 'Viaduct toward Vítkov.',
        aspect: 'tall',
      },
      {
        image: EDITORIAL_IMAGES.aerialStationThroat,
        alt: 'Aerial view of the curved track throat exiting Prague main station',
        caption: 'Station throat.',
        aspect: 'square',
      },
    ],
  },
  {
    id: 'cluster-units',
    plateNumber: 'Plate II',
    title: 'Os 9409 & Os 9507',
    location: 'Platform 7 & Vítkov',
    summary: 'CityElefant 471.011 lacked ETCS; RegioFox Os 9507 arrived inbound.',
    frames: [
      {
        image: EDITORIAL_IMAGES.crashCloseUp,
        alt: 'Close-up of the collided CityElefant and RegioFox front ends on the viaduct',
        caption: 'Crushed cabs.',
        aspect: 'wide',
      },
      {
        image: EDITORIAL_IMAGES.cabRedSignal,
        alt: 'Locomotive cab desk facing a red signal ahead',
        caption: 'Red departure signal.',
        aspect: 'tall',
      },
      {
        image: EDITORIAL_IMAGES.bridgeTrainsSide,
        alt: 'Both České dráhy trains resting on the bridge above Seifertova Street',
        caption: 'Seifertova bridge.',
        aspect: 'square',
      },
    ],
  },
  {
    id: 'cluster-etcs',
    plateNumber: 'Plate III',
    title: 'Praha-Libeň & 2029',
    location: 'Prague throat',
    summary: 'ETCS ends at Praha-Libeň until 2029.',
    frames: [
      {
        image: EDITORIAL_IMAGES.prahaLibenStation,
        alt: 'Praha-Libeň railway station platforms where ETCS ends',
        caption: 'Praha-Libeň boundary.',
        aspect: 'wide',
      },
      {
        image: EDITORIAL_IMAGES.aerialStationThroat,
        alt: 'Throat of tracks crossed by Os 9409 leaving Prague main station',
        caption: 'Unequipped throat.',
        aspect: 'tall',
      },
      {
        image: EDITORIAL_IMAGES.stretcherUnderBridge,
        alt: 'Rescue crews evacuating an injured passenger beneath the viaduct bridge',
        caption: 'Bridge evacuation.',
        aspect: 'square',
      },
    ],
  },
];

export interface PullQuote {
  id: string;
  quote: string;
  isDirectQuotation: boolean;
  attribution: string;
  role: string;
  documentRef: string;
}

export const PULL_QUOTES: PullQuote[] = [
  {
    id: 'quote-1',
    quote: 'we can thank God it didn’t hit more tragically',
    isDirectQuotation: true,
    attribution: 'Ivan Bednárik',
    role: 'Transport Minister',
    documentRef: 'Direct quote',
  },
  {
    id: 'quote-2',
    quote: 'with ETCS this would almost certainly not have happened',
    isDirectQuotation: false,
    attribution: 'Zdopravy',
    role: 'Czech transport outlet',
    documentRef: 'Reported',
  },
  {
    id: 'quote-3',
    quote:
      'several of the seriously injured are at risk of their vital functions failing',
    isDirectQuotation: false,
    attribution: 'Karel Kirs',
    role: 'Prague Ambulance Service',
    documentRef: 'Reported',
  },
  {
    id: 'quote-4',
    quote:
      'if ETCS had been installed on that line the accident would not have happened',
    isDirectQuotation: false,
    attribution: 'Správa železnic official',
    role: 'On 20 Nov 2025 Zliv crash',
    documentRef: 'Reported',
  },
  {
    id: 'quote-5',
    quote: 'no safety device can prevent 100% of collisions',
    isDirectQuotation: false,
    attribution: 'Czech Minister (2021)',
    role: 'After Milavče collision',
    documentRef: 'Reported',
  },
];

export const INJURED_PANEL = {
  kicker: 'Casualties',
  heading: '46 injured',
  description:
    '4 serious (both drivers, alcohol-negative), 12 moderate, 30 light; 16 foreign nationals across 5 hospitals. 0 deaths.',
  stats: [
    { value: '46', label: 'Injured', accent: true },
    { value: '4', label: 'Serious', accent: false },
    { value: '12 / 30', label: 'Mod / Light', accent: false },
    { value: '0', label: 'Deaths', accent: false },
  ],
  references: [
    {
      label: 'Sky News',
      url: 'https://news.sky.com/story/prague-train-crash-leaves-46-people-injured-13613217',
    },
    {
      label: 'Euro Weekly',
      url: 'https://euroweeklynews.com/2026/11/17/spain-is-not-the-only-country-suffering-train-accidents-as-prague-collision-injures-46/',
    },
  ],
};

export interface VideoBrief {
  id: string;
  title: string;
  duration: string;
  category: string;
  summary: string;
  youtubeId?: string;
  youtubeUrl?: string;
  image: MediaImage;
  transcriptSteps: { time: string; note: string }[];
}

export const VIDEO_SECTION_COPY = {
  kicker: 'Footage',
  heading: 'Unfold Documentary & Scene Clips',
  deckTitle: 'Scene Plates',
};

export const VIDEO_BRIEFS: VideoBrief[] = [
  {
    id: 'vid-unfold',
    title: 'PRAGUE TRAIN COLLISION',
    duration: 'YouTube',
    category: 'Unfold',
    summary: 'Based on official Czech rail statements.',
    youtubeId: 'faEnel54t_0',
    youtubeUrl: 'https://www.youtube.com/watch?v=faEnel54t_0',
    image: EDITORIAL_IMAGES.bridgeWideEmergency,
    transcriptSteps: [
      {
        time: '7:19',
        note: 'Os 9409 waits at platform 7 before a red departure signal.',
      },
      {
        time: '7:19:32',
        note: 'Train departs against red, damaging points onto the viaduct.',
      },
      {
        time: '~7:20',
        note: 'General stop fails to prevent head-on crash above Seifertova Street.',
      },
      {
        time: 'by 12:38',
        note: '46 injured, 0 dead; traffic resumes with >16M CZK damage.',
      },
    ],
  },
];

export interface ArchivalSlideItem {
  id: string;
  code: string;
  title: string;
  detail: string;
  image: MediaImage;
  sourceLabel?: string;
  sourceUrl?: string;
}

export const ARCHIVAL_SLIDES: ArchivalSlideItem[] = [
  {
    id: 'arch-1',
    code: '01',
    title: 'Crushed Front Ends',
    detail: '7:20 impact.',
    image: EDITORIAL_IMAGES.crashCloseUp,
    sourceLabel: 'Sky News',
    sourceUrl:
      'https://news.sky.com/story/prague-train-crash-leaves-46-people-injured-13613217',
  },
  {
    id: 'arch-2',
    code: '02',
    title: 'Bridge Evacuation',
    detail: 'Seifertova rescue.',
    image: EDITORIAL_IMAGES.stretcherUnderBridge,
    sourceLabel: 'Sky News',
    sourceUrl:
      'https://news.sky.com/story/prague-train-crash-leaves-46-people-injured-13613217',
  },
  {
    id: 'arch-3',
    code: '03',
    title: 'Main Station',
    detail: 'ETCS 2029.',
    image: EDITORIAL_IMAGES.pragueMainStation,
  },
  {
    id: 'arch-4',
    code: '04',
    title: 'Praha-Libeň',
    detail: 'ETCS boundary.',
    image: EDITORIAL_IMAGES.prahaLibenStation,
  },
];

export interface TimelineStep {
  id: string;
  time: string;
  kilometer: string;
  speed: string;
  title: string;
  description: string;
  systemState: string;
  image: MediaImage;
}

export const TIMELINE_SECTION_COPY = {
  kicker: '17 Nov',
  heading: 'Collision Timeline',
  rangeLabel: '07:19–12:38',
  schematicTopLeft: 'MAIN STATION',
  schematicTopRight: 'U BULHARA',
};

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: 'tl-1',
    time: '<07:19',
    kilometer: 'Station & Vítkov',
    speed: 'Inbound',
    title: 'Converging Trains',
    description: 'Os 9409 turns around; Os 9507 enters Vítkov.',
    systemState: 'No ETCS on 471.011',
    image: EDITORIAL_IMAGES.pragueMainStation,
  },
  {
    id: 'tl-2',
    time: '07:19',
    kilometer: 'Platform 7',
    speed: 'Stopped',
    title: 'Red Signal',
    description: 'Platform 7 signal shows red on webcam.',
    systemState: 'Route unset',
    image: EDITORIAL_IMAGES.cabRedSignal,
  },
  {
    id: 'tl-3',
    time: '07:19:32',
    kilometer: 'Throat',
    speed: 'Moving',
    title: 'Leaves Past Red',
    description: 'Os 9409 damages points onto viaduct.',
    systemState: 'LS vigilance active',
    image: EDITORIAL_IMAGES.aerialThroatTrains,
  },
  {
    id: 'tl-4',
    time: '>07:19:32',
    kilometer: 'Dispatch',
    speed: 'Braking',
    title: 'General Stop',
    description: 'Radio command brakes trains in range.',
    systemState: 'Auto brake triggered',
    image: EDITORIAL_IMAGES.aerialViaductVitkov,
  },
  {
    id: 'tl-5',
    time: '<07:20',
    kilometer: 'Curve',
    speed: '~50 km/h',
    title: 'Visual Contact',
    description: 'Os 9507 spots oncoming unit on curve.',
    systemState: 'Emergency braking',
    image: EDITORIAL_IMAGES.bridgeTrainsSide,
  },
  {
    id: 'tl-6',
    time: '~07:20',
    kilometer: 'U Bulhara',
    speed: 'Impact',
    title: 'Head-On Crash',
    description: '46 injured, 0 dead; cabs crushed.',
    systemState: '46 injured · 0 dead',
    image: EDITORIAL_IMAGES.crashCloseUp,
  },
  {
    id: 'tl-7',
    time: '12:38',
    kilometer: '5 Hospitals',
    speed: 'Reopened',
    title: 'Line Reopens',
    description: 'Services resume; damage tops 16M CZK.',
    systemState: 'Probe ongoing',
    image: EDITORIAL_IMAGES.bridgeWideEmergency,
  },
];

export type CauseStatus = 'Confirmed' | 'Under investigation' | 'Status unclear';

export interface CauseCard {
  id: string;
  number: string;
  title: string;
  category: string;
  status: CauseStatus;
  summary: string;
  technicalDetail: string;
  reformOutcome: string;
}

export const CAUSE_SECTION_COPY = {
  kicker: 'Analysis',
  heading: 'Platform 7 Gaps',
};

export const CAUSE_CARDS: CauseCard[] = [
  {
    id: 'cause-1',
    number: '01',
    title: 'Red Signal Departure',
    category: 'Sequence',
    status: 'Confirmed',
    summary: 'Os 9409 left platform 7 at 7:19:32 past red, damaging points.',
    technicalDetail: 'Route ahead unset.',
    reformOutcome: 'Drivers alcohol-negative; footage under review.',
  },
  {
    id: 'cause-2',
    number: '02',
    title: 'ETCS Gap to 2029',
    category: 'Signalling',
    status: 'Confirmed',
    summary: 'ETCS ends at Praha-Libeň; station and 471.011 wait for 2029.',
    technicalDetail: 'Zero SPADs on pure-ETCS lines in 2025.',
    reformOutcome: '2029 schedule unchanged.',
  },
  {
    id: 'cause-3',
    number: '03',
    title: 'LS Vigilance Limit',
    category: 'Protection',
    status: 'Confirmed',
    summary: 'LS monitors alertness, not braking distance.',
    technicalDetail: 'Awake drivers can still pass red.',
    reformOutcome: 'Only ETCS stops human error.',
  },
  {
    id: 'cause-4',
    number: '04',
    title: 'No Crew Consent Check',
    category: 'Procedure',
    status: 'Confirmed',
    summary: '70 departure breaches in 2025 without crew check.',
    technicalDetail: 'Inspectorate proposal unenacted.',
    reformOutcome: 'Safety commission meets.',
  },
  {
    id: 'cause-5',
    number: '05',
    title: 'Fault Attribution',
    category: 'Inquiry',
    status: 'Under investigation',
    summary: 'Human error versus cab or interlocking fault unconfirmed.',
    technicalDetail: 'Police and inspectors examine footage.',
    reformOutcome: 'Findings expected within months.',
  },
];

export interface ComparisonIncident {
  id: string;
  name: string;
  year: string;
  country: string;
  fatalities: string;
  signalingGap: string;
  humanFactor: string;
  safetyReform: string;
  isPrimary?: boolean;
  sourceLabel?: string;
  sourceUrl?: string;
  sourceLinks?: { label: string; url: string }[];
}

export const COMPARISONS_SECTION_COPY = {
  kicker: 'Comparisons',
  heading: 'Czechia & Spain SPADs',
  lensLabels: {
    signalingGap: 'ETCS',
    humanFactor: 'Incident',
    safetyReform: 'Aftermath',
  },
};

export const COMPARISON_INCIDENTS: ComparisonIncident[] = [
  {
    id: 'comp-prague-main',
    name: 'Prague / Vinohrady',
    year: '24 May 2024',
    country: 'Czechia',
    fatalities: '3 hurt · 100M CZK',
    signalingGap: 'Approach lacked ETCS.',
    humanFactor: 'Passed stop, hit shunter.',
    safetyReform: '6× Tuesday’s damage.',
    isPrimary: true,
  },
  {
    id: 'comp-pardubice',
    name: 'Pardubice',
    year: '5 Jun 2024',
    country: 'Czechia',
    fatalities: '4 killed',
    signalingGap: 'ETCS not yet active.',
    humanFactor: 'Express hit freight past red.',
    safetyReform: '12 days after Vinohrady.',
    sourceLinks: [
      {
        label: 'Gulf News',
        url: 'https://gulfnews.com/amp/world/europe/four-dead-over-20-injured-in-czech-train-crash-1.102985463',
      },
    ],
  },
  {
    id: 'comp-prague-millivish',
    name: 'Milovice Approach',
    year: '18 Sep 2024',
    country: 'Czechia',
    fatalities: '35 injured',
    signalingGap: 'No station ETCS.',
    humanFactor: 'Passed stop, rear-ended train.',
    safetyReform: 'Same Prague corridor.',
  },
  {
    id: 'comp-sliv',
    name: 'Zliv / Dívčice',
    year: '20 Nov 2025',
    country: 'Czechia',
    fatalities: '40+ hurt',
    signalingGap: 'No ETCS installed.',
    humanFactor: 'Head-on after stop breach.',
    safetyReform: 'One year before Prague.',
    sourceLinks: [
      {
        label: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/2025_D%C3%ADv%C4%8Dice_train_collision',
      },
      {
        label: 'Euronews',
        url: 'https://www.euronews.com/2025/11/20/dozens-injured-after-two-trains-collide-in-czech-republic',
      },
    ],
  },
  {
    id: 'comp-milavce',
    name: 'Milavče',
    year: '4 Aug 2021',
    country: 'Czechia',
    fatalities: '3 killed',
    signalingGap: 'No ETCS on line.',
    humanFactor: 'Hit local train at ~77 km/h.',
    safetyReform: 'ETCS target cut to 730 km.',
    sourceLinks: [
      {
        label: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Milav%C4%8De_train_crash',
      },
      {
        label: 'Irish Times',
        url: 'https://www.irishtimes.com/news/world/europe/three-killed-and-seven-seriously-injured-in-czech-republic-train-crash-1.4638686',
      },
    ],
  },
  {
    id: 'comp-toledo',
    name: 'Toledo (Spain)',
    year: '28 Oct 2026',
    country: 'Spain',
    fatalities: 'Dozens killed',
    signalingGap: 'Signalling computer failed.',
    humanFactor: 'Rear-end under manual clearance.',
    safetyReform: 'Protection not infallible.',
    sourceLinks: [
      {
        label: 'Euro Weekly',
        url: 'https://euroweeklynews.com/2026/11/17/spain-is-not-the-only-country-suffering-train-accidents-as-prague-collision-injures-46/',
      },
      {
        label: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/2026_Toledo_train_collision',
      },
    ],
  },
];

export interface SourceDocument {
  id: string;
  number: string;
  code: string;
  title: string;
  institution: string;
  year: string;
  category: 'Official Bodies' | 'News Outlets' | 'Direct Reports';
  summary: string;
  url?: string;
}

export const SOURCES_SECTION_COPY = {
  kicker: 'References',
  heading: 'Sources & Citations',
};

export const SOURCE_DOCUMENTS: SourceDocument[] = [
  {
    id: 'src-1',
    number: '[1]',
    code: 'SOURCE 01',
    title: 'Station Webcam',
    institution: 'Prague Main Station',
    year: '17 Nov',
    category: 'Direct Reports',
    summary:
      'Live footage of platform 7 showing departure signal at red and Os 9409 starting to move at 7:19 and 32 seconds; held by inspectorate.',
  },
  {
    id: 'src-2',
    number: '[2]',
    code: 'SOURCE 02',
    title: 'Rail Safety Inspectorate',
    institution: 'Czech Inspectorate',
    year: '2025–26',
    category: 'Official Bodies',
    summary:
      'Statements on investigation, 70 departure-signal passings at stop in 2025 (almost 600 over the decades), and formal consent-to-depart recommendation.',
  },
  {
    id: 'src-3',
    number: '[3]',
    code: 'SOURCE 03',
    title: 'Transport Ministry',
    institution: 'Minister Bednárik',
    year: '17 Nov',
    category: 'Official Bodies',
    summary:
      'Statements that general stop applied brakes automatically, that ETCS alone can replace the human factor, and that findings are expected within months.',
  },
  {
    id: 'src-4',
    number: '[4]',
    code: 'SOURCE 04',
    title: 'Czech Railways (ČD)',
    institution: 'CEO lenker hamplevar',
    year: '17 Nov',
    category: 'Official Bodies',
    summary:
      'Statements on general stop procedure, CEO apology to affected passengers, claims process for injuries and lost property, and 2029 unit retirement.',
  },
  {
    id: 'src-5',
    number: '[5]',
    code: 'SOURCE 05',
    title: 'Správa železnic',
    institution: 'Head tomato',
    year: '2025–29',
    category: 'Official Bodies',
    summary:
      'Confirmed ETCS ends at Praha-Libeň station entrance, main station planned for 2029, and statement regarding 20 November 2025 Zliv collision.',
  },
  {
    id: 'src-6',
    number: '[6]',
    code: 'SOURCE 06',
    title: 'ČT24 Commission',
    institution: 'ČT24',
    year: 'Nov 2026',
    category: 'News Outlets',
    url: 'https://ct24.ceskatelevize.cz/clanek/domaci/vyjadreni-po-jednani-bezpecnostni-komise-ke-srazce-vlaku-v-praze-379783',
    summary:
      'ČT24 reporting on statements following the safety commission meeting regarding the Prague train collision.',
  },
  {
    id: 'src-7',
    number: '[7]',
    code: 'SOURCE 07',
    title: 'Zdopravy.cz',
    institution: 'Zdopravy',
    year: '2025',
    category: 'News Outlets',
    summary:
      'Reported Rail Safety Inspectorate figures (70 in 2025, almost 600 over decades), unimplemented consent-to-depart check, and ETCS consequence line.',
  },
  {
    id: 'src-8',
    number: '[8]',
    code: 'SOURCE 08',
    title: 'caesair',
    institution: 'Czech outlet',
    year: '—',
    category: 'News Outlets',
    summary: 'Cited among Czech outlets on whose reporting the Unfold video is based.',
  },
  {
    id: 'src-9',
    number: '[9]',
    code: 'SOURCE 09',
    title: 'Hospodářské noviny',
    institution: 'HN',
    year: '17 Nov',
    category: 'News Outlets',
    summary:
      'Reported Os 9409 turnaround schedule (7:19), webcam timestamp (7:19 and 32 seconds), absence of onboard ETCS, and 2029 plans.',
  },
  {
    id: 'src-10',
    number: '[10]',
    code: 'SOURCE 10',
    title: 'Novinky.cz',
    institution: 'Novinky',
    year: '17 Nov',
    category: 'News Outlets',
    summary:
      'Reported that track curve meant the Os 9507 driver could not see a train leaving the station until very late.',
  },
  {
    id: 'src-11',
    number: '[11]',
    code: 'SOURCE 11',
    title: 'Accident Report (HN)',
    institution: 'Rail Report',
    year: '17 Nov',
    category: 'Direct Reports',
    summary:
      'Stated Os 9409 forced its way through a set of points, damaging them, and headed out onto the viaduct.',
  },
  {
    id: 'src-12',
    number: '[12]',
    code: 'SOURCE 12',
    title: 'PrahaIN',
    institution: 'PrahaIN',
    year: '17 Nov',
    category: 'News Outlets',
    summary:
      'Reported that the RegioFox driver saw the CityElefant coming around the curve only at the last moment.',
  },
  {
    id: 'src-13',
    number: '[13]',
    code: 'SOURCE 13',
    title: 'Andre riddle (X)',
    institution: 'Journalist',
    year: '17 Nov',
    category: 'Direct Reports',
    summary:
      'Shared webcam clip on X, estimated RegioFox speed at about 50 km an hour (stated as an assumption), and wrote the RegioFox driver did nothing wrong.',
  },
  {
    id: 'src-14',
    number: '[14]',
    code: 'SOURCE 14',
    title: 'TV Nova',
    institution: 'TV Nova',
    year: '17 Nov',
    category: 'News Outlets',
    summary:
      'Reported witness accounts that people fell out of their seats and that some were bleeding.',
  },
  {
    id: 'src-15',
    number: '[15]',
    code: 'SOURCE 15',
    title: 'Ambulance / Kirs',
    institution: 'Prague EMS',
    year: '17 Nov',
    category: 'Official Bodies',
    summary:
      'Declared trauma plan (10 ambulance crews, 4 doctors’ crews); spokesman Karel Kirs stated several seriously injured were at risk of vital functions failing.',
  },
  {
    id: 'src-16',
    number: '[16]',
    code: 'SOURCE 16',
    title: 'National Audit Office',
    institution: 'Audit Office',
    year: '2025',
    category: 'Official Bodies',
    summary:
      'Found no case of a train passing a stop signal in 2025 on lines run purely under ETCS.',
  },
  {
    id: 'src-17',
    number: '[17]',
    code: 'SOURCE 17',
    title: 'Rail Authority',
    institution: 'Rail Authority',
    year: '2024–25',
    category: 'Official Bodies',
    summary:
      'Counted 178 unauthorised passings of a signal at stop in 2024 and 177 in 2025 (roughly once every two days).',
  },
  {
    id: 'src-18',
    number: '[18]',
    code: 'SOURCE 18',
    title: 'Railtech',
    institution: 'Railtech',
    year: '—',
    category: 'News Outlets',
    summary:
      'Reported that the ETCS target for the rest of the decade was cut from 4,800 km to about 730 km because of cost.',
  },
  {
    id: 'src-19',
    number: '[19]',
    code: 'SOURCE 19',
    title: 'Ekonomický deník',
    institution: 'Czech outlet',
    year: '17 Nov',
    category: 'News Outlets',
    summary:
      'Reported Bednárik said on Tuesday that the government’s rail safety commission had dealt with this exact problem the week before.',
  },
  {
    id: 'src-20',
    number: '[20]',
    code: 'SOURCE 20',
    title: 'Prague Crash (46 Injured)',
    institution: 'Sky News',
    year: '17 Nov',
    category: 'News Outlets',
    url: 'https://news.sky.com/story/prague-train-crash-leaves-46-people-injured-13613217',
    summary:
      'Covers the Prague train collision leaving 46 people injured and provides on-scene photojournalism of the collided CityElefant and RegioFox units on the Seifertova bridge and stretcher evacuation below.',
  },
  {
    id: 'src-21',
    number: '[21]',
    code: 'SOURCE 21',
    title: 'Spain & Prague Crashes',
    institution: 'Euro Weekly',
    year: '17 Nov 2026',
    category: 'News Outlets',
    url: 'https://euroweeklynews.com/2026/11/17/spain-is-not-the-only-country-suffering-train-accidents-as-prague-collision-injures-46/',
    summary:
      'Connects the Prague train collision injuring 46 passengers with recent rail accidents in Spain and across Europe.',
  },
  {
    id: 'src-22',
    number: '[22]',
    code: 'SOURCE 22',
    title: 'Bednárik on Human Error',
    institution: 'Radio Prague',
    year: 'Nov 2026',
    category: 'News Outlets',
    url: 'https://english.radio.cz/minister-bednarik-says-human-error-likely-cause-prague-train-collision-8902883',
    summary:
      'English-language reporting covering Transport Minister Ivan Bednárik’s remarks following the Prague collision.',
  },
  {
    id: 'src-23',
    number: '[23]',
    code: 'SOURCE 23',
    title: '46 Injured, Services Restored',
    institution: 'Expats.cz',
    year: '17 Nov 2026',
    category: 'News Outlets',
    url: 'https://www.expats.cz/czech-news/article/prague-train-crash-injures-46-including-16-foreigners-services-restored',
    summary:
      'Details the 46 injured including 16 foreign nationals and restoration of Prague railway traffic later that day.',
  },
  {
    id: 'src-24',
    number: '[24]',
    code: 'SOURCE 24',
    title: 'Police Negligence Probe',
    institution: 'Expats.cz',
    year: 'Nov 2026',
    category: 'News Outlets',
    url: 'https://www.expats.cz/czech-news/article/prague-train-crash-police-investigate-suspected-negligence-after-46-injured',
    summary:
      'Covers the police investigation into suspected negligence following the Prague head-on collision.',
  },
  {
    id: 'src-25',
    number: '[25]',
    code: 'SOURCE 25',
    title: 'Srážka u hlavního nádraží',
    institution: 'Noviny Kraje',
    year: '18 Nov 2026',
    category: 'News Outlets',
    url: 'https://www.novinykraje.cz/2026/11/18/u-prazskeho-hlavniho-nadrazi-se-srazily-dva-osobni-vlaky-zranilo-se-46-lidi',
    summary:
      'Czech regional report detailing the collision of two passenger trains near Prague Main Station leaving 46 injured.',
  },
  {
    id: 'src-26',
    number: '[26]',
    code: 'SOURCE 26',
    title: 'Dozens Injured in Head-On',
    institution: 'AOL News',
    year: 'Nov 2026',
    category: 'News Outlets',
    url: 'https://www.aol.com/articles/dozens-injured-trains-collide-head-114813000.html',
    summary: 'Wire coverage summarizing the head-on passenger train collision in Prague.',
  },
  {
    id: 'src-27',
    number: '[27]',
    code: 'SOURCE 27',
    title: 'Collision Footage Post',
    institution: 'X Status',
    year: 'Nov 2026',
    category: 'Direct Reports',
    url: 'https://twitter.com/i/status/2122582646341370310',
    summary: 'Referenced post on X relating to the Prague collision coverage and footage.',
  },
  {
    id: 'src-28',
    number: '[28]',
    code: 'SOURCE 28',
    title: 'Toledo Train Collision',
    institution: 'Wikipedia',
    year: '2026',
    category: 'Direct Reports',
    url: 'https://en.wikipedia.org/wiki/2026_Toledo_train_collision',
    summary: 'Reference record on the 2026 Toledo train collision in Spain.',
  },
  {
    id: 'src-29',
    number: '[29]',
    code: 'SOURCE 29',
    title: 'Spain High-Speed Crash',
    institution: 'ABC News',
    year: '2026',
    category: 'News Outlets',
    url: 'https://abcnews.com/International/10-killed-train-collision-high-speed-line-spain/story?id=137633323',
    summary: 'International reporting on the deadly high-speed rail collision in Spain.',
  },
  {
    id: 'src-30',
    number: '[30]',
    code: 'SOURCE 30',
    title: 'Adamuz Derailments',
    institution: 'Wikipedia',
    year: '2026',
    category: 'Direct Reports',
    url: 'https://en.wikipedia.org/wiki/2026_Adamuz_train_derailments',
    summary: 'Reference record on the 2026 Adamuz train derailments in Spain.',
  },
  {
    id: 'src-31',
    number: '[31]',
    code: 'SOURCE 31',
    title: 'Gelida Derailment',
    institution: 'Wikipedia',
    year: '2026',
    category: 'Direct Reports',
    url: 'https://en.wikipedia.org/wiki/2026_Gelida_train_derailment',
    summary: 'Reference record on the 2026 Gelida train derailment in Spain.',
  },
  {
    id: 'src-32',
    number: '[32]',
    code: 'SOURCE 32',
    title: 'Spain Runaway Wagons',
    institution: 'Euro Weekly',
    year: '4 Nov 2026',
    category: 'News Outlets',
    url: 'https://euroweeklynews.com/2026/11/04/another-rail-scare-in-spain-as-three-runaway-wagons-crash-into-renfe-train/',
    summary: 'Spanish rail safety incident report from November 2026 involving runaway wagons.',
  },
  {
    id: 'src-33',
    number: '[33]',
    code: 'SOURCE 33',
    title: '2025 Dívčice Collision',
    institution: 'Wikipedia',
    year: '20 Nov 2025',
    category: 'Direct Reports',
    url: 'https://en.wikipedia.org/wiki/2025_D%C3%ADv%C4%8Dice_train_collision',
    summary: 'Reference record on the November 2025 South Bohemia collision near Zliv / Dívčice.',
  },
  {
    id: 'src-34',
    number: '[34]',
    code: 'SOURCE 34',
    title: 'Dozens Hurt in Czechia',
    institution: 'Euronews',
    year: '20 Nov 2025',
    category: 'News Outlets',
    url: 'https://www.euronews.com/2025/11/20/dozens-injured-after-two-trains-collide-in-czech-republic',
    summary: 'European coverage of the 20 November 2025 head-on passenger train collision in South Bohemia.',
  },
  {
    id: 'src-35',
    number: '[35]',
    code: 'SOURCE 35',
    title: 'Pardubice Train Crash',
    institution: 'Gulf News',
    year: 'Jun 2024',
    category: 'News Outlets',
    url: 'https://gulfnews.com/amp/world/europe/four-dead-over-20-injured-in-czech-train-crash-1.102985463',
    summary: 'International coverage of the 5 June 2024 Pardubice express-freight collision.',
  },
  {
    id: 'src-36',
    number: '[36]',
    code: 'SOURCE 36',
    title: 'Milavče Train Crash',
    institution: 'Wikipedia',
    year: '4 Aug 2021',
    category: 'Direct Reports',
    url: 'https://en.wikipedia.org/wiki/Milav%C4%8De_train_crash',
    summary: 'Reference record on the 4 August 2021 Milavče express and local train collision.',
  },
  {
    id: 'src-37',
    number: '[37]',
    code: 'SOURCE 37',
    title: 'Three Killed in Milavče',
    institution: 'Irish Times',
    year: '4 Aug 2021',
    category: 'News Outlets',
    url: 'https://www.irishtimes.com/news/world/europe/three-killed-and-seven-seriously-injured-in-czech-republic-train-crash-1.4638686',
    summary: 'Contemporary coverage of the August 2021 Milavče collision.',
  },
  {
    id: 'src-38',
    number: '[38]',
    code: 'SOURCE 38',
    title: 'Typography Stylesheet',
    institution: 'Google Fonts',
    year: '—',
    category: 'Direct Reports',
    url: 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap',
    summary: 'Barlow, Barlow Condensed, and Source Serif 4 web font stylesheet.',
  },
];

export interface ToolReference {
  id: string;
  name: string;
  role: string;
  url: string;
}

export const TOOLS_USED: ToolReference[] = [
  {
    id: 'tool-earth',
    name: 'Google Earth',
    role: '3D track imagery',
    url: 'https://earth.google.com/',
  },
  {
    id: 'tool-aistudio',
    name: 'Google AI Studio',
    role: 'App build workspace',
    url: 'https://aistudio.google.com/',
  },
  {
    id: 'tool-stitch',
    name: 'Google Stitch',
    role: 'Editorial UI layout',
    url: 'https://stitch.google.com/',
  },
  {
    id: 'tool-gemini',
    name: 'Gemini',
    role: 'Research assistance',
    url: 'https://gemini.google.com/',
  },
  {
    id: 'tool-claude',
    name: 'Claude',
    role: 'Editorial drafting',
    url: 'https://claude.ai/',
  },
];

export const FOOTER_CONTENT = {
  title: 'PRAGUE TRAIN COLLISION · By Nicholas Kave',
  summary:
    'By Nicholas Kave · Video by ‘Unfold’ citing Czech rail authorities and reporting.',
  notice: 'Investigation ongoing.',
  creditsHeading: 'Authorities',
  creditsList: [
    'Author: Nicholas Kave',
    'Unfold',
    'Safety Inspectorate & Ministry',
    'České dráhy & Správa železnic',
    'ČT24 · Zdopravy · caesair · HN',
  ],
  bottomLeft: '17 Nov · 46 injured',
  bottomRight: 'Prague · Seifertova Bridge',
};
