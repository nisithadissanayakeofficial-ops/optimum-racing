export const clubMeta = {
  clubName: "Optimum Racing",
  societyName: "Automotive Society",
  university: "University of Peradeniya",
  faculty: "Faculty of Engineering",
  tagline: "#BUILT ON DREAMS",
  closingLine: "Join us. Build something legendary.",
  location: "Faculty of Engineering, University of Peradeniya, Peradeniya 20400, Kandy, Sri Lanka",
  contactEmail: "optimumracing@eng.pdn.ac.lk",
  pickupLocation: "Automotive Society Desk, Faculty of Engineering, Peradeniya",
  recruitmentFormUrl: "",
  recruitmentFormLabel: "Official UoP Recruitment Form",
  currency: "LKR",
  campaignTitle: "FSUK 2027 Concept Class (EV)",
  handbookCycle: "2025 / 2026 Recruitment Handbook",
  seniorTreasurer: "Dr. Indrani Kularathna"
};

export const storyBeats = {
  whoWeAre:
    "Optimum Racing is the Formula Student electric racing team of the Automotive Society at the Faculty of Engineering, University of Peradeniya.",
  whatWeBuild: {
    stageBadge: "Concept design & digital twin stage",
    honestyNote:
      "We do not have a completed physical race car yet. Our 2026 to 2027 season focuses on engineering, validating, and freezing a competition-ready electric Concept Class digital twin for IMechE Formula Student UK 2027 at Silverstone, preparing clean physical fabrication for 2028.",
    nonConfidentialHighlights: [
      {
        label: "Architecture",
        value: "Single-motor RWD EV",
        detail: "Evaluating EMRAX 228 MV, BAMOCAR PG-D3 inverter, and Drexler LSD candidates."
      },
      {
        label: "Power & Voltage Ceiling",
        value: "80 kW / 600 V DC",
        detail: "Molicel INR-21700-P45B accumulator study with Orion BMS 2 and strict section limits."
      },
      {
        label: "Target Mass & Packaging",
        value: "Under 230 kg",
        detail: "Double-wishbone suspension, 95th-percentile cockpit ergonomics, and full-car CFD aero."
      },
      {
        label: "Validation Stack",
        value: "CAD, FEA, CFD & DIL",
        detail: "SOLIDWORKS, ANSYS, OpenFOAM 2606, OptimumK, ADAMS, and IPG CarMaker Driver-in-the-Loop."
      }
    ]
  },
  whyWeDoIt: {
    headline: "Why we build at Peradeniya",
    summary:
      "Formula Student is an international engineering design competition across 20+ countries and 600+ universities worldwide. Every team operates like a real vehicle manufacturer developing a prototype evaluated for engineering rigor, cost realism, business viability, and track endurance.",
    ambition:
      "At Sri Lanka's oldest engineering faculty, Optimum Racing turns classroom theory into disciplined electric motorsport engineering while mentoring junior E/24 and E/25 undergraduates into global automotive builders."
  },
  nextMilestone: {
    code: "GATE 0 & GATE 1",
    date: "12 Dec 2026 to 22 Jan 2027",
    title: "Driver Envelope Release & Electrical Interface Baseline",
    detail:
      "Ergonomics hands over the 95th-percentile Percy reach envelope on 12 December ahead of Braking sizing lock, followed by the 22 January HV/LV boundary baseline and 19 February Faculty-audited Preliminary Design Review."
  }
};

export const careerBenefits = [
  {
    code: "01",
    title: "Practical Application",
    detail:
      "Bridge classroom theory and real-world engineering by designing, building, and testing electric race cars."
  },
  {
    code: "02",
    title: "Interdisciplinary Learning",
    detail:
      "Combine mechanical, electrical, and software engineering knowledge for holistic automotive understanding."
  },
  {
    code: "03",
    title: "Project Management",
    detail:
      "Gain hands-on experience in planning, budgeting, milestone reviews, and time management on a real engineering project."
  },
  {
    code: "04",
    title: "Industry Experience",
    detail:
      "Build engineering validation, fabrication, and compliance skills highly valued by global automotive and engineering employers."
  },
  {
    code: "05",
    title: "Networking",
    detail:
      "Connect with industry professionals, faculty advisers, and corporate sponsors leading to internships, jobs, and mentorship."
  },
  {
    code: "06",
    title: "Skill Development",
    detail:
      "Develop CAD, FEA, CFD, data analysis, programming, presentation, and leadership skills to become versatile and employable."
  }
];

export const orgStructure = {
  ceoTitle: "Team Principal / CEO",
  ceoHolder: "Malith Samarakoon · Overall strategy, Faculty Board compliance & UK delegation",
  branches: [
    {
      role: "Chief Technical Officer (CTO)",
      holder: "Anumapa Dewpura · Track A Technical Directorate",
      teams: [
        "Aerodynamics Team",
        "Powertrain Team",
        "Chassis & Structures Team",
        "Electrical & Electronics Team",
        "Vehicle Dynamics Team",
        "Manufacturing & Testing"
      ]
    },
    {
      role: "Chief Financial Officer (CFO)",
      holder: "Audited with Senior Treasurer Dr. Indrani Kularathna",
      teams: [
        "Finance Team",
        "Cost & Business Presentation"
      ]
    },
    {
      role: "Chief Operations Officer (COO)",
      holder: "Track B Commercial & Campus Operations",
      teams: [
        "Marketing & Media Team",
        "Sponsorship & Relations Team",
        "Logistics & Events Team"
      ]
    }
  ],
  trackside: {
    role: "Racing Director",
    note: "Trackside competition operations & Driver-in-the-Loop preparation",
    teams: ["Driver Team", "Pit Crew", "Data Analysis"]
  }
};

export const leadershipTeam = [
  {
    name: "Dr. Indrani Kularathna",
    batch: "Faculty Adviser & Mentor",
    category: "Mentor",
    role: "Senior Treasurer, Automotive Society",
    focus:
      "Mentors team governance, audits all sponsorship tranches and event income statements within 7 working days, and oversees Faculty Board compliance."
  },
  {
    name: "Malith Samarakoon",
    batch: "Executive Leadership",
    category: "CEO",
    role: "Team Principal / Chief Executive Officer (CEO)",
    focus:
      "Leads overall club direction, Faculty Board compliance, design gate sign-off, sponsor partnerships, and FSUK 2027 delegation readiness."
  },
  {
    name: "Anumapa Dewpura",
    batch: "Executive Leadership",
    category: "CTO",
    role: "Chief Technical Officer (CTO)",
    focus:
      "Directs the Track A Technical Directorate across all six engineering departments, AI research pairs, and full-vehicle CAD/FEA/CFD integration."
  },
  {
    name: "Sansith Marshall",
    batch: "E/22 · Official Member",
    category: "Lead",
    role: "Marketing and Finance Section Representative",
    focus:
      "Leads Track B operations, corporate sponsorship pitches, STEM grants, Business Plan Presentation, and campus motorsport events."
  },
  {
    name: "Sasitha",
    batch: "Electronics Lead",
    category: "Lead",
    role: "Electronics Section Head",
    focus:
      "Oversees the 8-member Electronics division covering LV power tree, VCU architecture, dual CAN network, shutdown safety, and ESF evidence."
  }
];

export const memberComposition = [
  { label: "Total active roster", value: "64", note: "Undergraduates across E/22 to E/25 batches" },
  { label: "Official members", value: "27", note: "Core section representatives and subsystem leads" },
  { label: "Active volunteers", value: "37", note: "Junior builders training toward 2028 physical EV fabrication" },
  { label: "Club sections", value: "12", note: "Track A engineering, AI research, and Track B operations" }
];

