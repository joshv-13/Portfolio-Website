// Everything on the About page that changes over time lives here.

export const experience = [
  {
    date: 'Sept 2026 — Present',
    title: 'Teaching Assistant — Probability & Statistics',
    org: 'University of Waterloo — ECE 203',
    bullets: [
      'Help students make sense of probability and statistics',
      'Grade assignments and provide feedback on probability models, random variables, and statistical methods.',
    ],
  },
  {
    date: 'May 2026',
    title: 'Started My Master’s at Waterloo',
    org: 'University of Waterloo — Electrical and Computer Engineering',
    bullets: [
      'Began my MASc under the supervision of Professor George Shaker, focusing on radar sensing and electromagnetics.',
      'Excited to build on my biomedical engineering background and explore new ways to combine RF hardware, signal processing, and machine learning.',
    ],
  },
  {
    date: 'May 2025 — May 2026',
    title: 'A Year to Travel',
    org: 'Travel & Personal Development',
    bullets: [
      'Took a year off to travel — spent some time exploring beyond the lab.',
      'Check out the photography section for a few shots of the places I got to visit',
    ],
  },
  {
    date: 'July 2025',
    title: 'Design Contest Presentation',
    org: 'IEEE AP-S Student Design Contest (IEEE Antennas & Propagation Conference)',
    bullets: [
      'Presented a multi-radar tracking system with a novel lens design to narrow beamwidth and track people across a room.',
      'Walked away with 3rd Place — which feels very good at an international antenna conference.',
    ],
  },
  {
    date: 'Jan 2025 — May 2025',
    title: 'Hardware Engineer',
    org: 'Evertz Microsystems (Burlington, ON)',
    bullets: [
      'Designed and tested high-speed routing PCBs for professional broadcast equipment — where signal integrity really matters.',
      'Ran power integrity simulations and validated them on real hardware (the best kind of confirmation).',
      'Resolved 30+ sourcing and power-circuit design issues without setting anything on fire.',
    ],
  },
  {
    date: 'Jan 2025',
    title: 'First Conference Presentation',
    org: 'IEEE LAMC (San Juan, Puerto Rico)',
    bullets: [
      'Presented my first conference paper — radar systems, healthcare applications, and 30+ people staring at my slides.',
    ],
  },
  {
    date: 'Sept 2024 — Apr 2025',
    title: 'AI Medication Assistant & Smart Pillbox',
    org: 'University of Guelph — Undergraduate Project',
    bullets: [
      'Prototyped a computer-vision smart pillbox to verify medication adherence (because “I took it” isn’t data).',
      'Built an LLM-powered interface to track dosage, symptoms, and interactions — bridging hardware with conversational AI.',
    ],
  },
  {
    date: 'May 2024 — Jan 2025',
    title: 'Machine Learning & Radar Research',
    org: 'University of Waterloo — Wireless Sensors & Devices Lab',
    bullets: [
      'Built a privacy-preserving radar system to monitor activity in long-term care homes — no cameras, just physics.',
      'Pushed classification accuracy to ~95% with deep learning models that survived noise, multipath, and reality.',
      'Collected data from 10+ participants and engineered the full preprocessing pipeline from raw radar to usable insight.',
    ],
  },
  {
    date: 'Sept 2022 — May 2024',
    title: 'Mechanical Engineer',
    org: 'University of Guelph Robotics Team',
    bullets: [
      'Led a full redesign of a competition robotic arm — equal parts CAD, stress analysis, and “why is this vibrating?”',
    ],
  },
  {
    date: 'Jan 2023 — Aug 2023',
    title: 'R&D Engineer',
    org: 'Accelovant Technologies (North Vancouver, BC)',
    bullets: [
      'Built custom SFP modules and fiber-optic temperature probes — tiny hardware, big consequences.',
      'Automated 50+ SolidWorks drawings with a Visual Basic macro because clicking the same button 50 times is unacceptable.',
      'Designed a Bed-of-Nails test fixture that improved QC for 5,000+ PCBs per year.',
    ],
  },
  {
    date: 'Sept 2021 — May 2022',
    title: 'Engineering Peer Helper',
    org: 'University of Guelph',
    bullets: [
      'Helped fellow engineers survive midterms, group projects, and existential crises — mostly through better time management.',
    ],
  },
  {
    date: 'Sept 2020 — May 2025',
    title: 'B.Eng. Biomedical Engineering (Major)',
    org: 'University of Guelph',
    bullets: [
      'Five years of circuits, signals, and controlled chaos — finished with a 3.71 GPA and a mild addiction to signal processing.',
      'Learned to love Fourier transforms, feedback loops, biomedical signals, and building things that actually work in the real world.',
    ],
  },
]

