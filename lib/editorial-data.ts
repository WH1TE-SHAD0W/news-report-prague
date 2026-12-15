import type { StaticImageData } from 'next/image';

import heroRailTwilight from '@/src/assets/images/hero_rail_twilight_1797345902333.jpg';
import heroSignalTrack from '@/src/assets/images/hero_signal_track_1797345901256.jpg';
import storyGaliciaCurve from '@/src/assets/images/story_galicia_curve_1797345902118.jpg';
import storyControlDesk from '@/src/assets/images/story_control_desk_1797345901783.jpg';
import archiveStationPlatform from '@/src/assets/images/archive_station_platform_1797345902174.jpg';
import dividerSteelBridge from '@/src/assets/images/divider_steel_bridge_1797345902544.jpg';

export const EDITORIAL_IMAGES = {
  heroRailTwilight,
  heroSignalTrack,
  storyGaliciaCurve,
  storyControlDesk,
  archiveStationPlatform,
  dividerSteelBridge,
} as const;

export interface HeroSlide {
  id: string;
  indexLabel: string;
  label: string;
  headline: string;
  caption: string;
  telemetryNote: string;
  image: StaticImageData;
  imageAlt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    indexLabel: '01 / 05',
    label: 'KM 84.4 · Santiago de Compostela',
    headline: 'Angrois',
    caption:
      'Alvia 04155 approaches the Grande Curve at 179 km/h where the track speed drops to 80 km/h.',
    telemetryNote: 'Recorded speed 179 km/h · Civil limit 80 km/h',
    image: heroRailTwilight,
    imageAlt:
      'High-speed passenger train curving through a steep Galician rock cutting at dusk',
  },
  {
    id: 'slide-2',
    indexLabel: '02 / 05',
    label: 'Signaling Boundary · Ourense Corridor',
    headline: 'Transition',
    caption:
      'Four kilometers before Santiago, cab-signaled ERTMS hands supervision back to legacy ASFA.',
    telemetryNote: 'KM 80.1 · ERTMS Level 1 release point',
    image: heroSignalTrack,
    imageAlt:
      'Wet steel railway tracks and overhead catenary lines receding into evening fog past an amber signal',
  },
  {
    id: 'slide-3',
    indexLabel: '03 / 05',
    label: 'Cab Telemetry · 20:41:06 CEST',
    headline: 'Silence',
    caption:
      'No trackside balise enforces the 120 km/h speed reduction ahead of the tight 390-meter curve.',
    telemetryNote: 'ASFA passive warning only · No automatic curve braking',
    image: storyControlDesk,
    imageAlt:
      'Locomotive cab speed dial and metallic traction lever illuminated in subdued twilight',
  },
  {
    id: 'slide-4',
    indexLabel: '04 / 05',
    label: 'July 24, 2013 · 20:41:12 CEST',
    headline: 'Impact',
    caption:
      'All eight coaches leave the rails along the concrete retaining wall, killing 80 and injuring 145.',
    telemetryNote: '218 passengers aboard · Eve of Saint James',
    image: storyGaliciaCurve,
    imageAlt:
      'Curved stone railway embankment flanked by misty Galician eucalyptus trees',
  },
  {
    id: 'slide-5',
    indexLabel: '05 / 05',
    label: 'European Audit · 2016–2024',
    headline: 'Reckoning',
    caption:
      'A decade of European Railway Agency reviews exposes systemic blind spots in speed transitions.',
    telemetryNote: 'EU Directive 2016/798 · Trackside balise retrofits',
    image: archiveStationPlatform,
    imageAlt:
      'Empty granite European railway station platform reflecting warm lamps in evening rain',
  },
];

export interface StoryClusterPlate {
  id: string;
  plateNumber: string;
  title: string;
  location: string;
  summary: string;
  frames: {
    image: StaticImageData;
    alt: string;
    caption: string;
    aspect: 'wide' | 'tall' | 'square';
  }[];
}