export const divisions = [
  {
    id: "battery",
    name: "Battery pack",
    headcount: "8 members (4 official, 4 volunteers)",
    zoneLabel: "HV accumulator (TSAC), Molicel P45B cells, and Orion BMS 2",
    summary:
      "Develops the tractive system accumulator concept using Molicel INR-21700-P45B cells and Orion BMS 2, reassessing the historical 2024 140s6p baseline against 2027 mechanical section limits and dual-mode cooling.",
    tools: "FreeCAD, SOLIDWORKS, OpenFOAM 2606 CFD, MATLAB Simulink, Orion BMS 2",
    firstSemester:
      "Review EV5 accumulator rules, clean single-cell CAD meshes for OpenFOAM CFD, and map distributed thermistor coverage across at least 30 percent of cells.",
    deliverables: [
      "Mechanical section layout within 120 V DC, 6 MJ, and 12 kg per section",
      "TSAC structural FEA, aluminium wall compliance (3.2 mm bottom / 2.3 mm walls), and fire barriers",
      "Dual-mode stationary fan plus moving aerodynamic cooling concept and FMEA"
    ]
  },
  {
    id: "electronics",
    name: "Electronics",
    headcount: "8 members (4 official, 4 volunteers)",
    zoneLabel: "12 V LV tree, VCU candidate, dual CAN bus, and safety shutdown",
    summary:
      "Architects the low-voltage power tree, dual CAN network, dashboard interface, and independent safety shutdown circuit (SDC) including IMD, TSAL, APPS, and BSPD plausibility logic.",
    tools: "Altium Designer, EasyEDA, KiCad, CAN Matrix Design, FMEA, ESA Gate Reviews",
    firstSemester:
      "Extract clause-by-clause T11 and EV3 to EV6 requirements, build the electrical component register, and model steady-state and peak LV loads.",
    deliverables: [
      "56-task Electronics Work Breakdown Structure spanning 962 planned hours",
      "MoTeC M150 EV VCU suitability review and EMRAX 228 / BAMOCAR PG-D3 interface matrix",
      "Hardwired shutdown circuit schematic discharging TS below 60 V DC in under 5 seconds"
    ]
  },
  {
    id: "dynamics",
    name: "Vehicle dynamics",
    headcount: "8 members (shared 16-member VD and Aero pool)",
    zoneLabel: "Double-wishbone suspension, steering, tyres, and chassis",
    summary:
      "Leads four 4-person squads across tyre mechanics, suspension geometry, steering, and chassis packaging to lock hardpoints by the 29 January VD Freeze and validate Lap Time Simulation inputs.",
    tools: "OptimumK, OptimumG, ADAMS, IPG CarMaker LTS, SOLIDWORKS, Ansys FEA",
    firstSemester:
      "Analyze Hoosier 16x6.0-10 tyre load sensitivity, map double-wishbone bump steer and ride-height windows, and audit whole-car mass under the 230 kg target.",
    deliverables: [
      "Controlled suspension hardpoints, steering envelope, and CAD handoff to Aero by 12 February",
      "Digital assembly sequence and structural packaging drawings for 2028 physical transition",
      "40-point Lap Time Simulation input deck and 2-page validation plan"
    ]
  },
  {
    id: "aero",
    name: "Aerodynamics",
    headcount: "8 members (7 reassigned post-VD handoff)",
    zoneLabel: "Front and rear wings, sidepod cooling ducts, and full-car CFD",
    summary:
      "Begins dedicated full-car CFD immediately after the 12 February VD handoff, optimizing front and rear wing packages, undertray, diffuser, mounting load cases, and sidepod battery cooling ducts.",
    tools: "Ansys Fluent, Ansys ACP, SimScale, OpenFOAM, SOLIDWORKS Surfacing",
    firstSemester:
      "Check mesh sensitivity on baseline wing profiles, evaluate downforce-to-drag balance with the Aero-VD AI pair, and document wing mounting brackets for the Cost BOM.",
    deliverables: [
      "Baseline and variant full-car CFD pressure, drag, and aero-balance study",
      "Aero package release (Gate 4, 19 March) with mounting load cases and Frame/Body BOM",
      "Composite laminate modeling and planned track validation matrix for static judging"
    ]
  },
  {
    id: "braking",
    name: "Braking and transmission",
    headcount: "7 members (3 official, 4 volunteers)",
    zoneLabel: "EMRAX 228 RWD concept, Drexler LSD, and dual hydraulic brakes",
    summary:
      "Sizes the single-motor rear-wheel-drive transmission evaluating EMRAX 228 MV and Drexler LSD alongside a dual-circuit hydraulic braking system engineered for dry 4-wheel lock and mechanical BOTS.",
    tools: "SOLIDWORKS CAD, Static and Thermal FEA, MATLAB, IPG CarMaker",
    firstSemester:
      "Calculate caliper piston areas, master cylinder bores, gear reduction ratios, and torque-path scatter-shield wall thicknesses for Concept SES and ESF submissions.",
    deliverables: [
      "Dual hydraulic circuit calculations for 4-wheel lock plus mechanical BOTS and BSPD logic",
      "Drivetrain static and fatigue FEA on differential mounts, casing, and half-shafts",
      "360-degree rotating-component scatter shields and regenerative braking integration"
    ]
  },
  {
    id: "ergonomics",
    name: "Ergonomics and AI",
    headcount: "4 Ergonomics plus 3 Cross-Dept AI Analysts",
    zoneLabel: "95th-percentile Percy cockpit, 5 s egress, DIL, and AI pairs",
    summary:
      "Sets the opening Gate 0 driver reach envelope on 12 December using 95th-percentile Percy manikin studies, 60 kN seat punch-through FEA, and Driver-in-the-Loop training, joined by three paired AI optimization analysts.",
    tools: "SOLIDWORKS Manikin, 60 kN Seat FEA, IPG CarMaker DIL, Python, ROS/Surrogate ML",
    firstSemester:
      "Run anthropometric cockpit reach studies, check harness tab area (60 to 90 mm squared), or join paired multi-physics sweeps across Ergo-Braking, Battery-Electronics, and Aero-VD.",
    deliverables: [
      "Gate 0 pedal, steering, and H-point envelope release ahead of braking and chassis lock",
      "5-second side egress manikin study, CONFOR head restraint check, and DIL driver preparation",
      "Three paired AI studies covering pedal ratios, thermal runaway, and surrogate wing CFD"
    ]
  },
  {
    id: "operations",
    name: "Marketing, finance, media and web",
    headcount: "17 Track B roles (15 named recruits)",
    zoneLabel: "270 static points, £8,600 fundraising, apparel, and campus events",
    summary:
      "Owns the 150-point Cost and Manufacturing report and 120-point Business Plan Presentation while running corporate sponsorships, phased fan apparel drops, sponsor portals, and flagship campus events.",
    tools: "Cost DBOM/CBOM Ledgers, Financial Models, Graphic Design, Web Dev, Social Media",
    firstSemester:
      "Build live supplier cost quotes for Frame and Body BOM, design campaign graphics for Formula Day at Pera, or ship features on the official website and sponsor hub.",
    deliverables: [
      "150-point Cost Report (CRD) and 120-point Business Plan Presentation (BPP)",
      "Milestone-gated corporate sponsorship hunt, RS/STEM grants, and audited event ledgers",
      "Motorsport Summit, Formula Day at Pera, fan apparel pilot, and sponsor digital features"
    ]
  }
];

