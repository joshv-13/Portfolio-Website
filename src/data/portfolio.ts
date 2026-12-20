/*
 * Content of the PDF portfolio (printed from /portfolio-print). Each project fills one
 * page and is told as a short story: the problem, what I built, how I did it, the
 * results, and why it is interesting, with the figures that carry the result.
 * Order is the order in the PDF. Figure paths are relative to media/images.
 */
export type PortfolioFigure = { src: string; caption: string; wide?: boolean }
export type PortfolioTable = { caption?: string; head: string[]; rows: string[][]; highlight?: number }

export type PortfolioProject = {
  slug: string
  /** Short title for the PDF; the site keeps its own. */
  title: string
  context: string
  problem: string
  built: string
  role?: string
  how: string[]
  figures: PortfolioFigure[]
  /** 'side': the first figure on the left, the others stacked on the right. */
  layout?: 'side'
  table?: PortfolioTable
  why: string
  learned: string[]
}

export const portfolio: PortfolioProject[] = [
  {
    slug: 'Video-to-Virtual-Radar',
    title: 'Teaching a radar to recognize gestures with a digital twin',
    context: 'Master’s research, University of Waterloo · 2026',
    problem:
      'Radar can recognize how people move without a camera, but a learned model needs lots of labelled examples, and the cases that matter most, like falls or rare movements, are unsafe or impractical to record. Simulation could supply them, but only if simulated radar data looks like the real thing.',
    built:
      'A digital twin that turns ordinary video of a hand gesture into simulated 60 GHz radar data, then calibrates that simulation with a handful of real recordings so a classifier trained on it works on people it has never seen.',
    how: [
      'Reconstructed 3D body motion from monocular video (GVHMR), fitted it to a body mesh with realistic hands, and generated variations with motion diffusion (SinMDM).',
      'Simulated the radar’s raw signal on all three receivers with a GPU ray tracer (Ansys Perceive EM), matching the real sensor’s settings exactly.',
      'Recorded 15 paired radar and camera clips so simulation and measurement show the same gesture, then compared them one measurement at a time: distance, speed, angle and phase.',
      'Found that distance and speed already matched (correlations of 0.88 and 0.90), but direction did not: the real hand, arm and body scatter the wave in ways a rigid mesh cannot.',
      'Closed the gap two ways: a scattering randomizer fitted to the real phase statistics, and a “background transplant” that adds real idle radar frames to every simulated one.',
      'Trained a CNN–LSTM on range–Doppler and angle maps and tested it on six people it never saw, over three random seeds.',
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
        ['+ transplant and scattering randomizer', '0.86'],
      ],
      highlight: 3,
    },
    why:
      'Showing exactly where a simulator falls short, and that the same few recordings used for training can fix it, is a step toward training radar systems mostly in simulation, including for events nobody can safely stage.',
    learned: [
      'Check a simulation measurement by measurement; the overall picture can look right while one part is badly off.',
      'Classifiers find shortcuts: mine learned each person’s idle movements, and mixing backgrounds across gestures removed most of that.',
    ],
  },
  {
    slug: 'Patch-Array-Antenna',
    title: 'A low-profile satellite antenna for a truck roof',
    context: 'Graduate course project (ECE 770), University of Waterloo · 2026',
    problem:
      'A truck needs to transmit to a satellite directly overhead at 1575 MHz, the GPS band. The antenna has to sit on a 35 × 35 cm metal box, fit in 25 × 25 cm and stay under 10 cm tall, and keep working however the truck is turned.',
    built:
      'A 1.6 mm thick, 2 × 2 array of microstrip patch antennas that beams straight up with right-hand circular polarization, designed from first principles and optimized in Ansys HFSS.',
    how: [
      'Compared five antenna types (single patch, crossed dipole, helix, Fabry–Pérot cavity, patch array) against size, beam direction and feed complexity, and chose the patch array.',
      'Picked a low-loss Rogers RO3003 substrate and sized each patch at 54.5 mm from transmission-line theory, refined to 54.2 mm in simulation.',
      'Cut two opposite corners (7.4 mm) of each square patch, which splits its two modes so a single feed can excite them 90° apart: circular polarization.',
      'When the textbook single-feed design came out unbalanced, and adding a second active feed made it worse, I added an unpowered “passive” probe rotated 90° that loads both modes evenly.',
      'Swept feed position, corner size and probe placement in HFSS to trade off matching, polarization and bandwidth.',
    ],
    figures: [
      { src: 'projects/patch-array-antenna/geometry.png', caption: 'Final layout. Red: the driven feed. Green: the passive probe that fixed the polarization.' },
      { src: 'projects/patch-array-antenna/axial-ratio.png', caption: 'Axial ratio: 1.42 dB at 1575 MHz, under the 3 dB line from 1561 to 1585 MHz.' },
      { src: 'projects/patch-array-antenna/rhcp-gain.png', caption: 'Gain toward the satellite peaks near 8.5 dB at 1575 MHz.' },
    ],
    layout: 'side',
    table: {
      caption: 'Axial ratio measures how circular the polarization is: below 3 dB is the target. All results are simulated.',
      head: ['Metric', 'Target', 'Achieved'],
      rows: [
        ['Axial ratio, single feed', '< 3 dB', '8.4 dB'],
        ['Axial ratio, with passive probe', '< 3 dB', '1.42 dB'],
        ['Reflection (match to 50 Ω)', '< −10 dB', '−15.4 dB'],
        ['Peak gain toward zenith', '> 5 dBi', '8.56 dBi'],
        ['Radiation efficiency', '> 90%', '97.4%'],
        ['Bandwidth: impedance / polarization', '—', '60 / 23 MHz'],
      ],
      highlight: 1,
    },
    why:
      'It covers the whole antenna design loop, from requirements to theory to full-wave optimization, including a case where the standard approach didn’t work and a small, unconventional change did.',
    learned: [
      'Circular polarization, not impedance matching, limited the usable bandwidth.',
      'More gain isn’t free: a bigger aperture narrows the beam and makes the link sensitive to the truck tilting.',
    ],
  },
  {
    slug: 'Blind-Corner-Sensing',
    title: 'One radar that sees around a blind corner',
    context: 'Research collaboration, University of Waterloo · 2026',
    problem:
      'At factory intersections, walls and shelving hide approaching people and mobile robots from each other until the last moment. The obvious fix, one radar per corridor, doubles the hardware, wiring and calibration at every corner.',
    built:
      'A single sensing node that watches both corridors. A printed 112-element reflecting surface, placed 2 cm from a 60 GHz radar, redirects part of its beam down the second corridor while the radar keeps its direct view of the first.',
    role: 'Team project; I’m second author on the paper.',
    how: [
      'Because the surface sits so close, its phase pattern was designed for the curved wave of a nearby source rather than a distant one, and checked in a full-aperture simulation.',
      'Measured a corner reflector at fixed angles and ranges with three setups: the radar with the surface, a same-size copper sheet, and the bare radar.',
      'Detected and tracked people and a Clearpath Husky robot through both views, frame by frame.',
      'Classified human versus robot from how the Doppler signature varies over time: walking limbs spread energy across speeds, a rigid robot does not. An SVM, cross-validated by recording.',
      'Ran 30 entry trials at a real indoor blind intersection with two people and the robot.',
    ],
    figures: [
      { src: 'projects/blind-corner-sensing/intersection-setup.png', caption: 'The test intersection: direct view in red, redirected view in blue.' },
      { src: 'projects/blind-corner-sensing/corner-reflector-snr.png', caption: 'Corner-reflector signal strength. Top: the direct corridor. Bottom: the hidden corridor, where the bare radar (green) sees almost nothing.' },
    ],
    table: {
      head: ['Result', 'Value'],
      rows: [
        ['Signal gain in the hidden corridor vs. bare radar', '33–41 dB'],
        ['Direct-view signal kept vs. copper sheet', 'higher at 11 of 14 spots'],
        ['Detection range through the surface', 'people 4.3 m, robot 5.3 m'],
        ['Human vs. robot accuracy, direct / redirected', '84.5% / 79.6%'],
        ['Intersection trials detected', '30 of 30'],
        ['People correctly classified at the corner', '94–100%'],
      ],
    },
    why:
      'It replaces two radars with one at every intersection, and the redirected view keeps almost all of the information the direct view has, so the same software works on both.',
    learned: [
      'A copper sheet also reaches the hidden corridor, but costs much more of the direct view; the designed surface is what makes the trade worthwhile.',
      'Still open: telling which corridor a return came from, and classifying robots as reliably as people.',
    ],
  },
  {
    slug: 'Touchless-Access-Reflectarray',
    title: 'Touchless gestures on both sides of a door, with one radar',
    context: 'Research collaboration, University of Waterloo · 2026 · IEEE Sensors Magazine (submitted)',
    problem:
      'In care homes, shared door buttons spread germs and cameras raise privacy concerns. A radar can recognize a wave or a swipe without either, but a radar mounted on one side of a door only sees that side.',
    built:
      'A gesture interface that serves both sides of a doorway with one radar. A printed reflectarray beside the sensor creates a second sensing region behind it, and a small, interpretable classifier recognizes still, wave and swipe.',
    role: 'Team project; I’m second author on the tutorial paper.',
    how: [
      'Used the same fixed 112-cell, 60 GHz surface as the blind-corner node, held 20 mm from the radar by a printed fixture.',
      'Followed the full path radar → surface → hand → surface → radar to explain the apparent range, Doppler and polarization of the redirected echo.',
      'Designed four features with a physical meaning: peak motion power, number of motion peaks, how rhythmic the motion is, and how concentrated its spectrum is.',
      'Classified the gestures with a three-nearest-neighbour model, grouping evaluation by recording so the same recording never appears in training and test.',
      'Compared the reflectarray against a metal sheet and no surface while a participant waved for 30 s each.',
    ],
    figures: [
      { src: 'projects/touchless-access-reflectarray/gesture-examples.png', caption: 'Still, wave and swipe, with the Doppler signatures measured through the reflectarray.', wide: true },
    ],
    table: {
      caption: '162 gestures recorded through the redirected path, at about 1.5 m: 90.7% overall, 93.4% balanced accuracy.',
      head: ['Gesture', 'Recordings', 'Recognized'],
      rows: [
        ['Still', '33', '93.9%'],
        ['Wave', '34', '100%'],
        ['Swipe', '95', '86.3%'],
        ['Visibility vs. no surface / metal sheet', '', '+3.9 / +2.2 dB'],
      ],
    },
    why:
      'It avoids both contact with shared controls and cameras in private spaces, and the paper doubles as a tutorial that walks an engineer from radar basics to a working design.',
    learned: [
      'Most errors were swipes mistaken for standing still: a swipe across the beam has little motion toward the radar.',
      'A simple model with physically meaningful features is easier to trust and debug than a black box on 162 examples.',
    ],
  },
  {
    slug: 'Activity-Monitoring',
    title: 'Fall detection and activity recognition without a camera',
    context: 'Research, University of Waterloo · 2024–2025 · IEEE Sensors Journal',
    problem:
      'Falls are a leading cause of injury in long-term care, and many happen in washrooms, exactly where cameras are unacceptable and residents may not wear a device. Staff need to know when someone has fallen without anyone being watched.',
    built:
      'A privacy-preserving monitoring system that recognizes seven everyday activities and detects falls using one low-cost 60 GHz radar, validated in three different rooms.',
    how: [
      'Mounted an Infineon BGT60TR13C radar about 2 m high, angled down over the sink and toilet, and collected about 503,000 labelled frames from 10 participants in three rooms.',
      'Processed the raw signal into range–Doppler maps (motion) and range–elevation maps from Capon beamforming (posture), since activities like sitting barely move.',
      'Benchmarked classic machine learning against deep learning and chose a CNN–LSTM: the CNN reads each map, the LSTM follows them over time.',
      'Built a three-stage workflow, occupancy → multiple people → activity, so the model only runs when it should, and smoothed predictions with majority voting.',
      'Used transfer learning to adapt the model to a new room with only a few labelled examples per activity.',
    ],
    figures: [
      { src: 'projects/ltc-bathroom-radar/fig4-processing.png', caption: 'Processing pipeline, from raw radar data to heatmaps, a prediction and room adaptation.', wide: true },
    ],
    table: {
      head: ['Room', 'Activity accuracy'],
      rows: [
        ['Room 1 (training room)', '94.8%'],
        ['Room 2', '98.5%'],
        ['Room 3', '95.3%'],
        ['Fall detection precision', '~95%'],
      ],
    },
    why:
      'It shows that a single inexpensive sensor can give care staff the alerts they need in the one room where a camera is never an option.',
    learned: [
      'Without adaptation, accuracy dropped sharply in a new room, because geometry and reflections change; transfer learning recovered it.',
      'Posture from the elevation map mattered as much as motion for the quiet activities.',
    ],
  },
  {
    slug: 'Multi-Radar',
    title: 'Five synchronized radars for 140° room coverage',
    context: 'Research collaboration, University of Waterloo · 2025 · EuCAP',
    problem:
      'A single small radar covers a narrow slice of a room, leaving blind spots where a fall can go unnoticed. Covering a whole room means running several radars together, in real time, without gaps or conflicting readings.',
    built:
      'A real-time tracking and fall-detection system that combines five 60 GHz radars around a 3D-printed GRIN lens for continuous 140° coverage, tested at the Schlegel–UW Research Institute for Aging.',
    role: 'The lens was designed by teammates. I built the radar configuration, signal acquisition, synchronization, fall-detection logic and the live interface.',
    how: [
      'Configured five radars 28° apart around the 10 cm lens, each sweeping 58–63 GHz with 16 chirps per 50 ms frame.',
      'Ran one Python process per radar with shared-memory queues, so all five sample in parallel and stay aligned in time.',
      'Calibrated each radar against its own empty-room baseline and set an adaptive threshold about 0.75 dB above it, then fused detections into five zones.',
      'Wrote a fall state machine: presence, persistence check, then a 10–20 s disappearance timer per zone before raising an alert.',
      'Built a live interface showing the active zones and detection state, which also made debugging in the field possible.',
    ],
    figures: [
      { src: 'projects/multi-radar/system-architecture.png', caption: 'Five radars arranged around the lens, feeding one data-acquisition system.' },
      { src: 'projects/multi-radar/gui-screenshot.png', caption: 'The live interface: zone 1 active as a person walks through it.' },
    ],
    table: {
      head: ['Result', 'Value'],
      rows: [
        ['Coverage', '140°, no gaps'],
        ['Gain from the lens, per radar', '~12 dB'],
        ['Detection range gain', '~4×'],
        ['Zone-to-zone tracking', 'smooth hand-off'],
      ],
    },
    why:
      'The lens extends each radar’s reach about four times, and the software turns five separate sensors into one dependable system in a real clinical setting.',
    learned: [
      'Synchronizing several sensors was harder than getting any single one to work.',
      'Live visualization was essential for debugging and for staff to trust the system.',
    ],
  },
  {
    slug: 'medially-smart-pillbox',
    title: 'MediAlly: a smart pillbox for long-term care',
    context: 'Capstone design project, University of Guelph · 2025',
    problem:
      'Medication errors in long-term care rise when homes are short-staffed: doses are missed, given to the wrong person, or taken without being recorded. Residents also have questions staff don’t always have time to answer.',
    built:
      'A prototype pillbox that only opens for the right resident, checks that the medication is actually taken, logs every event for staff, and answers medication questions by voice.',
    role: 'Team project. I worked mainly on the computer-vision verification and on integrating the modules into one working system.',
    how: [
      'Face recognition confirms the resident before a compartment unlocks.',
      'A pose-based LSTM watches body landmarks over time to recognize the motion of taking a pill, so a pill removed but not taken is caught.',
      'Locked, servo-driven compartments are controlled by a Raspberry Pi, with the vision running on a BeagleBone AI.',
      'A Firebase back end and staff interface hold patient records, schedules and the event log.',
      'A voice assistant chains speech-to-text, intent routing, retrieval from the patient’s records and an LLM response, with a safe fallback for emergencies and off-topic questions.',
    ],
    figures: [
      { src: 'projects/medially/device-render.png', caption: 'The prototype: four locked compartments with servo-driven lids and an overhead camera.' },
      { src: 'projects/medially/wiring-diagram.png', caption: 'Electronics: Raspberry Pi, BeagleBone AI, servo driver and camera.' },
    ],
    table: {
      head: ['Check', 'Result'],
      rows: [
        ['Face verification (10 trials)', '0 false accepts, 1 false reject'],
        ['Pill-intake recognition', '~80%'],
        ['Prototype bill of materials', '~$521 CAD'],
      ],
    },
    why:
      'It shows verification and traceability can be designed into the device from the start, supporting staff instead of replacing them.',
    learned: [
      'In care settings a false reject matters as much as a false accept: both erode trust.',
      'Keeping perception, reasoning, actuation and the interface as separate modules is what made debugging possible.',
    ],
  },
  {
    slug: 'glideguard-retractable-needle',
    title: 'GlideGuard: a needle tip that covers itself',
    context: 'Design project, University of Guelph · 2024',
    problem:
      'Needlestick injuries are a constant risk for healthcare workers, and most happen after the injection, while recapping or disposing of the needle under time pressure. Fully retractable syringes help but replace the whole syringe and complicate inventory.',
    built:
      'A spring-loaded sheath that clips onto any standard syringe and automatically covers the needle the moment it leaves the skin.',
    role: 'Team design project. I contributed to concept selection, the mechanism and the engineering justification.',
    how: [
      'Chose a sliding sheath over a needle that retracts into the barrel, so it works with standard Luer-lock syringes and needs no change in technique.',
      'Designed a pen-style latch that holds the sheath back during injection and releases when it presses against the skin; a mirrored latch keeps the load even.',
      'Sized the compression spring to overcome friction reliably, and checked stresses so the latch tabs stay within safe limits.',
      'Designed for injection molding with few parts, a transparent sheath so dose markings stay visible, and rounded ends to avoid pinch points.',
      'Weighed the design against sharps-safety standards, sterile packaging and cost at volume.',
    ],
    figures: [
      { src: 'projects/glideguard/three-stage.png', caption: 'Shipped covered, latched open for injection, then automatically re-covered.', wide: true },
    ],
    why:
      'A cheap, molded add-on that needs no change in technique could prevent the most common needlestick injuries without replacing existing syringes.',
    learned: [
      'The best safety feature is one people don’t have to remember to use.',
      'Next steps would be durability testing of the latch and trials with nurses.',
    ],
  },
]
