export interface PhaseItem {
  label: string;
  status: "done" | "active" | "planned";
  text: string;
}

export interface ResearchItem {
  id: string;
  tag: string;
  status: string;
  title: string;
  summary: string;
  metric: string;
  feedback?: string;
  stack: string[];
  phases: PhaseItem[];
  vimeoId?: string;
  vimeoHash?: string;
  youtubeId?: string;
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
  insight?: string;
  stack: string[];
  phases: PhaseItem[];
  vimeoId?: string;
  vimeoHash?: string;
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
  domain: "hamzahkhan.dev",
  schoolContext: "Lambert High School · Suwanee, Georgia · Class of 2027",
  headline:
    "Modeling wireless interference and chip power bottlenecks, plus hands-on hardware and computer architecture builds.",
  intro:
    "Senior at Lambert High School exploring RF systems, VLSI interconnects, and computer architecture through independent simulations, low-level coding, and benchtop prototyping. Focused on understanding real trade-offs—what breaks, why it breaks, and how to fix it.",
  githubProfile: "https://github.com/HamzahtheKhan",
  scores: [
    { label: "ACT Composite", value: "36" },
    { label: "SAT Total", value: "1580 (790 M · 790 EBRW)" },
    { label: "GPA (Weighted | Unweighted)", value: "4.53 / 4.0  |  4.0 / 4.0" },
  ],
};

// BUCKET 1: Research & Modeling Projects
export const researchProjects: ResearchItem[] = [
  {
    id: "canyon-rf",
    tag: "01 · 5G Street-Canyon Modeling",
    status: "Active Build",
    title: "Why Adding More 5G Towers Can Make Dead Zones Worse",
    summary:
      "Interactive 2D street-canyon simulator (FastAPI/React) modeling 3.5 GHz clear vs. blocked signal loss (LOS/NLOS), a receiver-by-pole gain matrix, linear-power (mW) signal-plus-interference math for SINR, and greedy (step-by-step best-spot) tower placement.",
    metric:
      "Discovered that once towers are packed tighter than the sweet spot, 1-channel towers actually worsen dead zones via interference; so I added a 3-channel reuse fix.",
    feedback: "Jason McGlothlin (Verizon) — personal RF feedback",
    stack: ["Python", "NumPy", "FastAPI", "React", "3GPP UMi", "SINR"],
    phases: [
      { label: "P1 · Live", status: "done", text: "Static 2D LOS/NLOS + 3-channel reuse toggle (shipped)." },
      { label: "P2 · Mar '27", status: "active", text: "Configurable street grids & larger parameter sweeps." },
      { label: "P3 · Jun '27", status: "planned", text: "AI-assisted tower placement optimization." },
    ],
	vimeoId: "1257727150",
    githubUrl: "https://github.com/HamzahtheKhan",
    noteLabel: "README",
    noteUrl: "https://github.com/HamzahtheKhan",
  },
  {
    id: "static-ir-drop-prediction",
    tag: "02 · Chip Power-Grid Modeling",
    status: "Independent Study",
    title: "Spotting Power-Grid Bottlenecks on a Chip",
    summary:
      "Models 2D microprocessor power delivery networks using sparse linear algebra (Gv = i) to explore how dense current draws create voltage-drop hotspots before fabrication.",
    metric:
      "Simplified grid modeling highlights why power-grid geometry drives local voltage sag—built to learn solver bottlenecks rather than replace commercial EDA sign-off.",
    stack: ["Python", "SciPy", "Sparse Linear Algebra", "VLSI PDN"],
    phases: [
      { label: "P1 · Live", status: "done", text: "Static 2D Gv = i sparse grid solver (shipped)." },
      { label: "P2 · Mar '27", status: "active", text: "Larger synthetic PDN benchmarks & profiling." },
      { label: "P3 · Jun '27", status: "planned", text: "ML surrogate model for fast hotspot prediction." },
    ],
    githubUrl: "https://github.com/HamzahtheKhan/static-ir-drop-prediction",
    noteLabel: "PDF Note",
    noteUrl:
      "https://github.com/HamzahtheKhan/static-ir-drop-prediction/blob/main/docs/Fast%20Static%20IR-Drop%20Prediction.pdf",
  },
];