export const teamDirectory = [
  {
    section: "Marketing",
    track: "Track B",
    members: [
      { name: "Sansith Marshall", batch: "E/22", role: "Section Representative, Sponsor Pitches and BPP Lead" },
      { name: "Thisaga Munasinghe", batch: "E/24", role: "Corporate Outreach, Summit and Formula Day Promos" },
      { name: "Suharie Perera", batch: "E/24", role: "Event PR, Guest Coordination and Campus Hype" },
      { name: "Pasindu Egodawita", batch: "E/24", role: "Fan Apparel Sales and BPP Market Research" },
      { name: "Riuwanya Wishadini", batch: "E/24", role: "Sponsor Decks and Cross-Industry Partner Liaison" }
    ]
  },
  {
    section: "Finance",
    track: "Track B",
    members: [
      { name: "Nithil Wenitha Nanayakkara", batch: "E/23", role: "FSUK Cost (DBOM/CBOM), Cashflow and Ledger" },
      { name: "P.G.T.M. Bandara", batch: "E/23", role: "Event Income Statements, UK Budget and Audits" }
    ]
  },
  {
    section: "Graphic Design and Social Media",
    track: "Track B",
    members: [
      { name: "Ameesha Perera", batch: "E/22", role: "Senior Art Direction and Sponsorship Brochures" },
      { name: "Shamil Muaz", batch: "E/25", role: "Event Flyers, Formula Day and Summit Creatives" },
      { name: "Prathaban", batch: "E/25", role: "Technical Infographics and Workshop Handouts" },
      { name: "Dinan Damsana", batch: "E/25", role: "Sponsor Spotlight Cards and Digital Reveal Assets" }
    ]
  },
  {
    section: "Website Development",
    track: "Track B",
    members: [
      { name: "R. Shajini", batch: "E/24", role: "Website Frontend and Social Calendar" },
      { name: "Tharusha Siriwardhana", batch: "E/24", role: "Website Sponsor Portal and Campaign Analytics" },
      { name: "Nisitha Dissanayake", batch: "E/25", role: "Brand Kits, Apparel Mockups and UI Components" },
      { name: "Rashad Shamil", batch: "E/22", role: "Site Architecture, Deployment and AI Research" }
    ]
  },
  {
    section: "Cross-Department AI Research",
    track: "Track A",
    members: [
      { name: "Geethma Chandoopa", batch: "E/22", role: "Cross-Department AI Research Representative" },
      { name: "M. Imadh", batch: "E/22", role: "Cross-Department AI Research Representative" },
      { name: "Rashad Shamil", batch: "E/22", role: "Cross-Department AI Research Representative" }
    ]
  },
  {
    section: "Battery Pack",
    track: "Track A",
    members: [
      { name: "K.H.G.P. Kavishka", batch: "E/24", role: "Battery Pack Department Representative" },
      { name: "S. Sanseyan", batch: "E/24", role: "Battery Pack Department Representative" },
      { name: "K. Diroshen", batch: "E/24", role: "Battery Pack Department Representative" },
      { name: "Hivin Wijesekara", batch: "E/22", role: "Battery Pack Department Representative" }
    ]
  },
  {
    section: "Electronics",
    track: "Track A",
    members: [
      { name: "Sasitha", batch: "Lead", role: "Electronics Section Head" },
      { name: "Inusha Damruwan", batch: "E/24", role: "Electronics Department Representative" },
      { name: "R. Dakshayani", batch: "E/22", role: "Electronics Department Representative" },
      { name: "Idunil Wijerathna", batch: "E/22", role: "Electronics Department Representative" },
      { name: "Mithil Lakvindu", batch: "E/24", role: "Electronics Department Representative" }
    ]
  },
  {
    section: "Vehicle Dynamics",
    track: "Track A",
    members: [
      { name: "Okadi Ruhani Kaluarachchi", batch: "E/24", role: "Vehicle Dynamics Department Representative" },
      { name: "Y.H. Eshad Chandeepa", batch: "E/24", role: "Vehicle Dynamics Department Representative" },
      { name: "Dilum Dilshan Bartholam", batch: "E/24", role: "Vehicle Dynamics Department Representative" },
      { name: "Rasanen Kavin", batch: "E/24", role: "Vehicle Dynamics Department Representative" }
    ]
  },
  {
    section: "Aerodynamics",
    track: "Track A",
    members: [
      { name: "Yasindu Nadeeth", batch: "E/24", role: "Aerodynamics Department Representative" },
      { name: "H.W.S.D. Wanasundara", batch: "E/24", role: "Aerodynamics Department Representative" },
      { name: "Tharusha Nimsara", batch: "E/24", role: "Aerodynamics Department Representative" },
      { name: "W.K.R. Methsara", batch: "E/24", role: "Aerodynamics Department Representative" }
    ]
  },
  {
    section: "Braking and Transmission",
    track: "Track A",
    members: [
      { name: "Dulara Dharmarathne", batch: "E/23", role: "Braking and Transmission Representative" },
      { name: "Henuka Dunith", batch: "E/24", role: "Braking and Transmission Representative" },
      { name: "Theekshana Liyanage", batch: "E/24", role: "Braking and Transmission Representative" },
      { name: "Tiran Fernando", batch: "E/23", role: "Braking and Transmission Representative" }
    ]
  },
  {
    section: "Ergonomics",
    track: "Track A",
    members: [
      { name: "Navindu Ashen", batch: "E/23", role: "Ergonomics Department Representative" },
      { name: "Shaveen Nimsara", batch: "E/24", role: "Ergonomics Department Representative" },
      { name: "Thushan", batch: "E/23", role: "Ergonomics Department Representative" }
    ]
  }
];

export const recruiterPosters = [
  {
    id: "poster-1",
    title: "Marketing, Braking and Transmission, Ergonomics, and Finance",
    image: "assets/images/team-recruiters-1.jpg",
    alt: "Optimum Racing Meet Our Recruiters poster featuring Marketing, Braking and Transmission, Ergonomics, and Finance representatives"
  },
  {
    id: "poster-2",
    title: "Graphic Design, Website Development, and Cross-Department AI Research",
    image: "assets/images/team-recruiters-2.jpg",
    alt: "Optimum Racing Meet Our Recruiters poster featuring Graphic Design and Social Media, Website Development, and Cross-Department AI Research representatives"
  },
  {
    id: "poster-3",
    title: "Aerodynamics, Electronics, Vehicle Dynamics, and Battery Pack",
    image: "assets/images/team-recruiters-3.jpg",
    alt: "Optimum Racing Meet Our Recruiters poster featuring Aerodynamics, Electronics, Vehicle Dynamics, and Battery Pack representatives"
  }
];

export const achievementsHighlights = [
  {
    year: "2024",
    tag: "Technical foundation",
    metric: "45-Page EV EDP",
    title: "Formula Bharat Pi-EV Powertrain Engineering Design Presentation",
    detail:
      "Completed an in-depth 45-page EV powertrain study benchmarking Samsung 30T, 40T, Sony VTC6, and Molicel P45B cells alongside EMRAX 228, BAMOCAR D3, and Orion BMS 2 architecture."
  },
  {
    year: "2024",
    tag: "Audited campus event",
    metric: "LKR 4,610 Net Surplus",
    title: "Enginetics '24 Delivered with Corporate Backing & Audited Accounts",
    detail:
      "Executed Enginetics '24 under Automotive Society governance with backing from Scantek Engineering and Vision International, proving financial accountability and event delivery."
  },
  {
    year: "2025 to 2026",
    tag: "Organizational scale",
    metric: "64 Active Members",
    title: "Two-Track Restructuring Across 12 Engineering & Operations Sections",
    detail:
      "Mobilized 27 official members and 37 active volunteers under an academic-synced 196-task FSUK 2027 Master Programme protecting University of Peradeniya exam windows."
  },
  {
    year: "2026 to 2027",
    tag: "Active international target",
    metric: "FSUK 2027 Silverstone",
    title: "Electric Concept Class Digital Twin & 2028 Dynamic Build Pipeline",
    detail:
      "Advancing through Gates G0 to G6 toward the 460-point IMechE Formula Student UK Concept Class judging in July 2027 as the technical launchpad for Sri Lanka's next student-built electric race car."
  }
];

export const heritageMilestones = [
  {
    year: "1950",
    kind: "University of Peradeniya heritage",
    title: "Sri Lanka's first Faculty of Engineering founded",
    detail:
      "Established on July 1, 1950 under the University of Ceylon with Civil, Electrical, and Mechanical Engineering as its three founding departments."
  },
  {
    year: "1964",
    kind: "University of Peradeniya heritage",
    title: "Permanent engineering campus opens in Peradeniya",
    detail:
      "Laboratories, machine workshops, staff, and undergraduates completed the move from Colombo to Peradeniya beside the Mahaweli River and Hantana range in October 1964."
  },
  {
    year: "2024",
    kind: "Optimum Racing verified foundation",
    title: "Formula Bharat Pi-EV 45-page EV Powertrain EDP and Enginetics '24",
    detail:
      "Completed a 45-page EV Powertrain Engineering Design Presentation studying EMRAX 228, BAMOCAR D3, a 13.608 kWh Molicel P45B accumulator baseline, and Orion BMS 2, while delivering an audited Enginetics '24 surplus (LKR 4,610 net) supported by Scantek Engineering and Vision International."
  },
  {
    year: "2026 to 2027",
    kind: "Active campaign",
    title: "IMechE FSUK 2027 Concept Class (EV) at Silverstone",
    detail:
      "Mobilizing 64 active members (27 official plus 37 volunteers) across 12 departments and 196 integrated tasks for the 460-point Concept Class submission with a 5-delegate UK campaign budget of GBP 8,600 (LKR 3,741,000), strictly synced to Faculty exam blackouts."
  },
  {
    year: "2027 to 2028",
    kind: "Multi-year transition horizon",
    title: "Physical EV fabrication for FSUK 2028 Dynamic Class and Formula Day 2.0",
    detail:
      "Transitioning the frozen 2027 digital twin into physical electric chassis fabrication (gated at Preliminary Design Review capital check) using trained E/23 to E/25 engineers while scaling Formula Day at Pera into an inter-university RC and autonomous festival."
  }
];