export const STORY_CLUSTERS: StoryClusterPlate[] = [
  {
    id: 'cluster-corridor',
    plateNumber: 'Plate I · Infrastructure',
    title: 'Where High-Speed Geometry Met a Legacy Curve',
    location: 'Ourense–Santiago Line (Line 082)',
    summary:
      'For eighty kilometers out of Ourense, trains ran along straight viaducts and deep tunnels built for 200 km/h operations. At kilometer 84, the corridor dipped abruptly into the suburban approach of Santiago de Compostela.',
    frames: [
      {
        image: storyGaliciaCurve,
        alt: 'Stone embankment curving through misty Galician trees',
        caption: 'Fig 1.1 — Embankment curvature entering A Grandeira, radius 390 m.',
        aspect: 'wide',
      },
      {
        image: heroRailTwilight,
        alt: 'Passenger train curving through granite cutting at dusk',
        caption: 'Fig 1.2 — Alvia S-730 approaching the concrete trench.',
        aspect: 'tall',
      },
      {
        image: dividerSteelBridge,
        alt: 'Weathered steel railway truss bridge above river gorge',
        caption: 'Fig 1.3 — Structural transitions along the Galician corridor.',
        aspect: 'square',
      },
    ],
  },
  {
    id: 'cluster-cab',
    plateNumber: 'Plate II · Human-Machine Interface',
    title: 'Ninety-Nine Seconds Inside Cab One',
    location: 'Renfe Class 730 Dual-Mode Trainset',
    summary:
      'An onboard telephone call from the train conductor coincided with the exact moment the driver needed to initiate full service braking—without an active speed-supervision curve in the cab.',
    frames: [
      {
        image: storyControlDesk,
        alt: 'Locomotive cab console and brake notches in twilight',
        caption: 'Fig 2.1 — Cab desk layout with ASFA acoustic alert repeater.',
        aspect: 'wide',
      },
      {
        image: heroSignalTrack,
        alt: 'Wet steel tracks and overhead catenary under amber signal',
        caption: 'Fig 2.2 — Trackside beacon spacing prior to kilometer 80.',
        aspect: 'tall',
      },
      {
        image: archiveStationPlatform,
        alt: 'Rain-slicked granite platform at Santiago station',
        caption: 'Fig 2.3 — Destination platform 3.4 km beyond the curve.',
        aspect: 'square',
      },
    ],
  },
  {
    id: 'cluster-aftermath',
    plateNumber: 'Plate III · Emergency Response',
    title: 'Neighbors First on the Embankment',
    location: 'Angrois Parish, Santiago de Compostela',
    summary:
      'Residents of the Angrois neighborhood climbed down ladders with blankets and crowbars minutes before sirens arrived, pulling survivors from fractured aluminum shells along the concrete wall.',
    frames: [
      {
        image: archiveStationPlatform,
        alt: 'Quiet granite station platform at night in drizzle',
        caption: 'Fig 3.1 — Santiago station concourse converted into triage reception.',
        aspect: 'wide',
      },
      {
        image: storyGaliciaCurve,
        alt: 'Curved Galician rail bed in heavy overcast mist',
        caption: 'Fig 3.2 — Access road flanking the retaining wall at KM 84.4.',
        aspect: 'tall',
      },
      {
        image: heroRailTwilight,
        alt: 'Train set navigating northern Spanish rock cutting',
        caption: 'Fig 3.3 — Post-accident rolling stock inspection corridor.',
        aspect: 'square',
      },
    ],
  },
];

export interface PullQuote {
  id: string;
  quote: string;
  attribution: string;
  role: string;
  documentRef: string;
}

export const PULL_QUOTES: PullQuote[] = [
  {
    id: 'quote-1',
    quote:
      'No technical barrier prevented the placement of an automated braking beacon ahead of an abrupt 120-kilometer-per-hour speed drop. The risk was transferred entirely onto human memory.',
    attribution: 'European Railway Agency Assessment',
    role: 'Independent Technical Review of CIAF Findings',
    documentRef: 'ERA/2016/SP-04 · Section 4.2',
  },
  {
    id: 'quote-2',
    quote:
      'The transition from cab-supervised ERTMS to conventional ASFA occurred precisely where the driver’s cognitive load peaked and the civil geometry became least forgiving.',
    attribution: 'Eng. Pilar Fernández-Valdés',
    role: 'Court-Appointed Forensic Signaling Expert',
    documentRef: 'Audiencia Provincial A Coruña · Testimony Vol. VII',
  },
  {
    id: 'quote-3',
    quote:
      'A railway safety culture cannot treat a single distracted second as an unforeseeable anomaly when engineering standards exist specifically to absorb human error.',
    attribution: 'Plataforma Víctimas Alvia 04155',
    role: 'Joint Submission to the European Parliament Petitions Committee',
    documentRef: 'PETI-2017/0841 · Brussels Record',
  },
];