// BUCKET 2: Hands-On Hardware Build
export const hardwareProjects: ProjectItem[] = [
  {
    id: "fall-distress-detector",
    slotTag: "Benchtop Prototype · Offline Edge",
    period: "2026",
    title: "On-Device Fall Detection Without the Cloud",
    featured: true,
    summary:
      "A privacy-first fall and distress detector built to run locally on constrained hardware (Raspberry Pi + IMU accelerometer) with zero internet dependency or cloud streaming.",
    insight:
      "Focus: Low-latency local triggering and handling false positives from everyday drops and bumps.",
    stack: ["Raspberry Pi", "C", "IMU Sensor", "Offline Processing"],
    phases: [
      { label: "P1 · Live", status: "done", text: "Threshold-based local trigger on static logs." },
      { label: "P2 · Mar '27", status: "active", text: "Expanded IMU dataset & false-positive tuning." },
      { label: "P3 · Jun '27", status: "planned", text: "TinyML on-device fall classifier." },
    ],
    youtubeId: "REPLACE_WITH_FALL_DETECTOR_YT_ID",
    githubUrl: "https://github.com/HamzahtheKhan/fall-distress-detector",
    designDocUrl:
      "https://github.com/HamzahtheKhan/fall-distress-detector/blob/main/docs/DESIGN.md",
  },
];

// BUCKET 3: Computer Architecture & VLSI Explorations
export const architectureProjects: ProjectItem[] = [
  {
    id: "alu-risc-v-8bit",
    slotTag: "01 · Digital Logic",
    period: "2026",
    title: "8-Bit RISC-V ALU",
    summary:
      "Bitwise arithmetic logic unit and status flags implemented in C, verified against 1,000+ Python test vectors for edge cases.",
    insight:
      "Focus: Catching subtle overflow, carry, and sign-extension bugs before porting to Verilog RTL.",
    stack: ["C", "RISC-V", "Python Test Vectors"],
    phases: [
      { label: "P1 · Live", status: "done", text: "C reference ALU + 1,000+ test vectors." },
      { label: "P2 · Mar '27", status: "active", text: "Verilog RTL port & self-checking testbench." },
      { label: "P3 · Jun '27", status: "planned", text: "AI-generated edge-case fuzzing." },
    ],
    youtubeId: "REPLACE_WITH_ALU_YT_ID",
    githubUrl: "https://github.com/HamzahtheKhan/alu-risc-v-8bit",
    designDocUrl: "https://github.com/HamzahtheKhan/alu-risc-v-8bit#readme",
  },
  {
    id: "rc-wire-delay",
    slotTag: "02 · VLSI Interconnect",
    period: "2026",
    title: "RC Wire Delay Simulator",
    summary:
      "Visualizes why chip wires aren't 'free'—models Elmore delay scaling with a Java Spring Boot backend and an interactive React frontend.",
    insight:
      "Focus: Seeing how unbuffered wire delay grows quadratically with length, forcing repeaters in real layouts.",
    stack: ["Java", "Spring Boot", "React", "Elmore Delay"],
    phases: [
      { label: "P1 · Live", status: "done", text: "Fixed Elmore delay visualizer (shipped)." },
      { label: "P2 · Mar '27", status: "active", text: "Configurable RC trees & repeater insertion." },
      { label: "P3 · Jun '27", status: "planned", text: "ML wire-delay estimation layer." },
    ],
    youtubeId: "REPLACE_WITH_RC_WIRE_YT_ID",
    githubUrl: "https://github.com/HamzahtheKhan/rc-wire-delay-simulator",
    designDocUrl: "https://github.com/HamzahtheKhan/rc-wire-delay-simulator#readme",
  },
  {
    id: "cpu-tpu-bottleneck",
    slotTag: "03 · Computer Architecture",
    period: "2026",
    title: "CPU / TPU Bottleneck Simulator",
    summary:
      "Explores when processors stall on math versus memory bandwidth using a Java 21 concurrency and throughput profiler.",
    insight:
      "Focus: Pinpointing the inflection point where adding more threads stops helping performance.",
    stack: ["Java 21", "Concurrency", "Performance Profiling"],
    phases: [
      { label: "P1 · Live", status: "done", text: "Basic thread-scaling profiler (shipped)." },
      { label: "P2 · Mar '27", status: "active", text: "Multi-workload roofline sweeps." },
      { label: "P3 · Jun '27", status: "planned", text: "ML workload bottleneck predictor." },
    ],
    youtubeId: "REPLACE_WITH_BOTTLENECK_YT_ID",
    githubUrl: "https://github.com/HamzahtheKhan/cpu-tpu-bottleneck-simulator",
    designDocUrl:
      "https://github.com/HamzahtheKhan/cpu-tpu-bottleneck-simulator#readme",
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
    detail: "Memory layout, deterministic buffers, bitwise I/O, and embedded routines.",
  },
  {
    area: "Unix",
    window: "Next 6 Mo",
    detail: "Shell pipelines, POSIX processes, Makefiles/CMake, and CLI debugging.",
  },
  {
    area: "Verilog",
    window: "Next 6 Mo",
    detail:
      "Port my 8-bit RISC-V ALU to synthesizable Verilog RTL and verify it against a C reference model using self-checking testbenches.",
  },
  {
    area: "Machine Learning",
    window: "Next 6 Mo",
    detail: "Neural Networks and Deep Learning hands-on courses.",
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