export const programmeGates = [
  {
    code: "G0",
    date: "12 Dec 2026",
    title: "Driver envelope release",
    owner: "CTO and Ergonomics",
    deliverable: "Reach envelope, H-point, and 95th-percentile Percy cockpit clearances handed to Braking and Chassis."
  },
  {
    code: "G1",
    date: "22 Jan 2027",
    title: "Electrical architecture and interface baseline",
    owner: "CTO and ESA",
    deliverable: "Provisional HV/LV boundary, voltage and current envelope (up to 600 V DC, 80 kW), and Orion BMS 2 CAN map."
  },
  {
    code: "G2 / G2A",
    date: "29 Jan / 12 Feb 2027",
    title: "Vehicle dynamics freeze and Aero handoff",
    owner: "CTO, VD, and Aero",
    deliverable: "Frozen suspension hardpoints, Hoosier tyre assumptions, wheel travel, and CAD accepted before full-car CFD opens."
  },
  {
    code: "G3",
    date: "19 Feb 2027",
    title: "Preliminary Design Review (PDR) and 2028 capital check",
    owner: "CEO, Faculty, and ESA",
    deliverable: "Faculty-audited PDR record, internal SES/IAD sign-off, Electronics PDR, and 2028 physical build capital Go/No-Go."
  },
  {
    code: "G4",
    date: "19 Mar 2027",
    title: "Aero package release",
    owner: "CTO and Aerodynamics",
    deliverable: "Final wing package chosen from baseline and variant CFD, mesh sensitivity checks, mounting load cases, and Frame/Body BOM."
  },
  {
    code: "CDR / G5",
    date: "23 Apr / 06 to 07 May 2027",
    title: "Critical and Final Design Review plus internal release",
    owner: "CEO, CTO, and ESA",
    deliverable: "All-section parameter consistency audit closing open actions before freezing EDR, DSS, Cost CRD, BPP, and LTS packages."
  },
  {
    code: "EVENT / G6",
    date: "14 to 18 Jul / 06 Aug 2027",
    title: "Silverstone Concept Class and 2028 handover",
    owner: "CEO, COO, and 5 Delegates",
    deliverable: "Provisional Silverstone static judging (4 weeks before August exams) followed by post-event financial audit and 2028 transition."
  }
];

export const vehicleTechControls = [
  {
    domain: "Vehicle powertrain",
    basis: "Single-motor RWD evaluating EMRAX 228 MV, BAMOCAR PG-D3, and Drexler LSD candidates",
    target: "Up to 80 kW, up to 600 V DC, up to 500 A, 120 km/h target",
    ruleRef: "EV2.2.1/2, EV4.1.1"
  },
  {
    domain: "HV accumulator (TSAC)",
    basis: "Molicel INR-21700-P45B cells and Orion BMS 2 selected; 2024 140s6p baseline under reassessment",
    target: "Each section up to 120 V DC, 6 MJ, 12 kg; at least 30% cell temp coverage (max 60 C)",
    ruleRef: "EV5.1.2, EV5.3.4, EV5.8.3"
  },
  {
    domain: "Battery and aero cooling",
    basis: "Dual-mode concept pairing stationary fans with moving aerodynamic ducting (IPX2)",
    target: "TS fan limit 50 W; total active air movers up to 500 W; 3.2 mm / 2.3 mm Al walls",
    ruleRef: "EV4.1.4, T11.11.1, EV5.5"
  },
  {
    domain: "Electronics and safety",
    basis: "12 V LV rail, dual CAN bus, MoTeC M150 EV VCU under review, independent hardware SDC",
    target: "LVS up to 60 V DC; redundant APPS, BSPD (over 5 kW + hard brake > 500 ms), BOTS",
    ruleRef: "T11.1, T11.5 to 9, EV6"
  },
  {
    domain: "Vehicle dynamics and aero",
    basis: "Hoosier 16x6.0-10 tyre model, double-wishbone kinematics, full-car front and rear wings",
    target: "Under 230 kg curb mass excluding driver; OpenFOAM and Ansys Fluent validation",
    ruleRef: "T2 to T3, T8, S7 (LTS)"
  },
  {
    domain: "Ergonomics and braking",
    basis: "95th-percentile Percy cockpit manikin, dual hydraulic brake circuits, CarMaker DIL",
    target: "60 kN seat punch-through FEA, 5-second side egress target, dry 4-wheel brake lock",
    ruleRef: "T4.6, T5.3, T6, IN13"
  }
];

export const applicationSteps = [
  {
    step: "01",
    title: "Read the Recruitment Handbook thoroughly",
    detail: "Review every subsystem role, responsibility, and preferred skill before selecting your target track."
  },
  {
    step: "02",
    title: "Fill out the Recruitment Form",
    detail: "Submit thoughtful, honest answers to the questionnaire explaining your engineering or operational motivation."
  },
  {
    step: "03",
    title: "Prepare your CV professionally in PDF format",
    detail: "First-stage screening is CV-based. Keep layout clear, factual, and tailored to your target subsystem."
  },
  {
    step: "04",
    title: "Prepare a technical or creative portfolio",
    detail: "Include CAD models, FEA/CFD simulations, code repositories, graphics, or past project summaries showing your skills."
  },
  {
    step: "05",
    title: "Study the Formula Student Rulebook",
    detail: "Shortlisted candidates are tested on Formula Student rules and engineering fundamentals during the interview."
  }
];