export const publications: { title: string; authors?: string; venue: string; link?: string }[] = [
  {
    title: 'Activity Monitoring System for Long-Term Care Bathrooms Using mm-Wave FMCW Radar',
    authors: 'J. Visser, H. Abedi, G. Shaker',
    venue: 'IEEE Sensors Journal, 2026',
    link: 'https://doi.org/10.1109/JSEN.2026.3693940',
  },
  {
    title: 'Modified GRIN Luneburg Lens for High-Efficiency Millimeter-Wave Multi-Radar Sensing',
    authors: 'M. O. Bagheri, V. Leong, J. Chow, J. Visser, G. Shaker',
    venue: 'EuCAP, 2026',
    link: 'https://doi.org/10.23919/EuCAP68105.2026.11612377',
  },
  {
    title: 'AI-Based Activity Monitoring in Washrooms Using Low-Resolution Radar',
    authors: 'J. Visser, H. Abedi, S. Karmani, G. Shaker',
    venue: 'IEEE LAMC, 2025',
    link: 'https://doi.org/10.1109/LAMC63321.2025.10880536',
  },
  {
    title: 'Validating mm-Wave Radar System for Fall Detection in Washrooms',
    authors: 'J. Hall, J. B. Bae, J. Visser, H. Abedi, G. Shaker',
    venue: 'IEEE HI-POCT, 2024',
    link: 'https://doi.org/10.1109/HI-POCT64255.2024.10876204',
  },
  {
    title: 'Millimeter-Wave Multi-Radar Tracking System Utilizing a Modified GRIN Luneburg Lens',
    authors: 'M. O. Bagheri, J. Chow, J. Visser, V. Leong, G. Shaker',
    venue: 'Submitted to IEEE Transactions on Antennas and Propagation',
    link: 'https://arxiv.org/abs/2601.12629',
  },
  {
    title: 'Reflectarray-Assisted Radar Gesture Sensing for Touchless Access: Principles, Design, and Demonstration',
    venue: 'Submitted to IEEE Sensors Magazine',
  },
]

export const awards = [
  { title: 'NSERC Canada Graduate Research Scholarship — Master’s (CGRS M)', year: '2026', summary: 'Awarded in support of my master’s research in radar sensing and electromagnetics at the University of Waterloo.' },
  { title: 'President’s Graduate Scholarship — University of Waterloo', year: '2026', summary: 'Awarded by the University of Waterloo in recognition of receiving an NSERC Canada Graduate Research Scholarship.' },
  { title: '3rd Place & Semifinalist — IEEE AP-S Student Design Contest', year: '2025', summary: 'International design contest recognition for technical system design.' },
  { title: 'Rising Stars Research Fellow — University of Waterloo', year: '2024', summary: 'Competitive fellowship recognizing high-potential graduate researchers.' },
  { title: 'MITACS Accelerate Intern', year: '2024', summary: 'Industry–academia research internship focused on applied R&D.' },
  { title: 'Dean’s Honour List — University of Guelph (All Semesters)', year: '2020–2025', summary: 'Awarded for consistent academic excellence across all semesters.' },
  { title: 'Undergraduate Entrance Scholarship — University of Guelph', year: '2020', summary: 'Merit-based entrance scholarship for academic achievement.' },
]

export const skills = [
  { group: 'Programming', items: 'Python (PyTorch, Keras, TensorFlow, OpenCV, NumPy, scikit-learn), MATLAB, basic C' },
  { group: 'RF and electromagnetics', items: 'mmWave FMCW radar, antenna and reflectarray design, Ansys HFSS, Ansys Perceive EM, Keysight ADS and Momentum' },
  { group: 'Electronics', items: 'Digital circuit design, PCB layout, Altium, LTspice, debugging' },
  { group: 'Mechanical', items: 'SolidWorks, rapid prototyping, soldering, 3D printing' },
]
