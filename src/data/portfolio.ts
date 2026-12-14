
export interface ResearchItem {
  id: string;
  tag: string;
  status: string;
  title: string;
  summary: string;
  metric: string;
  stack: string[];
  githubUrl?: string;
  noteLabel?: string;
  noteUrl?: string;
}

export interface ProjectItem {
  id: string;
  slotTag: string;
  period: string;
  title: string;
  featured?: boolean;
  summary: string;
  stack: string[];
  youtubeId?: string;
  githubUrl: string;
  designDocUrl?: string;
}

export interface CourseScoreRow {
  course: string;
  mark: string;
  glow?: boolean;
}

export interface DualEnrollmentRow {
  course: string;
  meta: string;
  mark: string;
  glow?: boolean;
}

export interface DualEnrollmentGroup {
  institution: string;
  courses: DualEnrollmentRow[];
}

export interface RoadmapItem {
  area: string;
  window: string;
  detail: string;
}

export interface AchievementItem {
  badge: string;
  text: string;
}

export const profile = {
  name: "Hamzah Khan",
  domain: "hamzah.dev",
  schoolContext: "Lambert High School · Suwanee, Georgia · Class of 2027",
  headline:
    "",
  intro: "Senior at Lambert High School with a strong foundation in physics and math, exploring semiconductors, RF systems, and chip design through independent simulations and low-level coding. Building skills in C, Unix, Verilog, and machine learning while seeking asynchronous technical feedback from industry engineers.",
  githubProfile: "https://github.com/HamzahtheKhan",
  scores: [
    { label: "ACT Composite", value: "36" },
    { label: "SAT Total", value: "1580 (790 M · 790 EBRW)" },
    { label: "GPA (Weighted | Unweighted)", value: "4.53 / 4.0  |   4.0 / 4.0" },
  ],
};


export const researchProjects: ResearchItem[] = [
  {
    id: "static-ir-drop-prediction",
    tag: "01 · Static IR-Drop prediction",
    status: "Phase1 Active Research",
    title: "Fast Chip Voltage-Drop Predictor",
    summary:
      "Modeling 2D microprocessor power grids via sparse linear algebra (Gv=i) to train an ML surrogate that predicts time-critical static IR-drop hotspots faster than direct solvers.",
    metric: "Independent Research for purpose of learning under mentorship of  XX, Static Timing Analysis expert at Marvell/Intel with patents in this subject.",
    stack: ["Python", "PyTorch", "SciPy", "VLSI PDN"],
    githubUrl: "https://github.com/HamzahtheKhan/static-ir-drop-prediction",
    noteLabel: "PDF Note",
    noteUrl: "https://github.com/HamzahtheKhan/static-ir-drop-prediction/blob/main/docs/Fast%20Static%20IR-Drop%20Prediction.pdf",
  },
  {
    id: "5g-urban-rf-surrogate",
    tag: "02 · 5G Wireless Signal & Coverage Simulator",
    status: "Active Research",
    title: "5G Urban Radio Frequency Propagation Surrogate",
    summary:
      "Simulate how 5G signals degrade in dense city buildings to optimize cell tower placement and Network speed.",
    metric: "Independent wireless and networking project under mentorship of Jason McGlothlin- System Performance Engineer and RF expert at Verizon",
    stack: ["Python", "PyTorch", "Electromagnetics", "5G RF"],
    githubUrl: "https://github.com/HamzahtheKhan",
  }
];

export const projects: ProjectItem[] = [
  {
    id: "fall-distress-detector",
    slotTag: "Lead Demo · Edge AI",
    period: "2026",
    title: "Offline Fall & Distress Detector",
    featured: true,
    summary:
      "On-device inertial fall & distress detection with pure-C INT8 inference and zero cloud streaming.",
    stack: ["C", "INT8 Edge AI", "Embedded IMU"],
    youtubeId: "REPLACE_WITH_FALL_DETECTOR_YT_ID",
    githubUrl: "https://github.com/HamzahtheKhan/fall-distress-detector",
    designDocUrl:
      "https://github.com/HamzahtheKhan/fall-distress-detector/blob/main/docs/DESIGN.md",
  },
  {
    id: "rc-wire-delay",
    slotTag: "02 · VLSI Interconnect",
    period: "2026",
    title: "RC Wire Delay Simulator",
    summary:
      "Elmore delay interconnect modeling with a Java Spring Boot engine and interactive React visualizer.",
    stack: ["Java", "Spring Boot", "React", "Elmore Delay"],
    youtubeId: "REPLACE_WITH_RC_WIRE_YT_ID",
    githubUrl: "https://github.com/HamzahtheKhan/rc-wire-delay-simulator",
  },
  {
    id: "alu-risc-v-8bit",
    slotTag: "03 · Computer Architecture",
    period: "2026",
    title: "8-Bit RISC-V ALU",
    summary:
      "Bitwise ALU and status flags in C, validated against 1,000+ Python overflow and edge-case vectors.",
    stack: ["C", "RISC-V", "Python Tests"],
    youtubeId: "REPLACE_WITH_ALU_YT_ID",
    githubUrl: "https://github.com/HamzahtheKhan/alu-risc-v-8bit",
  },
  {
    id: "cpu-tpu-bottleneck",
    slotTag: "04 · Systems Telemetry",
    period: "2026",
    title: "CPU / TPU Bottleneck Simulator",
    summary:
      "Multi-core concurrency and saturation profiler in Java 21 pinpointing throughput inflection points.",
    stack: ["Java 21", "Concurrency", "Telemetry"],
    youtubeId: "REPLACE_WITH_BOTTLENECK_YT_ID",
    githubUrl: "https://github.com/HamzahtheKhan/cpu-tpu-bottleneck-simulator",
  },
];