export const openPositions = [
  {
    id: "pos-vd",
    title: "Vehicle Dynamics Engineer",
    group: "Mechanical & Chassis",
    positions: 2,
    positionsLabel: "2 positions",
    degree: "Mechanical Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Establish performance targets for the race car based on competition requirements",
      "Tire Modelling: Develop mathematical tire models using tire data",
      "Suspension Modelling: Model suspension geometry mathematically",
      "Lap-time Simulation: Combine all models to predict car performance",
      "Use multi-body simulation for acceleration, braking, and cornering scenarios",
      "Develop data acquisition systems for testing and performance analysis"
    ],
    skills: [
      "Mechanical Engineering Undergraduate",
      "Basic knowledge of vehicle dynamics principles",
      "Strong mathematical and problem-solving skills",
      "Experience with MATLAB / Simulink",
      "Knowledge of Optimum G or Adams (advantage)",
      "Proficiency in C++, Python, or Java"
    ]
  },
  {
    id: "pos-brakes",
    title: "Brakes Engineer",
    group: "Mechanical & Chassis",
    positions: 2,
    positionsLabel: "2 positions",
    degree: "Mechanical Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Pedal box design, simulation, and manufacturing for ergonomics and safety",
      "Select brake pads, rotors, and components meeting performance requirements",
      "Develop mathematical model of braking system behaviour",
      "CFD simulations to optimize cooling ducts around brake components",
      "Streamline implementation of regenerative braking for energy recovery",
      "Research latest braking technology and materials"
    ],
    skills: [
      "Mechanical Engineering Undergraduate",
      "Basic knowledge of braking systems, materials, and design",
      "Proficiency in SolidWorks CAD software",
      "Knowledge of FEA tools such as ANSYS",
      "Proficiency in MATLAB",
      "Knowledge of CFD and thermal analysis tools"
    ]
  },
  {
    id: "pos-chassis",
    title: "Chassis Engineer",
    group: "Mechanical & Chassis",
    positions: 2,
    positionsLabel: "2 positions",
    degree: "Mechanical Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Design and manufacture the chassis for the Formula Student car",
      "Conduct FEA to simulate structural behaviour under different loading conditions",
      "Collaborate to ensure chassis integrates with suspension and powertrain",
      "Create a mockup chassis to verify design and dimensions before manufacturing",
      "Manufacture chassis jigs including base jig and sub-jigs",
      "Develop and implement torsional rigidity and fatigue testing protocols"
    ],
    skills: [
      "Mechanical Engineering Undergraduate",
      "Proficiency in SolidWorks CAD software",
      "Knowledge of FEA tools such as ANSYS",
      "Ability to work with power tools and fabrication equipment",
      "Practical, hands-on workshop experience (advantage)",
      "Knowledge of automotive systems integration"
    ]
  },
  {
    id: "pos-aero",
    title: "Aerodynamics Engineer",
    group: "Mechanical & Chassis",
    positions: 2,
    positionsLabel: "2 positions",
    degree: "Mechanical Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Design front/rear wings, undertray, diffuser, body panels, and side pods",
      "Develop 3D CAD models and run CFD simulations to optimise aero performance",
      "Perform FEA to design aero mountings and ensure structural integrity",
      "Optimise aero balance and create an aero map for different track setups",
      "Model composite laminates using ANSYS ACP for manufacturing",
      "Carry out carbon or glass fibre manufacturing of designed components"
    ],
    skills: [
      "Mechanical Engineering Undergraduate",
      "Understanding of racecar aerodynamics principles",
      "Proficiency in SolidWorks for aero component design",
      "Experience with ANSYS / SimScale CFD software",
      "Knowledge of composite materials and manufacturing",
      "ANSYS ACP composite laminate modelling (advantage)"
    ]
  },
  {
    id: "pos-driverless",
    title: "Driverless System Engineer",
    group: "Electrical & Autonomous",
    positions: 3,
    positionsLabel: "3 positions",
    degree: "ME / COM / EE / IT Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Develop algorithms for autonomous driving: perception, localisation, and planning",
      "Work on LiDAR, cameras, and radar sensors and integrate with onboard systems",
      "Design and develop software for real-time data processing and decision-making",
      "Test and validate driverless functions in simulation and on actual vehicle",
      "Collaborate with electrical and mechanical subsystems for system integration",
      "Assist in documenting design, development, and testing processes"
    ],
    skills: [
      "ME / COM / EE / IT Undergraduate",
      "Understanding of autonomous vehicle technologies",
      "Strong foundation in C++ or Python for algorithm development",
      "Experience with robotics or automotive software development",
      "Familiarity with PID control and state-space representation",
      "ROS, Gazebo, or similar simulation tools (advantage)"
    ]
  },
  {
    id: "pos-hv",
    title: "Electronics Engineer - High Voltage",
    group: "Electrical & Autonomous",
    positions: 2,
    positionsLabel: "2 positions",
    degree: "Mechanical or Electrical Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Design and implement electrical architecture: HV system, battery pack, and wire harness",
      "Battery pack modelling using MATLAB and Simscape",
      "Design accumulator casing and carry out FEA to ensure safety",
      "Conduct thermal analysis and simulations for battery cooling systems",
      "Design and manufacture battery hand cart for transport and maintenance",
      "PCB design, debugging, and component soldering within ongoing projects"
    ],
    skills: [
      "Mechanical or Electrical Engineering Undergraduate",
      "Knowledge of battery pack design and HV system components",
      "Understanding of Battery Management Systems (BMS)",
      "Knowledge of HV safety requirements and regulations",
      "Experience with SolidWorks and ANSYS",
      "PCB design using Altium Designer"
    ]
  },
  {
    id: "pos-lv",
    title: "Electronics Engineer - Low Voltage",
    group: "Electrical & Autonomous",
    positions: 2,
    positionsLabel: "2 positions",
    degree: "Mechanical or EE Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Design LV electrical systems: power distribution, sensors, and control systems",
      "Design and build custom PCBs for vehicle systems",
      "Develop vehicle data acquisition system and software interfaces",
      "Develop and maintain CAN communication network of the vehicle",
      "Develop real-time telemetry systems to monitor vehicle performance",
      "Research and develop custom Battery Management System (BMS)"
    ],
    skills: [
      "Mechanical or EE Engineering Undergraduate",
      "Familiarity with Altium, Eagle, or similar EDA tools",
      "Experience with C/C++, JAVA, or MATLAB programming",
      "Knowledge of CAN, LIN, and Ethernet communication protocols",
      "Basic knowledge of battery management systems"
    ]
  },
  {
    id: "pos-suspension",
    title: "Suspension Engineer",
    group: "Mechanical & Chassis",
    positions: 3,
    positionsLabel: "3 positions",
    degree: "Mechanical Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Design and optimise suspension geometry and wheel assembly",
      "Conduct kinematics and dynamics analyses using Adams and Optimum Kinematics",
      "Perform FEA to evaluate suspension components for strength and durability",
      "Select springs and dampers based on performance requirements and budget",
      "Develop testing equipment and procedures such as test rigs and DAQ systems",
      "Collaborate with aerodynamics to optimise wheel assembly for stability"
    ],
    skills: [
      "Mechanical Engineering Undergraduate",
      "Basic understanding of suspension geometry and kinematics",
      "Proficiency in SolidWorks CAD software",
      "Knowledge of FEA tools such as ANSYS",
      "Experience with Adams or Optimum Kinematics (advantage)",
      "Understanding of spring rates, damping, camber, and toe settings"
    ]
  },
  {
    id: "pos-powertrain",
    title: "Powertrain Engineer",
    group: "Electrical & Autonomous",
    positions: 3,
    positionsLabel: "3 positions",
    degree: "Mechanical or Electrical Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Design and optimise mechanical components: motor, chain drive, and drivetrain",
      "Conduct FEA simulations to optimise powertrain component design",
      "Create powertrain model using MATLAB and Simulink for simulation",
      "Develop and implement thermal management and cooling system",
      "Conduct dyno testing to evaluate performance and efficiency",
      "Implement regenerative braking system to improve energy recovery"
    ],
    skills: [
      "Mechanical or Electrical Engineering Undergraduate",
      "Knowledge of electric powertrain systems",
      "Strong understanding of mechanics, dynamics, and thermodynamics",
      "Proficiency in SolidWorks 3D modelling",
      "Knowledge of ANSYS FEA and CFD tools",
      "Proficiency in MATLAB and Simulink"
    ]
  },
  {
    id: "pos-ergo",
    title: "Ergonomics Engineer",
    group: "Mechanical & Chassis",
    positions: 1,
    positionsLabel: "1 position",
    degree: "Mechanical Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Develop designs and modifications to improve ergonomic comfort and safety",
      "Work closely with driver to gather feedback on design and fabrication",
      "Develop and test seat designs including headrest and harness attachment",
      "Manufacture ergonomic jigs and measurement tools for the cockpit",
      "Design and optimise dashboard layout for visibility and ease of use",
      "Manufacture firewalls meeting safety regulations for driver protection"
    ],
    skills: [
      "Mechanical Engineering Undergraduate",
      "Awareness of safety regulations related to ergonomics",
      "Proficiency in SolidWorks CAD software",
      "Basic knowledge of ergonomic assessment tools"
    ]
  },
  {
    id: "pos-steering",
    title: "Steering Engineer",
    group: "Mechanical & Chassis",
    positions: 2,
    positionsLabel: "2 positions",
    degree: "Mechanical Engineering Undergraduate",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Analyse kinematics of the steering system for wheel motion vs steering input",
      "Analyse dynamics of steering system to determine response to external forces",
      "Develop and implement testing protocols to ensure performance standards",
      "Collaborate with suspension and vehicle dynamics engineers for overall safety",
      "Develop steering data acquisition system (angle, torque, wheel position)"
    ],
    skills: [
      "Mechanical Engineering Undergraduate",
      "Knowledge of steering and vehicle dynamics principles",
      "Basic knowledge of steering system testing procedures",
      "Experience with SolidWorks CAD software",
      "Knowledge of ANSYS FEA tools",
      "Experience with MATLAB simulation software"
    ]
  },
  {
    id: "pos-pm",
    title: "Project Management Team",
    group: "Operations & Media",
    positions: 4,
    positionsLabel: "4 positions (Business: 2 | Finance: 2)",
    degree: "Open to all departments",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Identify and secure sponsorships and negotiate partnership terms with sponsors",
      "Develop fundraising campaigns and strategies to raise team funds",
      "Develop a comprehensive business plan including marketing strategies",
      "Deliver Business Plan Presentations and Cost Reports for competition",
      "Manage team finances including budgeting, cash flow, and reporting",
      "Manage human resources: recruiting, training, and supervising members"
    ],
    skills: [
      "Open to all departments",
      "Background in Business, Finance, or Accounting; CIMA/AAT/CA (advantage)",
      "Strong proficiency in English (written and verbal)",
      "Excellent presentation and communication skills",
      "Good interpersonal skills with sponsors and stakeholders",
      "Familiarity with marketing and fundraising strategies"
    ]
  },
  {
    id: "pos-marketing",
    title: "Social Media & Marketing Team",
    group: "Operations & Media",
    positions: 3,
    positionsLabel: "3 positions",
    degree: "Open to all departments",
    commitment: "Minimum 25 hrs/week (Handbook requirement)",
    responsibilities: [
      "Develop and maintain team brand consistency across all channels",
      "Create content: social media posts, blog posts, press releases, and videos",
      "Design graphics and visual assets: logos, branding, infographics, and posters",
      "Cover photography and videography requirements for all team events",
      "Develop and manage the team website keeping all content current",
      "Design team vehicle livery aligned with branding strategy"
    ],
    skills: [
      "Open to all departments",
      "Creative mindset for unique and engaging marketing content",
      "Strong English communication skills",
      "Experience in website development and maintenance",
      "Knowledge of UI/UX design principles",
      "Experience with Photoshop, Lightroom, and Premiere Pro"
    ]
  }
];

export const partnerRecords = {
  pastAndBarter: [
    {
      name: "Scantek Engineering",
      type: "2024 Event Partner",
      detail: "Supported Enginetics '24 under the Automotive Society at the Faculty of Engineering, Peradeniya."
    },
    {
      name: "Vision International",
      type: "2024 Event Partner",
      detail: "Backed Optimum Racing and Automotive Society student technical engagement during the 2024 cycle."
    },
    {
      name: "VorteX",
      type: "Service-Barter Collaborator",
      detail: "Creative and digital production support collaborating with Optimum Racing's campaign visibility."
    },
    {
      name: "LightFades",
      type: "Service-Barter Collaborator",
      detail: "Media and visual storytelling collaborator supporting event photography and showcase deliverables."
    }
  ],
  tranches: [
    {
      phase: "Tranche 1 · 30% (Dec 2026 to Jan 2027)",
      detail: "FSUK Part 1 Registration, DCS upload, Gate 1 and Gate 2 freezes, and UK visa initiation."
    },
    {
      phase: "Tranche 2 · 40% (Feb to Mar 2027)",
      detail: "FSUK Part 2 Entry Fee (GBP 918), Faculty-audited PDR (19 Feb), SES/IAD sign-off, and flight lock."
    },
    {
      phase: "Tranche 3 · 30% (May to Jun 2027)",
      detail: "CDR, FDR, final EDR/Cost/BPP/LTS uploads, UK visa approvals, and Faculty mock judging clearance."
    }
  ],
  partnershipTracks: [
    {
      tier: "Title & Principal Sponsorship",
      benefit: "Prominent livery placement on the FSUK 2027 digital twin and 2028 car, Motorsport Summit keynote visibility, and direct engineering talent pipeline."
    },
    {
      tier: "Technical, Software & Hardware Partner",
      benefit: "Support CAD/FEA/CFD licenses, EV accumulator components, PCB fabrication, or IPG CarMaker testing equipment with full technical acknowledgement."
    },
    {
      tier: "Workshop, Manufacturing & Industry Mentor",
      benefit: "Host undergraduate plant visits, advise Cost Report manufacturing quotes, and join Faculty mock design judging panels."
    }
  ]
};

