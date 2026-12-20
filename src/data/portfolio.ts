/*
 * Content of the PDF portfolio (printed from /portfolio-print). Each project is told as
 * a short story: what I built, how I did it, and why it is interesting, with the one or
 * two figures and the table that carry the result. Order is the order in the PDF.
 * Figure paths are relative to media/images.
 */
export type PortfolioFigure = { src: string; caption: string; wide?: boolean }
export type PortfolioTable = { caption?: string; head: string[]; rows: string[][]; highlight?: number }

export type PortfolioProject = {
  slug: string
  /** Short title for the PDF; the site keeps its own. */
  title: string
  context: string
  built: string
  role?: string
  how: string[]
  figures: PortfolioFigure[]
  table?: PortfolioTable
  why: string
}

export const portfolio: PortfolioProject[] = [
  {
    slug: 'Video-to-Virtual-Radar',
    title: 'Teaching a radar to recognize gestures with a digital twin',
    context: 'Master’s research, University of Waterloo · 2026',
    built:
      'A digital twin that turns ordinary video of a hand gesture into simulated 60 GHz radar data, then calibrates that simulation with a handful of real recordings so a classifier trained on it works on people it has never seen.',
    how: [
      'Reconstructed body motion from video (GVHMR), varied it with motion diffusion (SinMDM), and simulated the radar with a GPU ray tracer (Ansys Perceive EM).',
      'Recorded 15 paired radar and camera clips so simulation and measurement show the exact same gesture, then compared them domain by domain.',
      'Found that distance and speed already matched, but direction did not: the real person scatters the wave in ways a rigid 3D mesh cannot.',
      'Closed the gap two ways: a scattering randomizer fitted to real phase statistics, and a "background transplant" that adds real idle radar frames to every simulated one.',
    ],
    figures: [
      { src: 'projects/video-to-virtual-radar/pipeline.png', caption: 'From a video frame to a simulated radar signature for one Push gesture.', wide: true },
    ],
    table: {
      caption: 'Gesture recognition on six unseen people (macro-F1, 1 = perfect), trained with 50 real recordings per gesture.',
      head: ['Training data', 'Score'],
      rows: [
        ['Real recordings only', '0.37'],
        ['+ simulation with a matched noise floor', '0.76'],
        ['+ background transplant', '0.85'],
        ['+ background transplant and scattering randomizer', '0.86'],
      ],
      highlight: 3,
    },
    why:
      'The most important things to detect, like falls, are the hardest to record safely. Showing where a simulator falls short, and that a few real recordings can fix it, is a step toward training radar systems mostly in simulation.',
  },
  {
    slug: 'Patch-Array-Antenna',
    title: 'A low-profile satellite antenna for a truck roof',
    context: 'Graduate course project (ECE 770), University of Waterloo · 2026',
    built:
      'A 1.6 mm thick, 2 × 2 array of microstrip patch antennas at 1575 MHz (the GPS band) that points straight up and is circularly polarized, so the link works however the truck is turned. Designed and simulated in Ansys HFSS.',
    how: [
      'Compared five antenna types against the size limits (25 × 25 cm, 10 cm tall) and picked a patch array for its flat profile and upward beam.',
      'Sized the patches from transmission-line theory, then cut two opposite corners of each patch to produce circular polarization from a single feed.',
      'When the textbook single-feed design failed in simulation, added an unpowered "passive" probe that rebalanced the patch’s two modes.',
    ],
    figures: [
      { src: 'projects/patch-array-antenna/geometry.png', caption: 'Final layout. Red: the driven feed. Green: the passive probe that fixed the polarization.' },
      { src: 'projects/patch-array-antenna/rhcp-gain.png', caption: 'Gain toward the satellite peaks near 8.5 dB at 1575 MHz.' },
    ],
    table: {
      caption: 'The passive probe was the fix. Axial ratio measures how circular the polarization is (below 3 dB is good).',
      head: ['Feed', 'Axial ratio', 'Reflection', 'Gain'],
      rows: [
        ['Single driven feed', '8.4 dB', '−4.0 dB', '—'],
        ['Driven feed + passive probe', '1.42 dB', '−15.4 dB', '8.56 dBi'],
      ],
      highlight: 1,
    },
    why:
      'It shows the full antenna design loop, from requirements to theory to full-wave optimization, and a case where the standard approach did not work and a small change did.',
  },
  {
    slug: 'Blind-Corner-Sensing',
    title: 'One radar that sees around a blind corner',
    context: 'Research collaboration, University of Waterloo · 2026',
    built:
      'A sensing node for factory intersections where people and mobile robots can’t see each other. A printed reflecting surface, placed 2 cm from a 60 GHz radar, redirects part of its beam down the second corridor, so one radar watches both.',
    role: 'Team project; I’m second author on the paper.',
    how: [
      'Tested the surface against two baselines, the bare radar and a same-size copper sheet, with a corner reflector at fixed positions.',
      'Tracked people and a Clearpath Husky robot through both views, and classified them from how their Doppler signature changes over time.',
      'Ran 30 entry trials at a real indoor blind intersection.',
    ],
    figures: [
      { src: 'projects/blind-corner-sensing/intersection-setup.png', caption: 'The test intersection: direct view in red, redirected view in blue.' },
      { src: 'projects/blind-corner-sensing/micro-doppler.png', caption: 'A walking person (left) has a broader, changing Doppler signature than the robot (right).' },
    ],
    table: {
      head: ['Result', 'Value'],
      rows: [
        ['Signal gain behind the module vs. the bare radar', '33–41 dB'],
        ['Detection range through the surface', 'people 4.2–4.4 m, robot 5.3 m'],
        ['Human vs. robot accuracy, direct / through the surface', '84.5% / 79.6%'],
        ['Intersection trials detected', '30 of 30'],
      ],
    },
    why:
      'It replaces two radars with one at every intersection, and the redirected view keeps almost all of the information the direct view has.',
  },
  {
    slug: 'Touchless-Access-Reflectarray',
    title: 'Touchless gestures on both sides of a door, with one radar',
    context: 'Research collaboration, University of Waterloo · 2026',
    built:
      'A gesture interface for doors in care settings: wave or swipe instead of touching a shared button. A printed reflectarray beside the radar creates a second sensing region on the other side, so one sensor serves both.',
    role: 'Team project; I’m second author on the tutorial paper.',
    how: [
      'Designed the processing around four features with a physical meaning: peak motion power, number of motion peaks, how rhythmic the motion is, and how concentrated its spectrum is.',
      'Classified still, wave and swipe with a three-nearest-neighbour model.',
      'Compared the reflectarray against a metal sheet and no surface.',
    ],
    figures: [
      { src: 'projects/touchless-access-reflectarray/gesture-examples.png', caption: 'Still, wave and swipe, with the Doppler signatures measured through the reflectarray.', wide: true },
    ],
    table: {
      caption: '162 gestures recorded through the redirected path: 90.7% overall, 93.4% balanced accuracy.',
      head: ['Gesture', 'Recordings', 'Recognized'],
      rows: [
        ['Still', '33', '93.9%'],
        ['Wave', '34', '100%'],
        ['Swipe', '95', '86.3%'],
      ],
    },
    why:
      'It avoids both contact with shared controls and cameras in private spaces, and the same idea extends to any place one sensor needs to cover two regions.',
  },
  {
    slug: 'Activity-Monitoring',
    title: 'Fall detection and activity recognition without a camera',
    context: 'Research, University of Waterloo · 2024–2025 · IEEE Sensors Journal',
    built:
      'A privacy-preserving monitoring system for long-term care that recognizes everyday activities and detects falls from a single low-cost 60 GHz radar, with no camera and nothing to wear.',
    how: [
      'Collected about 503,000 labelled radar frames from 10 participants in three rooms.',
      'Turned the raw signal into range–Doppler and range–elevation maps, so the model sees both motion and posture.',
      'Trained a CNN–LSTM, gated by occupancy and multi-person checks, and used transfer learning to adapt to a new room with little data.',
    ],
    figures: [
      { src: 'projects/ltc-bathroom-radar/fig4-processing.png', caption: 'Processing pipeline, from raw radar data to heatmaps and a prediction.', wide: true },
    ],
    table: {
      head: ['Room', 'Activity accuracy'],
      rows: [
        ['Room 1', '94.8%'],
        ['Room 2', '98.5%'],
        ['Room 3', '95.3%'],
        ['Fall detection precision', '~95%'],
      ],
    },
    why:
      'Falls are a leading cause of injury in care homes, and the rooms where they happen are the ones where cameras are least acceptable.',
  },
  {
    slug: 'Multi-Radar',
    title: 'Five synchronized radars for 140° room coverage',
    context: 'Research collaboration, University of Waterloo · 2025 · EuCAP',
    built:
      'A real-time tracking and fall-detection system that combines five 60 GHz radars around a 3D-printed GRIN lens for continuous 140° coverage, tested at the Schlegel–UW Research Institute for Aging.',
    role: 'The lens was designed by teammates. I built the radar configuration, signal acquisition, synchronization, fall-detection logic and the live interface.',
    how: [
      'Ran one Python process per radar with shared-memory queues, so all five sample in parallel and stay aligned in time.',
      'Calibrated each radar against its own baseline and fused detections into five zones.',
      'Wrote a fall state machine: a person who disappears from a zone and does not reappear within 10–20 s triggers an alert.',
    ],
    figures: [
      { src: 'projects/multi-radar/system-architecture.png', caption: 'Five radars arranged around the lens.' },
      { src: 'projects/multi-radar/gui-screenshot.png', caption: 'The live interface showing active zones and detection state.' },
    ],
    why:
      'The lens adds about 12 dB of gain per radar (roughly four times the range), and the software turns five separate sensors into one dependable system.',
  },
  {
    slug: 'medially-smart-pillbox',
    title: 'MediAlly: a smart pillbox for long-term care',
    context: 'Capstone design project, University of Guelph · 2025',
    built:
      'A prototype pillbox that only opens for the right resident, checks that the medication is taken, logs every event for staff, and answers medication questions by voice.',
    role: 'I worked mainly on the computer-vision verification and on integrating the modules into one working system.',
    how: [
      'Face recognition before dispensing, and a pose-based LSTM that recognizes the motion of taking a pill.',
      'Locked, servo-driven compartments controlled by a Raspberry Pi, with vision on a BeagleBone AI.',
      'A Firebase back end and staff interface, plus a voice assistant: speech-to-text, intent routing, retrieval, then an LLM response.',
    ],
    figures: [
      { src: 'projects/medially/exploded-view.png', caption: 'Exploded view of the prototype.' },
      { src: 'projects/medially/pose-and-face.png', caption: 'Face verification and pose landmarks used to check intake.' },
    ],
    table: {
      head: ['Check', 'Result'],
      rows: [
        ['Face verification (10 trials)', '0 false accepts, 1 false reject'],
        ['Intake recognition', '~80%'],
        ['Prototype bill of materials', '~$521 CAD'],
      ],
    },
    why:
      'Medication errors grow when care homes are short-staffed. The prototype shows verification and logging can be built into the device instead of added on later.',
  },
  {
    slug: 'glideguard-retractable-needle',
    title: 'GlideGuard: a needle tip that covers itself',
    context: 'Design project, University of Guelph · 2024',
    built:
      'A spring-loaded sheath that clips onto any standard syringe and automatically covers the needle the moment it leaves the skin, to prevent needlestick injuries during recapping and disposal.',
    role: 'Team design project. I contributed to concept selection, the mechanism and the engineering justification.',
    how: [
      'Chose a sliding sheath over a needle that retracts into the syringe, so it works with standard Luer-lock syringes.',
      'Designed a pen-style latch that holds the sheath back during injection and releases against the skin.',
      'Sized the spring and checked stresses so it reliably overcomes friction without overloading the latch tabs.',
    ],
    figures: [
      { src: 'projects/glideguard/three-stage.png', caption: 'Shipped covered, latched open for injection, then automatically re-covered.', wide: true },
    ],
    why:
      'Most needlestick injuries happen after the injection. A cheap, molded add-on that needs no change in technique could prevent them without replacing existing syringes.',
  },
]