export interface VideoBrief {
  id: string;
  title: string;
  duration: string;
  category: string;
  summary: string;
  image: StaticImageData;
  transcriptSteps: { time: string; note: string }[];
}

export const VIDEO_BRIEFS: VideoBrief[] = [
  {
    id: 'vid-signaling',
    title: 'How the ERTMS-to-ASFA Handover Left the Curve Unprotected',
    duration: '04:18',
    category: 'Signaling Reconstruction',
    summary:
      'An annotated walkthrough of the 4.3-kilometer zone between the end of continuous cab supervision and the Angrois curve entry.',
    image: heroSignalTrack,
    transcriptSteps: [
      { time: '00:00', note: 'Train exits Ourense high-speed alignment under ERTMS supervision at 200 km/h.' },
      { time: '01:12', note: 'Onboard ERTMS unit disconnects prior to Santiago; control passes to ASFA Digital.' },
      { time: '02:34', note: 'Unlike ERTMS, ASFA monitors signal aspects rather than sudden civil curve limits.' },
      { time: '03:45', note: 'Without a dedicated intermediate speed balise, emergency brakes remain idle.' },
    ],
  },
  {
    id: 'vid-dynamics',
    title: 'Centrifugal Thresholds on the 390-Meter Radius',
    duration: '03:42',
    category: 'Vehicle Dynamics',
    summary:
      'Physics modeling from the forensic telemetry black box showing coach-by-coach lateral forces at 179 km/h.',
    image: storyControlDesk,
    transcriptSteps: [
      { time: '00:00', note: '20:41:02 — Driver initiates emergency brake application four seconds before the curve.' },
      { time: '00:58', note: '20:41:06 — Speed drops from 195 km/h to 179 km/h upon entering the tangent transition.' },
      { time: '02:10', note: 'Rear diesel-generator power car overturns first due to elevated center of gravity.' },
      { time: '03:15', note: 'Kinetic energy redirects all eight articulated Talgo coaches into the retaining wall.' },
    ],
  },
];

export interface ArchivalSlideItem {
  id: string;
  code: string;
  title: string;
  detail: string;
  image: StaticImageData;
}

export const ARCHIVAL_SLIDES: ArchivalSlideItem[] = [
  {
    id: 'arch-1',
    code: 'FIG. A-01',
    title: 'Grandeira Cutting Approach',
    detail: 'Sightline obstructed by concrete parapet until 350 m before curve apex.',
    image: heroRailTwilight,
  },
  {
    id: 'arch-2',
    code: 'FIG. A-02',
    title: 'Cab Console & Brake Quadrant',
    detail: 'Notched traction-braking lever and acoustic ASFA acknowledgment button.',
    image: storyControlDesk,
  },
  {
    id: 'arch-3',
    code: 'FIG. A-03',
    title: 'Outer Embankment Wall',
    detail: 'Granite and poured-concrete berm marking kilometer 84.4.',
    image: storyGaliciaCurve,
  },
  {
    id: 'arch-4',
    code: 'FIG. A-04',
    title: 'Santiago Station Platform',
    detail: 'Terminus scheduled for 20:44 arrival, three minutes beyond the curve.',
    image: archiveStationPlatform,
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
  schematicMode: 'cruise' | 'handover' | 'distraction' | 'braking' | 'derailment';
  image: StaticImageData;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: 'tl-1',
    time: '19:52:00',
    kilometer: 'KM 0.0 · Ourense',
    speed: '198 km/h',
    title: 'High-Speed Corridor Cruise',
    description:
      'Alvia 04155 departs Ourense four minutes behind schedule. Along the newly built Galician high-speed segment, the train operates steadily near 200 km/h under full line clearance.',
    systemState: 'ASFA Digital active · ERTMS trackside installed but deactivated onboard',
    schematicMode: 'cruise',
    image: heroRailTwilight,
  },
  {
    id: 'tl-2',
    time: '20:39:05',
    kilometer: 'KM 79.8 · Tunnel Exit',
    speed: '195 km/h',
    title: 'Signaling Boundary Passed',
    description:
      'Just under five kilometers from the curve, the high-speed alignment meets the conventional Santiago approach. No progressive speed-step beacons warn of the sharp reduction ahead.',
    systemState: 'Speed limit remains 200 km/h until abrupt 80 km/h civil sign',
    schematicMode: 'handover',
    image: heroSignalTrack,
  },
  {
    id: 'tl-3',
    time: '20:39:52',
    kilometer: 'KM 81.4 · Straight',
    speed: '195 km/h',
    title: 'Internal Cab Phone Call',
    description:
      'The onboard conductor calls the driver’s corporate mobile phone to confirm platform routing at Pontedeume. The conversation lasts 100 seconds during the critical braking window.',
    systemState: 'No automatic cab warning triggered at theoretical braking point',
    schematicMode: 'distraction',
    image: storyControlDesk,
  },
  {
    id: 'tl-4',
    time: '20:41:02',
    kilometer: 'KM 84.1 · Curve Entry',
    speed: '179 km/h',
    title: 'Emergency Brake Applied',
    description:
      'Recognizing the Grande Curve landmark immediately after hanging up, the driver slams the brake handle into emergency position. Four seconds remain before apex entry.',
    systemState: 'Emergency deceleration active · -16 km/h shed before curve',
    schematicMode: 'braking',
    image: storyGaliciaCurve,
  },
  {
    id: 'tl-5',
    time: '20:41:12',
    kilometer: 'KM 84.4 · Angrois',
    speed: '179 km/h -> 0',
    title: 'Derailment Against Wall',
    description:
      'At more than double the 80 km/h design limit, lateral acceleration exceeds wheel-flange containment. All eight articulated coaches derail into the concrete retaining trench.',
    systemState: 'Black box telemetry ends · 80 fatalities, 145 injured',
    schematicMode: 'derailment',
    image: dividerSteelBridge,
  },
];