export const involvementActivities = [
  {
    id: "act-formula-day",
    category: "Flagship events",
    window: "Late Feb to Mar 2027 (post-mid-exams)",
    audience: "Open to Peradeniya juniors, all-island RC racers, and campus students",
    title: "Formula Day at Pera: All-Island RC Open and Efac Juniors",
    venue: "Faculty of Engineering, University of Peradeniya",
    summary:
      "Optimum Racing and Automotive Society's flagship annual campus motorsport festival combining the All-Island RC Open, Efac Juniors Build and Compete for E/24 and E/25 freshmen, and motorsport gaming and movie nights.",
    highlights: [
      "All-Island RC Open track heats attracting university and national RC builders",
      "Efac Juniors Build and Compete training E/24 to E/25 recruits for the 2028 EV build roster",
      "Self-funding campus showcase targeting LKR 100,000 net club support toward FSUK 2027"
    ]
  },
  {
    id: "act-summit",
    category: "Flagship events",
    window: "Late Nov to Dec 2026",
    audience: "Undergraduates, faculty, corporate partners, and motorsport enthusiasts",
    title: "University of Peradeniya Motorsport Summit",
    venue: "Faculty of Engineering Auditorium, Peradeniya",
    summary:
      "An executive motorsport and EV engineering summit inviting Sri Lankan racing and student EV leaders including Falcon EV, Dilantha, and Yevan David alongside corporate sponsor showcases.",
    highlights: [
      "Technical talks connecting Sri Lankan racing drivers and international Formula Student experience",
      "Live sponsor exhibition and FSUK 2027 Concept Class roadmap presentation",
      "Audited event income statement published within 7 working days under Senior Treasurer oversight"
    ]
  },
  {
    id: "act-workshop",
    category: "Technical workshops",
    window: "May to Jun 2027",
    audience: "Open to all University of Peradeniya faculties",
    title: "EV, Formula 1, and Moto2 Technical Awareness Workshop",
    venue: "Faculty of Engineering Seminar Rooms, Peradeniya",
    summary:
      "Interactive seminars open across every University of Peradeniya faculty exploring 2026 Formula 1 active aerodynamics, Moto2 chassis geometry, and high-voltage EV powertrain safety.",
    highlights: [
      "Translates Formula 1 and Moto2 racecraft into beginner-friendly engineering concepts",
      "Introduces CAD, OpenFOAM CFD, and battery safety rules to junior undergraduates",
      "Converts motorsport fans across campus into next-season Optimum Racing builders"
    ]
  },
  {
    id: "act-field-visit",
    category: "Technical workshops",
    window: "Jan 2027",
    audience: "Optimum Racing members and Automotive Society students",
    title: "Automotive and EV Industry Field Visit",
    venue: "Partner Automotive and EV Manufacturing Facility",
    summary:
      "Guided industry plant visit organized by the COO and Marketing team to study live manufacturing tolerances, EV battery assembly standards, and supplier tooling for the 150-point Cost Report.",
    highlights: [
      "Direct exposure to industrial machining, quality control, and EV safety protocols",
      "Strengthens Faculty-industry R&D ties and undergraduate internship pathways",
      "Supports live supplier quotation accuracy for FSUK 2027 Cost and Manufacturing defense"
    ]
  },
  {
    id: "act-dil-reviews",
    category: "Design reviews",
    window: "Feb to Jul 2027 (outside exam blackouts)",
    audience: "Peradeniya engineering students, drivers, and faculty advisors",
    title: "Driver-in-the-Loop Simulator Trials and Mock Judging Panels",
    venue: "CAD Lab and Faculty Design Review Rooms, Peradeniya",
    summary:
      "Participate in IPG CarMaker Driver-in-the-Loop virtual dynamics runs, attend Preliminary and Critical Design Reviews (19 Feb and 23 Apr), and observe June Faculty mock judging Q&A sessions.",
    highlights: [
      "Test driver ergonomics and virtual lap-time aggression sweeps in IPG CarMaker",
      "Observe formal gate reviews respecting zero-work Mid-Exam and End-Exam blackouts",
      "Prepare delegates for live Silverstone Concept Class static defense"
    ]
  }
];

export const scoringModes = {
  concept2027: {
    label: "FSUK 2027 Concept Class (460 pts)",
    maxTotal: 460,
    footnote:
      "Optimum Racing's active 2027 FSUK Concept Class static scorecard: Engineering Design 150, Cost and Manufacturing 150, Business Plan Presentation 120, and Lap Time Simulation / Virtual Dynamics 40 (460 total; no physical dynamic race).",
    events: [
      {
        id: "c_design",
        name: "Engineering design (EDR and DSS)",
        category: "Static",
        maxPoints: 150,
        description: "Judges evaluate layout, technical design, construction, implementation, and reasoning behind the EV concept."
      },
      {
        id: "c_cost",
        name: "Cost and manufacturing (CRD)",
        category: "Static",
        maxPoints: 150,
        description: "Audits the Frame and Body Bill of Materials, manufacturing steps, live supplier quotes, and Real Case reasoning."
      },
      {
        id: "c_bpp",
        name: "Business plan presentation (BPP)",
        category: "Static",
        maxPoints: 120,
        description: "10-minute commercial pitch to a fictitious manufacturing company followed by a 5-minute Q&A."
      },
      {
        id: "c_lts",
        name: "Lap time simulation and virtual dynamics",
        category: "Simulation",
        maxPoints: 40,
        description: "IPG CarMaker vehicle model input deck, 2-page validation plan, and Driver-in-the-Loop trials."
      }
    ],
    presets: {
      baseline: {
        label: "Target debut",
        values: { c_design: 108, c_cost: 112, c_bpp: 88, c_lts: 28 }
      },
      finalist: {
        label: "Strong contender",
        values: { c_design: 132, c_cost: 134, c_bpp: 106, c_lts: 35 }
      },
      podium: {
        label: "Class podium pace",
        values: { c_design: 142, c_cost: 144, c_bpp: 114, c_lts: 38 }
      }
    }
  },
  dynamic1000: {
    label: "Formula Student 1,000-Point Class (Handbook)",
    maxTotal: 1000,
    footnote:
      "Matches the Optimum Racing Recruitment Handbook 1,000-point Formula Student distribution targeted for our 2028 physical EV: Static 325 (Design 150, Cost 100, Business 75) plus Dynamic 675 (Acceleration 75, Skid Pad 75, Autocross 100, Efficiency 100, Endurance 325).",
    events: [
      {
        id: "design",
        name: "Engineering design",
        category: "Static",
        maxPoints: 150,
        description: "Begins with a technical report detailing design and construction; jury assesses layout, implementation, and concept reasoning."
      },
      {
        id: "cost",
        name: "Cost and manufacturing",
        category: "Static",
        maxPoints: 100,
        description: "Written cost report covering vehicle components and manufacturing steps, plus a Real Case challenge."
      },
      {
        id: "business",
        name: "Business plan presentation",
        category: "Static",
        maxPoints: 75,
        description: "10-minute pitch to judges acting as a fictitious manufacturing company, followed by a 5-minute Q&A."
      },
      {
        id: "acceleration",
        name: "Acceleration",
        category: "Dynamic",
        maxPoints: 75,
        description: "Evaluates how quickly the car accelerates over 75 meters in a straight line from a standing start."
      },
      {
        id: "skidpad",
        name: "Skid pad",
        category: "Dynamic",
        maxPoints: 75,
        description: "Vehicles complete two circuits of a figure-eight track; the second lap is measured for lateral acceleration."
      },
      {
        id: "autocross",
        name: "Autocross",
        category: "Dynamic",
        maxPoints: 100,
        description: "Vehicles race a 1 km track with straights, curves, and chicanes; determines starting position for Endurance."
      },
      {
        id: "efficiency",
        name: "Efficiency",
        category: "Dynamic",
        maxPoints: 100,
        description: "Measured during Endurance based on energy consumption relative to speed, rewarding smart energy management."
      },
      {
        id: "endurance",
        name: "Endurance",
        category: "Dynamic",
        maxPoints: 325,
        description: "Accounts for roughly one-third of all available points across a demanding 22-kilometer handling circuit."
      }
    ],
    presets: {
      baseline: {
        label: "Rookie debut",
        values: { design: 98, cost: 68, business: 56, acceleration: 42, skidpad: 45, autocross: 56, efficiency: 48, endurance: 145 }
      },
      finalist: {
        label: "Balanced finalist",
        values: { design: 132, cost: 86, business: 66, acceleration: 62, skidpad: 64, autocross: 84, efficiency: 82, endurance: 268 }
      },
      podium: {
        label: "Endurance specialist",
        values: { design: 122, cost: 82, business: 60, acceleration: 58, skidpad: 60, autocross: 82, efficiency: 94, endurance: 308 }
      }
    }
  }
};