export const apCoursesList: CourseScoreRow[] = [
  { course: "AP Calculus BC", mark: "5", glow: true },
  { course: "AP Physics C: Mechanics", mark: "5", glow: true },
  { course: "AP Chemistry", mark: "5", glow: true },
  { course: "AP Statistics", mark: "5", glow: true },
  { course: "AP CS Principles", mark: "5", glow: true },
  { course: "AP Physics 1", mark: "5", glow: true },
  { course: "AP Precalculus", mark: "5", glow: true },
  { course: "AP Biology (GAVS)", mark: "5" },
  { course: "AP English Lang & Comp / Am Lit", mark: "5" },
  { course: "AP US History", mark: "5" },
  { course: "AP World History", mark: "5" },
  { course: "AP Macroeconomics", mark: "5" },
  { course: "AP Microeconomics", mark: "5" },
  { course: "AP Physics C: Electricity & Magnetism", mark: "In-Progress", glow: true },
  { course: "AP Physics 2", mark: "In-Progress", glow: true },
  { course: "AP Computer Science A", mark: "In-Progress", glow: true },
  { course: "AP English Literature & Comp", mark: "In-Progress" },
];

export const testSnapshotRows: CourseScoreRow[] = [
  { course: "Weighted GPA", mark: "4.53 / 4.0" },
  { course: "Unweighted GPA", mark: "4.0 / 4.0" },
  { course: "ACT Composite", mark: "36" },
  { course: "SAT Total", mark: "1580 (790M · 790 EBRW)" },
  { course: "Middleton (Grades 9–10)", mark: "26.00 · Industry Scholar" },
];

export const dualEnrollmentGroups: DualEnrollmentGroup[] = [
  {
    institution: "Georgia Institute of Technology",
    courses: [
      {
        course: "MATH 1554 · Linear Algebra",
        meta: "Ongoing",
        mark: "In-Progress",
        glow: true,
      },
      {
        course: "MATH 2551 · Multivariable Calculus",
        meta: "Next Sem",
        mark: "Planned",
        glow: true,
      },
      {
        course: "CS 1331 · Intro to Object-Oriented Programming",
        meta: "Planned",
        mark: "Planned",
        glow: true,
      },
      {
        course: "DE Computer Science Principles",
        meta: "Completed",
        mark: "5",
        glow: true,
      },
    ],
  },
  {
    institution: "Lanier Technical College & Hillsborough CC",
    courses: [
      {
        course: "DE Program Design & Development",
        meta: "Lanier Tech",
        mark: "5",
        glow: true,
      },
      {
        course: "Computer Info Tech · Eng Grammar · FYE",
        meta: "Hillsborough CC",
        mark: "5",
      },
    ],
  },
];

export const sixMonthRoadmap: RoadmapItem[] = [
  {
    area: "C",
    window: "Next 6 Mo",
    detail: "Memory layout, deterministic buffers, bitwise I/O, and INT8 edge routines.",
  },
  {
    area: "Unix",
    window: "Next 6 Mo",
    detail: "Shell pipelines, POSIX processes, Makefiles/CMake, and CLI debugging.",
  },
  {
    area: "Verilog",
    window: "Next 6 Mo",
    detail: "Port my 8-bit RISC-V ALU to synthesizable Verilog RTL and verify it against a C reference model using self-checking testbenches..",
  },
  {
    area: "Machine Learning",
    window: "Next 6 Mo",
    detail: "Neural Networks and Deep Learning hands-on courses",
  },
];

export const achievements: AchievementItem[] = [
  {
    badge: "National · NLC",
    text: "9th Nationally in Network Design (2025 NLC Team); National qualifier in Intro to IT & Network Design.",
  },
  {
    badge: "FAMAT & Mu Lead",
    text: "1st in 2025 Regional Team Calculus; 20th/23rd individual FAMAT state rank; 2025–26 Mu Lead at Middleton.",
  },
  {
    badge: "Certs & Hardware",
    text: "CompTIA A+, ITF+, Linux Essentials (LPI), PMI Project Management Ready, Python Specialist & ITS networking certs; assembled a Dell OptiPlex 790.",
  },
];