export interface CauseCard {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  technicalDetail: string;
  reformOutcome: string;
}

export const CAUSE_CARDS: CauseCard[] = [
  {
    id: 'cause-1',
    number: '01',
    title: 'Unprotected 120 km/h Speed Drop',
    category: 'Trackside Engineering',
    summary:
      'The corridor dropped directly from 200 km/h straightaway operation to an 80 km/h tight curve without stepped intermediate beacons.',
    technicalDetail:
      'Under existing ASFA rules at the time, permanent civil speed reductions were marked by static trackside signs rather than active inductive balises.',
    reformOutcome:
      'Post-2013 Spanish rail standards mandated active ASFA speed-control balises at every abrupt deceleration threshold exceeding 30 km/h.',
  },
  {
    id: 'cause-2',
    number: '02',
    title: 'Deactivated Onboard ERTMS',
    category: 'Signaling Architecture',
    summary:
      'Although the line was physically fitted with ERTMS Level 1 equipment, onboard interoperability faults led operators to run trains under ASFA.',
    technicalDetail:
      'Had ERTMS supervision remained active past kilometer 80, an automatic braking curve would have intervened regardless of cab distraction.',
    reformOutcome:
      'Dual-validation protocols now require documented safety-case sign-off whenever a lower-tier backup signaling mode is authorized.',
  },
  {
    id: 'cause-3',
    number: '03',
    title: 'Single-Point Human Reliance',
    category: 'Human Factors',
    summary:
      'Safety at Angrois depended on one operator remembering an unmonitored geographical cue while handling routine non-emergency communications.',
    technicalDetail:
      'Swiss-cheese risk analysis showed zero redundant barrier between a 100-second operational distraction and catastrophic overspeed.',
    reformOutcome:
      'Corporate mobile phones in locomotive cabs were restricted to standstill or emergency-only protocols across European rail operators.',
  },
  {
    id: 'cause-4',
    number: '04',
    title: 'Incomplete Risk Export Audit',
    category: 'Institutional Oversight',
    summary:
      'Original design modifications shortened the ERTMS boundary closer to Santiago without re-evaluating the residual hazard of the Grande Curve.',
    technicalDetail:
      'The European Railway Agency later criticized the initial national investigation for focusing narrowly on driver error rather than systemic risk assessment.',
    reformOutcome:
      'In 2024, Spanish courts convicted both the driver and ADIF’s former safety director, affirming shared institutional accountability.',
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
}

export const COMPARISON_INCIDENTS: ComparisonIncident[] = [
  {
    id: 'comp-angrois',
    name: 'Santiago de Compostela',
    year: '2013',
    country: 'Spain',
    fatalities: '80 dead · 145 injured',
    signalingGap: 'ERTMS deactivated; no ASFA balise ahead of 200→80 km/h curve.',
    humanFactor: '100s cab phone call during unmonitored braking window.',
    safetyReform: 'Mandatory balise protection on all >30 km/h civil speed drops.',
    isPrimary: true,
  },
  {
    id: 'comp-valencia',
    name: 'Valencia Metro Line 1',
    year: '2006',
    country: 'Spain',
    fatalities: '43 dead · 47 injured',
    signalingGap: 'Unprogrammed FAP balise left blind curve overspeed unguarded.',
    humanFactor: 'Driver entered 40 km/h curve at 80 km/h after loss of situational cue.',
    safetyReform: 'Overhaul of regional metro automatic train protection programming.',
  },
  {
    id: 'comp-eschede',
    name: 'Eschede ICE 884',
    year: '1998',
    country: 'Germany',
    fatalities: '101 dead · 88 injured',
    signalingGap: 'Mechanical wheel-tire fatigue failure before high-speed turnout.',
    humanFactor: 'Delayed emergency inspection despite passenger vibration reports.',
    safetyReform: 'Replacement of rubber-damped wheels with solid monobloc steel wheels.',
  },
  {
    id: 'comp-tempi',
    name: 'Tempi Rail Collision',
    year: '2023',
    country: 'Greece',
    fatalities: '57 dead · 85 injured',
    signalingGap: 'ETCS & automated signaling non-operational along mainline segment.',
    humanFactor: 'Manual stationmaster routing error left unverified by technology.',
    safetyReform: 'EU infrastructure infringement proceedings and ETCS completion mandate.',
  },
];

export interface SourceDocument {
  id: string;
  code: string;
  title: string;
  institution: string;
  year: string;
  category: 'Official Reports' | 'Technical Audits' | 'Court Filings';
  summary: string;
}

export const SOURCE_DOCUMENTS: SourceDocument[] = [
  {
    id: 'src-1',
    code: 'CIAF-04155/2014',
    title: 'Final Technical Report on the Derailment at Angrois (KM 84.413)',
    institution: 'Comisión de Investigación de Accidentes Ferroviarios (Spain)',
    year: '2014',
    category: 'Official Reports',
    summary:
      'Primary national technical dossier detailing black-box speed telemetry, coach impact kinematics, and track geometry measurements.',
  },
  {
    id: 'src-2',
    code: 'ERA/2016/SP-04',
    title: 'Assessment of the Independence and Scope of the CIAF Angrois Investigation',
    institution: 'European Union Agency for Railways (ERA)',
    year: '2016',
    category: 'Technical Audits',
    summary:
      'Landmark European audit finding that Spain’s original inquiry omitted root-cause analysis of trackside signaling design and risk management.',
  },
  {
    id: 'src-3',
    code: 'JP-SANTIAGO-2024',
    title: 'Sentencia 193/2024 — Criminal Liability in Railway Safety Management',
    institution: 'Juzgado de lo Penal nº 2 de Santiago de Compostela',
    year: '2024',
    category: 'Court Filings',
    summary:
      'First-instance judicial ruling establishing concurrent culpability between operational error and institutional failure to mitigate curve risk.',
  },
  {
    id: 'src-4',
    code: 'ADIF-SGS-2011',
    title: 'Safety Case Modification Notice: Line 082 Ourense–Santiago ERTMS Boundary',
    institution: 'Administrador de Infraestructuras Ferroviarias (ADIF)',
    year: '2011',
    category: 'Technical Audits',
    summary:
      'Pre-opening engineering dossier documenting the relocation of the ERTMS Level 1 boundary and transition to ASFA supervision.',
  },
  {
    id: 'src-5',
    code: 'EU-DIR-2016/798',
    title: 'Fourth Railway Package: Directive on Railway Safety & Independent Inquiries',
    institution: 'European Parliament & Council of the European Union',
    year: '2016',
    category: 'Official Reports',
    summary:
      'Binding European regulatory framework reinforcing independent accident investigation boards and continuous safety risk monitoring.',
  },
  {
    id: 'src-6',
    code: 'PETI-2017/0841',
    title: 'Parliamentary Petition & Witness Dossier: Plataforma Víctimas Alvia 04155',
    institution: 'European Parliament Committee on Petitions',
    year: '2017',
    category: 'Court Filings',
    summary:
      'Compiled victim testimony, independent engineering counter-reports, and forensic timelines submitted in Brussels.',
  },
];