export const classRegulations = {
  ev: {
    title: "Electric vehicle class (Optimum Racing FSUK 2027 target)",
    subtitle: "High-voltage tractive systems governed by strict electrical isolation, mechanical sectioning, and energy metering.",
    specs: [
      { label: "Peak tractive power and current", value: "80 kW / 500 A max", note: "Enforced continuously at the TSAC outlet (EV2.2.1 and EV2.2.2)." },
      { label: "Maximum system voltage", value: "600 V DC", note: "Between any two tractive conductors; LV systems capped at 60 V DC or 25 V AC RMS." },
      { label: "Mechanical accumulator sections", value: "120 V / 6 MJ / 12 kg", note: "Each TSAC mechanical section obeys all three limits independently with 30% minimum cell temp monitoring (max 60 C)." },
      { label: "Mandatory safety hardware", value: "IMD, TSAL, BSPD, BOTS", note: "Hardwired shutdown circuit opens AIRs and drops TS below 60 V DC in under 5 seconds." },
      { label: "Structural and cooling limits", value: "Chapter T / 500 W fans", note: "TSAC aluminium walls 3.2 mm bottom / 2.3 mm walls; active air movers capped at 500 W total; IPX2 rain protection." }
    ]
  },
  cv: {
    title: "Internal combustion class (comparative FS baseline)",
    subtitle: "Four-stroke engines constrained by single-restrictor airflow and acoustic limits.",
    specs: [
      { label: "Engine displacement", value: "710 cc max", note: "Four-stroke primary heat cycle powering rear or four-wheel drivetrains." },
      { label: "Intake air restrictor", value: "20 mm / 19 mm", note: "All intake air must flow through a single circular restrictor (20 mm gasoline, 19 mm E85)." },
      { label: "Exhaust sound ceiling", value: "103 / 110 dBC", note: "Measured 0.5 m from exhaust tip at 45 degrees during idle and run-up test speeds." },
      { label: "Fuel and fluid safety", value: "Zero leaks at 60 deg", note: "Catch cans, positive-locking fuel caps, and verified containment on the tilt table." },
      { label: "Chassis structure", value: "Chapter T / SES", note: "Tubular steel spaceframe or approved composite monocoque with Impact Attenuator and firewall." }
    ]
  }
};

export const scrutineeringStages = [
  {
    id: "tech",
    name: "Mechanical and electrical tech (SES and ESF)",
    threshold: "Pre-approved documentation",
    detail:
      "Inspectors verify roll hoop wall thickness, 60 kN seat punch-through calculations, harness tab geometry (60 to 90 mm squared), impact attenuator mounting, and EV accumulator containment plus shutdown safety."
  },
  {
    id: "egress",
    name: "Driver egress check (IN13.2.7)",
    threshold: "5.0 seconds or less",
    detail:
      "Every driver sits strapped in full FIA 8856 gear with hands on the wheel. On signal, the driver detaches the steering wheel, releases the harness, and places both feet firmly on the pavement in 5 seconds or less (proven via manikin and validation plan in Concept Class)."
  },
  {
    id: "tilt",
    name: "Tilt table stability check",
    threshold: "60-degree angle, zero leaks",
    detail:
      "With the tallest driver strapped inside and all fluids filled to maximum level, the tilt table rises to 60 degrees. Every wheel must hold surface contact with zero fluid leaks."
  },
  {
    id: "noise",
    name: "Ready-to-Drive sound or exhaust check",
    threshold: "EV RTDS / 110 dBC CV",
    detail:
      "Electric vehicles demonstrate a clear Ready-to-Drive sound while verifying Tractive System Active Light operation. Combustion cars verify exhaust sound stays at or below 103 dBC at idle and 110 dBC at test speed."
  },
  {
    id: "brake",
    name: "Four-wheel lock brake test",
    threshold: "Simultaneous dry lock",
    detail:
      "The dual hydraulic braking system must lock all four wheels simultaneously under dry track conditions without triggering the Brake Over-Travel Switch (BOTS), proving safe hydraulic balance."
  }
];

export const paddockNotices = [
  {
    id: "notice-recruitment",
    date: "2025 / 2026 Intake",
    category: "Recruitment",
    status: "Upcoming",
    title: "29 Open Team Positions across 13 Formula Student Roles",
    venue: "Faculty of Engineering, University of Peradeniya",
    summary:
      "Review the Recruitment Handbook, prepare a PDF CV and technical portfolio, and study the Formula Student Rulebook before submitting your application."
  },
  {
    id: "notice-summit",
    date: "Late Nov to Dec 2026",
    category: "Flagship event",
    status: "Upcoming",
    title: "University of Peradeniya Motorsport Summit",
    venue: "Faculty of Engineering Auditorium, Peradeniya",
    summary:
      "Featuring Falcon EV, Dilantha, and Yevan David alongside our FSUK 2027 Concept Class roadmap reveal and sponsor showcase."
  },
  {
    id: "notice-g0-g1",
    date: "12 Dec 2026 and 22 Jan 2027",
    category: "FSUK 2027 gates",
    status: "Upcoming",
    title: "Gate 0 Driver Envelope and Gate 1 Electrical Baseline",
    venue: "Track A Technical Directorate, UoP",
    summary:
      "Ergonomics hands over pedal and steering envelopes on 12 December ahead of Braking sizing lock and the 22 January HV/LV interface baseline."
  },
  {
    id: "notice-formula-day",
    date: "Late Feb to Mar 2027",
    category: "Flagship event",
    status: "Upcoming",
    title: "Formula Day at Pera: All-Island RC Open and Efac Juniors",
    venue: "Faculty of Engineering, University of Peradeniya",
    summary:
      "Scheduled post-mid-exams with All-Island RC Open racing, Efac Juniors Build and Compete for E/24 and E/25 batches, plus motorsport gaming and movies."
  },
  {
    id: "notice-merch-pilot",
    date: "Dec 2026 to Feb 2027",
    category: "Apparel drop",
    status: "Upcoming",
    title: "Batch 1 Fan Apparel Pilot (50 shirts) and Official Polos open",
    venue: "Automotive Society Desk or Islandwide Courier",
    summary:
      "Zero-risk phased merch campaign starting with a 50-shirt pilot scaling to 150 units to self-fund FSUK 2027 Concept Class operations."
  },
  {
    id: "notice-f1-workshop",
    date: "May to Jun 2027",
    category: "Formula 1 technical",
    status: "Archive",
    title: "EV and F1 / Moto2 Technical Awareness Workshop",
    venue: "Open to all UoP Faculties",
    summary:
      "Campus-wide technical seminar translating 2026 Formula 1 active aero, Moto2 vehicle dynamics, and EV accumulator safety for new engineering recruits."
  }
];

export const paddockArticles = [
  {
    id: "f1-2026-active-aero",
    category: "F1 2026 tech",
    date: "Technical briefing",
    readTime: "4 min read",
    featured: true,
    image: "assets/images/f1-active-aero.jpg",
    imageAlt: "Formula race car front wing under white laminar wind tunnel smoke streams",
    title: "How 2026 Formula 1 active aerodynamics reshapes drag and downforce",
    excerpt:
      "Movable front and rear wing planes replace classic DRS under the 2026 rules, forcing engineers to balance Straight Mode efficiency against Corner Mode grip.",
    takeaways: [
      "Both front and rear wings articulate between Straight Mode (low drag) and Corner Mode (high downforce).",
      "Chassis width shrinks by 100 mm to 1,900 mm with a shorter wheelbase to cut dirty wake turbulence.",
      "Our FSUK 2027 Aero-VD AI pair studies the exact same downforce-to-drag sensitivity inside CarMaker LTS and OpenFOAM."
    ],
    body: [
      "The 2026 Formula 1 technical regulations retire the single-flap Drag Reduction System in favor of full active aerodynamics across both axles. Drivers transition front and rear wing planes together whenever they leave braking zones and enter straights.",
      "In Corner Mode, steep wing angles generate peak front and rear downforce to maximize tire contact patch load through medium and high-speed turns. In Straight Mode, the elements flatten to shed drag so the car stays efficient despite tighter electrical energy budgets.",
      "Alongside movable wings, the 2026 chassis trims overall width by 100 mm down to 1,900 mm and shortens the wheelbase. Smaller wakes let following cars hold cleaner airflow into heavy braking zones.",
      "For Optimum Racing's Aerodynamics and Vehicle Dynamics squads at Peradeniya, studying this shift directly informs our Gate 4 CFD package: downforce only wins lap time in IPG CarMaker when drag and battery cooling airflow stay balanced."
    ]
  },
  {
    id: "f1-2026-power-unit",
    category: "F1 2026 tech",
    date: "Powertrain analysis",
    readTime: "4 min read",
    featured: false,
    title: "Inside the 50/50 hybrid power split and the removal of the MGU-H",
    excerpt:
      "With the exhaust MGU-H gone, Formula 1 relies on a 350 kW MGU-K recovering up to 9 MJ per lap alongside 100% sustainable fuel metered by energy flow.",
    takeaways: [
      "Power output balances roughly 400 kW from the 1.6L turbo V6 with up to 350 kW from the MGU-K.",
      "Removing the MGU-H cuts complexity while raising rear-axle kinetic harvesting to 8.5 to 9 MJ per lap.",
      "Strict energy budgeting mirrors our Battery Pack section's 80 kW / 600 V DC tractive system optimization."
    ],
    body: [
      "Formula 1's 2026 power unit architecture keeps the 1.6-liter turbocharged V6 block while transforming where performance comes from. Electrical deployment climbs dramatically to 350 kW through the rear-axle MGU-K, bringing overall output close to a 50/50 split with the roughly 400 kW internal combustion engine.",
      "Equally decisive is the elimination of the Motor Generator Unit-Heat. Without exhaust heat recovery spinning the turbocharger shaft, engineers rely on electric torque fill and harvest 8.5 to 9 megajoules of braking energy every lap through the MGU-K alone.",
      "Every drop of fuel now comes from 100% advanced sustainable sources metered by energy flow in megajoules per hour rather than mass flow in kilograms per hour.",
      "That exact engineering discipline sits at the heart of Optimum Racing's EV architecture: sizing Molicel P45B cells, managing thermal limits below 60 C, and coordinating inverter torque maps under the 80 kW FSUK ceiling."
    ]
  },
  {
    id: "p45b-tsac-study",
    category: "Engineering guides",
    date: "Optimum Racing technical note",
    readTime: "4 min read",
    featured: false,
    title: "From 2024 Pi-EV baseline to FSUK 2027 EV accumulator compliance",
    excerpt:
      "How Optimum Racing's Battery Pack and Electronics sections are upgrading our 2024 Molicel P45B and Orion BMS 2 study to satisfy strict 2027 mechanical section and temperature rules.",
    takeaways: [
      "2027 rules apply 120 V DC, 6 MJ, and 12 kg caps to every mechanical accumulator section independently.",
      "AMS monitoring must cover at least 30% of lithium cells equally distributed across the TSAC (up to 60 C max).",
      "Dual-mode cooling pairs stationary forced-air fans with moving aerodynamic ducts within the 500 W active air-mover cap."
    ],
    body: [
      "Optimum Racing enters the FSUK 2027 Concept Class cycle on top of our 45-page 2024 Formula Bharat Pi-EV Engineering Design Presentation. That study benchmarked Samsung 30T, Samsung 40T, Sony VTC6, and Molicel INR-21700-P45B cells before selecting the 4.5 Ah, 242 Wh/kg P45B cell alongside the Orion BMS 2.",
      "Rather than copying historical calculations uncritically, our 2026 to 2027 Battery Pack revision explicitly separates electrical segments from mechanical sections and reassesses the old 140s6p arrangement against 2027 cell-energy definitions (EV5.1.2) and mechanical wall rules (EV5.5.5).",
      "In parallel, the Battery-Electronics AI optimization pair is designing a distributed thermistor map covering at least 30% of cells and cleaning FreeCAD geometry for OpenFOAM 2606 airflow verification before Gate 3 PDR on 19 February 2027."
    ]
  },
  {
    id: "new-member-starter",
    category: "Engineering guides",
    date: "Peradeniya onboarding",
    readTime: "3 min read",
    featured: false,
    title: "How Optimum Racing protects academic exams while building for Silverstone",
    excerpt:
      "With 64 active members across E/22 to E/25 batches, our academic-synced Master Schedule enforces zero mandatory work during Faculty exams.",
    takeaways: [
      "Core teaching weeks run structured deliverables with a 17.9% schedule reserve buffer across all 196 tasks.",
      "Mandatory club blackouts pause deliverables during Mid-Semester Exams (1 to 5 Feb, 21 to 25 Jun) and End Exams (22 Mar to 9 Apr).",
      "Cross-batch deputies keep design reviews moving smoothly when E/22 members enter Industrial Training after 25 April 2027."
    ],
    body: [
      "Student motorsport fails when teams burn out before final exams. Optimum Racing's FSUK 2027 Master Schedule is synced directly to the Faculty of Engineering Academic Calendar approved on 24 August 2026.",
      "Every department front-loads heavy CAD, FEA, and architecture freezes outside exam windows. When E/22 Mechanical, Manufacturing, and Chemical engineering students shift to Industrial Training after 25 April 2027, their workload shifts to a 2 to 4 hour weekly remote advisory cap while E/23, E/24, and E/25 members anchor campus execution.",
      "Mid-July Silverstone travel is planned four weeks prior to August end-semester examinations on 16 August 2027, letting Peradeniya undergraduates represent Sri Lanka abroad without risking academic standing."
    ]
  }
];

export const merchBatchPlan = {
  pilotUnits: 50,
  baseUnits: 150,
  stretchUnits: 300,
  pilotPriceLkr: 2000,
  netSupportPerFanShirt: 600,
  window: "Dec 2026 to Feb 2027",
  auditNote:
    "Every batch follows our low-risk phased fundraising plan: 50-shirt pilot scaling to 150 units on confirmed pre-orders, audited by Senior Treasurer Dr. Indrani Kularathna."
};

export const merchItems = [
  {
    id: "autosoc-geo-jersey",
    name: "Automotive Society Geometric Team Jersey",
    edition: "Batch 1 Fan and Member Pilot",
    category: "Jerseys",
    price: 2000,
    fabric: "Breathable isometric-weave athletic jersey with cyan side piping",
    fit: "Athletic V-neck track cut (front and back crests)",
    image: "assets/images/merch-jersey-autosoc.jpg",
    imageAlt: "Front and back official design of the black and cyan Automotive Society University of Peradeniya geometric team jersey",
    colors: [
      { name: "Carbon and Cyan", hex: "#00C8DC" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description:
      "Official Automotive Society and Optimum Racing V-neck jersey featuring the University of Peradeniya crest, Automotive Society mark, Optimum Racing and FS sleeve emblems, and full back lettering. Priced at our Batch 1 Pilot tier."
  },
  {
    id: "fs-polo-navy",
    name: "Optimum Racing Navy and Cyan Tech Polo",
    edition: "FSUK 2027 Official Team Edition",
    category: "Official polos",
    price: 2800,
    fabric: "Structured performance pique with subtle lower circuit grid",
    fit: "Tailored collared pit-wall fit",
    image: "assets/images/merch-polo-navy.jpg",
    imageAlt: "Front and back official design of the deep navy and cyan Formula Student Association Optimum Racing polo shirt",
    colors: [
      { name: "Motorsport Navy and Cyan", hex: "#142B4F" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description:
      "Deep motorsport navy polo with electric cyan collar and cuff piping, subtle circuit-grid body texture, cyan University of Peradeniya crest, FS Optimum Racing chest mark, and Formula Student Association back print."
  },
  {
    id: "fs-polo-gold",
    name: "Optimum Racing Black and Gold Executive Polo",
    edition: "Formula Student Association Heritage Edition",
    category: "Official polos",
    price: 2800,
    fabric: "Heavyweight matte obsidian technical knit with gold collar trim",
    fit: "Structured collared presentation fit",
    image: "assets/images/merch-polo-gold.jpg",
    imageAlt: "Front and back official design of the black and gold Formula Student Association Optimum Racing polo shirt",
    colors: [
      { name: "Obsidian and Peradeniya Gold", hex: "#C59B27" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description:
      "Built for FSUK 2027 static judging panels, sponsor pitches, and Motorsport Summit appearances. Pairs matte black fabric with metallic gold collar tipping, full-color Peradeniya crest, and gold Optimum Racing back wordmark."
  }
];
