export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectModule {
  name: string;
  detail: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  filterTag: "Full Stack" | "Cybersecurity" | "Social Impact" | "E-Commerce";
  tagline: string;
  description: string;
  overview: string;
  problemSolved: string;
  myRole: string;
  modules: ProjectModule[];
  highlights: string[];
  tech: string[];
  stackBreakdown: {
    label: string;
    items: string[];
    accent: "sky" | "emerald" | "violet" | "amber";
  }[];
  images: ProjectImage[];
  livePreview?: "cyber" | "amazon";
  previewHost: string;
  theme: "healthcare" | "impact" | "ecommerce" | "security";
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export type SkillCategoryKey =
  | "All"
  | "Frontend"
  | "Backend"
  | "Database"
  | "Tools & AI";

export interface SkillItem {
  name: string;
  detail: string;
  level: number;
  category: Exclude<SkillCategoryKey, "All">;
  accent: "sky" | "emerald" | "violet" | "amber" | "pink";
}

export interface SkillGroup {
  title: string;
  tag: Exclude<SkillCategoryKey, "All">;
  description: string;
  skills: SkillItem[];
}

export const PROFILE = {
  name: "Bharat Kaushik",
  firstName: "Bharat",
  monogram: "BK",
  role: "Full Stack Developer",
  roles: [
    "Full Stack Developer",
    "React.js & Next.js Developer",
    "Redux Toolkit & Tailwind Builder",
    "Python & FastAPI Backend Developer",
    "MCA Post Graduate (2024–2026)",
  ],
  shortBio:
    "MCA Post Graduate from Aggarwal College (MDU Rohtak, 2024–2026) based in Faridabad, Haryana. Full Stack Developer building responsive React.js, Next.js & Redux Toolkit interfaces powered by Python, FastAPI, SQLite, REST APIs, Google OAuth 2.0, and Google Gemini AI.",
  location: "Faridabad, Haryana, India",
  education: "MCA Post Graduate · Aggarwal College",
  university: "Aggarwal College (MDU Rohtak)",
  availability: "Fresher · Open to Full Stack Developer roles",
  email: "bharatkaushik57@gmail.com",
  githubHandle: "@Bharatkaushik07",
  githubUrl: "https://github.com/Bharatkaushik07",
  // Replace with your exact LinkedIn profile URL
  linkedinUrl: "https://www.linkedin.com/in/bharatkaushik07",
  resumeUrl: "/resume.pdf",
};

export const HERO_STATS = [
  { value: 10, suffix: "+", label: "Projects Built", color: "text-sky-400" },
  { value: 19, suffix: "+", label: "Tech Skills", color: "text-emerald-400" },
  { value: 2026, suffix: "", label: "MCA Batch", color: "text-violet-400" },
  { value: 100, suffix: "%", label: "Ready to Learn", color: "text-amber-300" },
];

export const ABOUT_HIGHLIGHTS = [
  { label: "Post Graduation", value: "MCA · Aggarwal College (2024–2026)", color: "text-sky-300" },
  { label: "Graduation", value: "B.Com (Vocational) · (2021–2023)", color: "text-amber-200" },
  { label: "Experience", value: "Fresher · Ready for Real-World Projects", color: "text-emerald-300" },
  { label: "Location", value: "Faridabad, Haryana, India", color: "text-cyan-300" },
  { label: "Frontend", value: "HTML · CSS · JS · React · Next.js · Redux", color: "text-sky-200" },
  { label: "Backend & DB", value: "Python · FastAPI · REST APIs · SQLite", color: "text-emerald-200" },
  { label: "Auth & AI", value: "Google OAuth 2.0 · Google Gemini AI", color: "text-fuchsia-300" },
  { label: "Languages", value: "Hindi, English", color: "text-violet-200" },
];

export const JOURNEY_TIMELINE = [
  {
    period: "2021 – 2023 · Graduation",
    title: "B.Com (Vocational)",
    subtitle: "Aggarwal College",
    description:
      "Completed undergraduate studies with a vocational focus while building discipline, analytical thinking, and curiosity for computers and modern web development.",
    accent: "from-amber-300 to-orange-400",
    dot: "bg-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.85)]",
  },
  {
    period: "2024 – 2026 · Post Graduation",
    title: "Master of Computer Applications (MCA)",
    subtitle: "Aggarwal College · MDU Rohtak",
    description:
      "Specialized in Full Stack Web Development — starting with Frontend (HTML, CSS, JavaScript ES6+, React.js, Next.js, Vite, Redux Toolkit, React Router DOM, Tailwind CSS, Bootstrap) and expanding into Backend (Python, FastAPI, REST APIs) and Database (SQLite).",
    accent: "from-sky-400 to-cyan-300",
    dot: "bg-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.85)]",
  },
  {
    period: "Hands-On Builds & Integrations",
    title: "Real-World Full Stack & AI Projects",
    subtitle: "MedCore · Nirnay Foundation · Amazon Clone · Cyber Security",
    description:
      "Built complete web platforms integrating Google OAuth 2.0 sign-in, Google Gemini AI, text-to-speech, Redux Toolkit state flows, Axios REST communication, RBAC, and network defense simulation.",
    accent: "from-emerald-400 to-teal-300",
    dot: "bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.85)]",
  },
];

export const PRINCIPLES = [
  {
    title: "1. Frontend Craft",
    description:
      "Responsive, multi-page user interfaces built with HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Vite, Redux Toolkit, React Router DOM, Tailwind CSS & Bootstrap.",
    accent: "sky",
  },
  {
    title: "2. Backend & APIs",
    description:
      "Clean server logic and fast RESTful APIs built using Python & FastAPI, connected seamlessly to React/Next.js apps via Axios and role-based access control (RBAC).",
    accent: "emerald",
  },
  {
    title: "3. Database Handling",
    description:
      "Structured relational storage using SQLite to manage hospital records, OPD/IPD, billing, blood bank, users, and application workflows reliably.",
    accent: "violet",
  },
  {
    title: "4. Auth, AI & Tooling",
    description:
      "Practical integration of Google OAuth 2.0 sign-in and Google Gemini AI, backed by daily workflows in Git/GitHub, VS Code, Termux, and Acode.",
    accent: "amber",
  },
];

export const CAPABILITIES = [
  {
    index: "01",
    title: "Full Stack Web Applications",
    description:
      "End-to-end web apps combining responsive React.js / Next.js UIs with Python & FastAPI APIs and SQLite relational persistence.",
    tags: ["React.js", "Next.js", "Python", "FastAPI", "SQLite"],
    accent: "sky",
  },
  {
    index: "02",
    title: "Responsive Frontend & State",
    description:
      "Clean, mobile-first interfaces with smooth animations, multi-page routing via React Router DOM, and predictable Redux Toolkit state.",
    tags: ["HTML5", "CSS3", "Tailwind", "Bootstrap", "Redux Toolkit"],
    accent: "violet",
  },
  {
    index: "03",
    title: "REST APIs & Backend Logic",
    description:
      "Well-structured CRUD endpoints, Axios integration, clean JSON responses, and role-based access control (RBAC) for real-world apps.",
    tags: ["FastAPI", "REST APIs", "Axios", "RBAC"],
    accent: "emerald",
  },
  {
    index: "04",
    title: "Auth, AI & Smart Integrations",
    description:
      "Modern features like Google OAuth 2.0 sign-in, Google Gemini AI assistants, text-to-speech tools, and security awareness concepts.",
    tags: ["Google OAuth 2.0", "Gemini AI", "TTS", "Git/GitHub"],
    accent: "amber",
  },
];

export const STRENGTHS = [
  { title: "Fast Learner", detail: "Quickly adapts to new frameworks, APIs, and project architectures." },
  { title: "Problem Solver", detail: "Breaks complex features like hospital workflows into clean modular steps." },
  { title: "Bilingual Communicator", detail: "Comfortable collaborating clearly in both Hindi and English." },
  { title: "Remote & Onsite Ready", detail: "Based in Faridabad, Haryana (Delhi NCR) — open to flexible teams." },
];

export const ARCHITECTURE_SLIDES = [
  {
    id: "frontend-layer",
    index: "01",
    title: "Responsive Frontend & State Management",
    badge: "Frontend Layer",
    description:
      "Interactive multi-page interfaces engineered with HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Vite, Tailwind CSS, and Bootstrap — with custom routing (React Router DOM) and Redux Toolkit state flows.",
    stack: ["HTML5", "CSS3", "React.js", "Next.js", "Vite", "Redux Toolkit"],
    gradient: "from-sky-500/22 via-cyan-500/12 to-transparent",
    badgeClass: "border-sky-400/45 bg-sky-500/15 text-sky-200",
  },
  {
    id: "backend-apis",
    index: "02",
    title: "Python, FastAPI & REST API Layer",
    badge: "Backend Layer",
    description:
      "Fast, structured backend endpoints powered by Python and FastAPI, handling authentication (Google OAuth 2.0), AI integration (Google Gemini AI), RBAC, and smooth Axios API communication.",
    stack: ["Python", "FastAPI", "REST APIs", "Axios", "OAuth 2.0", "Gemini AI"],
    gradient: "from-emerald-500/22 via-teal-500/12 to-transparent",
    badgeClass: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200",
  },
  {
    id: "database-security",
    index: "03",
    title: "SQLite Database & Security Hardening",
    badge: "Database & Security",
    description:
      "Reliable SQLite relational tables supporting full hospital operations (OPD/IPD, billing, pharmacy, blood bank) alongside threat-detection concepts and network defense simulation.",
    stack: ["SQLite", "RBAC", "Threat Detection", "Security Hardening", "Git/GitHub"],
    gradient: "from-violet-500/22 via-fuchsia-500/12 to-transparent",
    badgeClass: "border-violet-400/45 bg-violet-500/15 text-violet-200",
  },
];

// STRICT ORDER: Frontend (including Next.js!) -> Backend -> Database -> Tools & AI
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend Skills",
    tag: "Frontend",
    description:
      "Modern, responsive user interfaces, SSR/App Router apps, routing, and centralized state management.",
    skills: [
      { name: "HTML (HTML5)", detail: "Semantic & accessible page structure", level: 94, category: "Frontend", accent: "sky" },
      { name: "CSS (CSS3)", detail: "Flexbox, Grid, responsive & keyframes", level: 92, category: "Frontend", accent: "sky" },
      { name: "JavaScript (ES6+)", detail: "Async/await, DOM & modern JS patterns", level: 89, category: "Frontend", accent: "amber" },
      { name: "React.js", detail: "Hooks, reusable UI & component architecture", level: 90, category: "Frontend", accent: "sky" },
      { name: "Next.js", detail: "App Router, modern routing & fast React apps", level: 84, category: "Frontend", accent: "sky" },
      { name: "Vite", detail: "Fast dev server & modern frontend bundling", level: 86, category: "Frontend", accent: "violet" },
      { name: "Redux Toolkit", detail: "Centralized state slices & store flows", level: 85, category: "Frontend", accent: "violet" },
      { name: "React Router DOM", detail: "Multi-page SPA routing & navigation", level: 87, category: "Frontend", accent: "pink" },
      { name: "Tailwind CSS", detail: "Utility-first responsive design systems", level: 91, category: "Frontend", accent: "sky" },
      { name: "Bootstrap", detail: "Responsive grids & rapid UI components", level: 84, category: "Frontend", accent: "violet" },
    ],
  },
  {
    title: "Backend Skills",
    tag: "Backend",
    description:
      "Fast API endpoints, server-side logic, and seamless client-server communication.",
    skills: [
      { name: "Python", detail: "Core backend programming & logic", level: 89, category: "Backend", accent: "emerald" },
      { name: "FastAPI", detail: "High-speed Python REST API framework", level: 87, category: "Backend", accent: "emerald" },
      { name: "REST APIs", detail: "CRUD endpoints, JSON & HTTP workflows", level: 90, category: "Backend", accent: "emerald" },
      { name: "Axios", detail: "Client-to-API requests & response handling", level: 85, category: "Backend", accent: "amber" },
    ],
  },
  {
    title: "Database",
    tag: "Database",
    description:
      "Structured relational storage powering hospital, user, and project data workflows.",
    skills: [
      { name: "SQLite", detail: "Relational tables, CRUD queries & persistence", level: 86, category: "Database", accent: "violet" },
      { name: "DBMS Fundamentals", detail: "Schemas, relations & organized records", level: 84, category: "Database", accent: "pink" },
    ],
  },
  {
    title: "Tools, Auth & AI Integrations",
    tag: "Tools & AI",
    description:
      "Developer tools, version control, authentication, and AI-powered application features.",
    skills: [
      { name: "Git / GitHub", detail: "Version control, commits & repositories", level: 88, category: "Tools & AI", accent: "amber" },
      { name: "Google OAuth 2.0", detail: "Secure Google sign-in authentication", level: 84, category: "Tools & AI", accent: "emerald" },
      { name: "Google Gemini AI", detail: "AI assistant & text-to-speech features", level: 86, category: "Tools & AI", accent: "pink" },
      { name: "VS Code", detail: "Primary desktop development editor", level: 92, category: "Tools & AI", accent: "sky" },
      { name: "Termux", detail: "Mobile Linux terminal & CLI workflow", level: 82, category: "Tools & AI", accent: "emerald" },
      { name: "Acode", detail: "On-the-go mobile code editor", level: 84, category: "Tools & AI", accent: "amber" },
    ],
  },
];

// Marquee Row 1 = Frontend (with Next.js!) | Row 2 = Backend, Database, Auth & AI
export const MARQUEE_ROW_ONE = [
  "HTML5",
  "CSS3",
  "JavaScript (ES6+)",
  "React.js",
  "Next.js",
  "Vite",
  "Redux Toolkit",
  "React Router DOM",
  "Tailwind CSS",
  "Bootstrap",
];

export const MARQUEE_ROW_TWO = [
  "Python",
  "FastAPI",
  "REST APIs",
  "SQLite",
  "Axios",
  "Google OAuth 2.0",
  "Google Gemini AI",
  "Git / GitHub",
  "VS Code · Termux · Acode",
];

export const PROJECTS: Project[] = [
  {
    id: "medcore",
    index: "01",
    title: "MedCore",
    category: "Smart Hospital Management System",
    filterTag: "Full Stack",
    tagline:
      "Comprehensive Smart Hospital Management System digitizing and streamlining hospital operations through one centralized platform.",
    description:
      "Built with React.js, Python, FastAPI, SQLite, and REST APIs, MedCore covers Admin Dashboard, Doctor/Patient/OPD/IPD Management, Laboratory, Pharmacy, Billing, Blood Bank, and Emergency Management — enhanced with Google Gemini AI, text-to-speech, Google OAuth 2.0 sign-in, and RBAC.",
    overview:
      "MedCore is a full-scale Smart Hospital Management System designed to replace disconnected paperwork and spreadsheets with a single, connected healthcare web platform. From administrator welcome dashboards to patient appointments, lab reports, pharmacy stock, blood bank inventory, and emergency triage — every department works inside one unified system.",
    problemSolved:
      "Hospitals juggle dozens of daily workflows across reception, doctors, labs, pharmacy, and billing. Fragmented tools slow care down and cause record mismatches. MedCore centralizes every department with role-based access control (RBAC) so each staff member sees exactly what they need.",
    myRole: "Full Stack Developer — Designed UI, built FastAPI REST APIs, SQLite schema, OAuth 2.0 sign-in & Gemini AI features.",
    modules: [
      { name: "Admin Dashboard", detail: "Personalized welcome banner, live IST clock & centralized hospital controls." },
      { name: "Doctor Management", detail: "Doctor profiles, departments, schedules & consultation availability." },
      { name: "Patient Management", detail: "Centralized patient registration, history & appointment tracking." },
      { name: "OPD Management", detail: "Outpatient queue, consultation flow & visit records." },
      { name: "IPD Management", detail: "Inpatient admissions, ward tracking & discharge workflows." },
      { name: "Laboratory", detail: "Diagnostic test tracking, reports & department coordination." },
      { name: "Pharmacy", detail: "Medicine catalog, prescriptions & dispensing overview." },
      { name: "Billing & Blood Bank", detail: "Hospital invoicing plus blood group availability & inventory." },
      { name: "Emergency Management", detail: "Priority emergency routing & quick-response visibility." },
    ],
    highlights: [
      "Admin, Doctor, Patient, OPD/IPD, Lab, Pharmacy, Billing, Blood Bank & Emergency",
      "Integrated Google Gemini AI assistant & text-to-speech accessibility",
      "Google OAuth 2.0 sign-in with role-based access control (RBAC)",
    ],
    tech: [
      "React.js",
      "JavaScript",
      "Python",
      "FastAPI",
      "SQLite",
      "REST APIs",
      "Google OAuth 2.0",
      "Google Gemini AI",
      "HTML5",
      "CSS3",
    ],
    stackBreakdown: [
      { label: "Frontend", items: ["React.js", "JavaScript", "HTML5", "CSS3"], accent: "sky" },
      { label: "Backend & API", items: ["Python", "FastAPI", "REST APIs"], accent: "emerald" },
      { label: "Database", items: ["SQLite"], accent: "violet" },
      { label: "Auth & AI", items: ["Google OAuth 2.0", "Google Gemini AI", "Text-to-Speech", "RBAC"], accent: "amber" },
    ],
    images: [
      {
        src: "/projects/medcore.jpg",
        alt: "MedCore — Smart Hospital Management System screenshot",
        caption: "MedCore Smart Hospital hero, admin welcome bar & AI portal",
      },
    ],
    previewHost: "medcore.app",
    theme: "healthcare",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: true,
  },
  {
    id: "nirnay-recovery-foundation",
    index: "02",
    title: "Nirnay Foundation",
    category: "Social Impact · Web Application",
    filterTag: "Social Impact",
    tagline:
      "Responsive multi-page recovery awareness web app built around \"One Choice Changes a Family.\"",
    description:
      "Built using React.js, Vite, Tailwind CSS, React Router DOM, Redux Toolkit, Axios, Python, and FastAPI. Features an interactive Alcohol Health Impact Calculator, dynamic image galleries, custom client-side routing, and centralized state management with Redux Toolkit.",
    overview:
      "Nirnay Recovery Foundation (Suraksha Mission 2026) is a compassionate, multi-page social-impact web application focused on addiction recovery awareness and family safety. It combines clean Hindi-English messaging with interactive tools that help users understand health impacts and reach helpline support quickly.",
    problemSolved:
      "Many people seeking awareness or recovery guidance encounter cluttered or outdated pages. Nirnay presents structured, approachable sections — including an interactive Alcohol Health Impact Calculator, Reality Check, Community support, Bachon Ki Suraksha, and quick Helpline access.",
    myRole: "Full Stack Developer — Built multi-page React + Vite frontend, Redux Toolkit state, custom routing & FastAPI integration.",
    modules: [
      { name: "Health Impact Calculator", detail: "Interactive Alcohol Health Impact Calculator delivering personalized awareness insights." },
      { name: "Reality Check & Home", detail: "High-impact Hindi-English storytelling centered on \"One Choice Changes a Family.\"" },
      { name: "Dynamic Image Galleries", detail: "Responsive visual galleries optimized across desktop and mobile devices." },
      { name: "Community & Support", detail: "Structured community awareness section encouraging positive recovery habits." },
      { name: "Bachon Ki Suraksha", detail: "Dedicated awareness flow focused on child and family safety." },
      { name: "Helpline & Custom Routing", detail: "Instant helpline access powered by smooth React Router DOM navigation." },
    ],
    highlights: [
      "Interactive Alcohol Health Impact Calculator & dynamic galleries",
      "Multi-page custom routing using React Router DOM & Vite",
      "Centralized Redux Toolkit state management & Axios + FastAPI backend",
    ],
    tech: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "React Router DOM",
      "Redux Toolkit",
      "Axios",
      "Python",
      "FastAPI",
    ],
    stackBreakdown: [
      { label: "Frontend", items: ["React.js", "Vite", "Tailwind CSS", "React Router DOM"], accent: "sky" },
      { label: "State & API", items: ["Redux Toolkit", "Axios"], accent: "violet" },
      { label: "Backend", items: ["Python", "FastAPI"], accent: "emerald" },
    ],
    images: [
      {
        src: "/projects/nirnay-recovery.jpg",
        alt: "Nirnay Foundation Web Application screenshot",
        caption: "Nirnay Recovery Foundation — Suraksha Mission 2026",
      },
    ],
    previewHost: "nirnay-foundation.org",
    theme: "impact",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: true,
  },
  {
    id: "amazon-clone",
    index: "03",
    title: "Amazon Clone",
    category: "E-Commerce Web Application",
    filterTag: "E-Commerce",
    tagline:
      "Responsive e-commerce web application developed using HTML, CSS, and JavaScript.",
    description:
      "Recreates core online storefront patterns including product listings grid, clean search interface, hero slider, and custom responsive navigation built purely with semantic HTML, CSS, and vanilla JavaScript.",
    overview:
      "This Amazon Clone storefront project strengthens core web engineering fundamentals without relying on heavy frameworks — recreating multi-column product cards, a sticky navigation header, search bar, hero carousel banner, and responsive mobile layout using clean HTML, CSS, and JavaScript.",
    problemSolved:
      "Designed as a practical frontend engineering exercise to master CSS Grid/Flexbox layouts, DOM interactivity, e-commerce navigation hierarchy, and responsive design patterns from scratch.",
    myRole: "Web Developer — Hand-coded semantic HTML structure, responsive CSS styling, and interactive JavaScript components.",
    modules: [
      { name: "Custom Navigation Header", detail: "Top Amazon-inspired header with brand slot, location bar, account & cart UI." },
      { name: "Search Interface", detail: "Clean category selector and interactive storefront search bar layout." },
      { name: "Hero Carousel Slider", detail: "Featured promotional banner slider with crisp visual transitions." },
      { name: "Product Listings Grid", detail: "Multi-column responsive cards for Gaming, PCs, Fashion & daily essentials." },
    ],
    highlights: [
      "Responsive multi-category product listings & card layouts",
      "Clean search interface and interactive storefront header",
      "Custom navigation bar built with pure HTML, CSS & JavaScript",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    stackBreakdown: [
      { label: "Core Web", items: ["HTML", "CSS", "JavaScript"], accent: "amber" },
      { label: "Layout", items: ["Flexbox", "CSS Grid", "Responsive Design"], accent: "sky" },
    ],
    images: [
      {
        src: "/projects/amazon-ui.jpg",
        alt: "Amazon Clone live storefront UI screenshot",
        caption: "Live storefront view with carousel & category product cards",
      },
      {
        src: "/projects/amazon-cover.jpg",
        alt: "Amazon Clone showcase banner",
        caption: "Amazon Clone — Project Banner (HTML · CSS · JavaScript)",
      },
    ],
    livePreview: "amazon",
    previewHost: "amazon-clone.local",
    theme: "ecommerce",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: true,
  },
  {
    id: "cyber-defense",
    index: "04",
    title: "Cyber Security Defense Network",
    category: "Cybersecurity Simulation Project",
    filterTag: "Cybersecurity",
    tagline:
      "Simulation of network defense mechanisms focused on threat detection strategies and system security hardening.",
    description:
      "Explores how defensive layers protect modern systems through real-time alert awareness, threat detection modeling, validation practices, and structured system security hardening concepts.",
    overview:
      "Cyber Security Defense Network is a security-focused project simulating how modern network defense layers detect threats, monitor suspicious activity, and harden system boundaries against common attack surfaces.",
    problemSolved:
      "Modern web applications and networks face constant automated probes and misconfigurations. This project illustrates proactive threat detection concepts, defensive awareness, and structured hardening checklists.",
    myRole: "Developer & Researcher — Modeled defense workflows, alert categorization UI, and security hardening guidelines.",
    modules: [
      { name: "Network Defense Simulation", detail: "Layered defense visualization illustrating perimeter protection & traffic inspection." },
      { name: "Threat Detection Strategies", detail: "Concept model for identifying anomalies and categorizing alert severity." },
      { name: "System Security Hardening", detail: "Practical checklist covering access control, validation & safe configuration." },
      { name: "Live Monitoring HUD", detail: "High-contrast radar & live status log concept built for quick scanning." },
    ],
    highlights: [
      "Network defense mechanism simulation & monitoring concept",
      "Threat detection strategies & severity awareness breakdown",
      "Focus on system security hardening and safer web practices",
    ],
    tech: ["Network Defense", "Threat Detection", "Security Hardening", "Python", "FastAPI"],
    stackBreakdown: [
      { label: "Security Focus", items: ["Network Defense", "Threat Detection", "Security Hardening"], accent: "emerald" },
      { label: "Backend Concept", items: ["Python", "FastAPI", "RBAC"], accent: "violet" },
    ],
    images: [
      {
        src: "/projects/cyber-defense.jpg",
        alt: "Cyber Security Defense Network visual",
        caption: "Cyber Security Defense Network — Protection & Threat Awareness",
      },
    ],
    livePreview: "cyber",
    previewHost: "cyber-defense.secure",
    theme: "security",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: true,
  },
  // Additional mini builds & practice projects (05–10) bringing total showcase to 10+ projects
  {
    id: "gemini-ai-assistant",
    index: "05",
    title: "Gemini AI Chat Assistant",
    category: "AI Integration · Mini App",
    filterTag: "Full Stack",
    tagline:
      "Conversational AI assistant web app powered by Google Gemini AI, FastAPI, and React.js with text-to-speech responses.",
    description:
      "Built as a focused AI integration project featuring prompt history, clean dark chat bubbles, loading animations, FastAPI proxy routes, and optional voice playback.",
    overview:
      "A clean full stack AI chat interface demonstrating how Google Gemini AI APIs can be securely wrapped behind a Python FastAPI endpoint and rendered inside a responsive React.js chat UI with speech synthesis.",
    problemSolved:
      "Direct client-side AI calls expose keys and offer limited UX control. Routing through FastAPI keeps integrations organized, extensible, and ready for SQLite chat history.",
    myRole: "Full Stack Developer — Built React chat UI, FastAPI endpoint & Gemini AI prompt/response pipeline.",
    modules: [
      { name: "Chat Interface", detail: "Clean dark message thread with auto-scroll and typing indicator." },
      { name: "Gemini API Route", detail: "FastAPI REST endpoint connecting safely to Google Gemini AI." },
      { name: "Text-to-Speech Mode", detail: "One-click audio playback for accessible AI answers." },
      { name: "Conversation Reset", detail: "Quick prompt starters & clean session controls." },
    ],
    highlights: [
      "FastAPI backend proxy for Google Gemini AI",
      "Responsive React chat interface with dark theme",
      "Built-in text-to-speech output controls",
    ],
    tech: ["React.js", "Python", "FastAPI", "REST APIs", "Google Gemini AI"],
    stackBreakdown: [
      { label: "Frontend", items: ["React.js", "Tailwind CSS"], accent: "sky" },
      { label: "Backend & AI", items: ["Python", "FastAPI", "Google Gemini AI"], accent: "emerald" },
    ],
    images: [],
    previewHost: "gemini-chat.local",
    theme: "healthcare",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: false,
  },
  {
    id: "health-impact-calculator",
    index: "06",
    title: "Health Impact Calculator",
    category: "Interactive Tool · Redux App",
    filterTag: "Social Impact",
    tagline:
      "Interactive awareness calculator built with React.js, Redux Toolkit, and Tailwind CSS to visualize wellness impact scores.",
    description:
      "Extracted as a focused interactive module inspired by Nirnay Foundation, featuring slider inputs, real-time Redux state computation, and clear visual risk bands.",
    overview:
      "An engaging, mobile-friendly calculator utility allowing users to explore how daily habits affect long-term health scores and receive practical guidance instantly in the browser.",
    problemSolved:
      "Static articles rarely hold attention. Interactive sliders with immediate visual feedback make awareness data easier to understand and act on.",
    myRole: "Frontend & State Developer — Designed form flows, Redux Toolkit slices & responsive result cards.",
    modules: [
      { name: "Interactive Sliders", detail: "Instant input adjustments with real-time score updates." },
      { name: "Redux State Store", detail: "Centralized Redux Toolkit slices managing calculations & resets." },
      { name: "Visual Result Tiers", detail: "Color-coded health awareness indicators & guidance messages." },
      { name: "Mobile-First UI", detail: "Crisp Tailwind CSS layout tuned for phones & desktops." },
    ],
    highlights: [
      "Real-time score calculation via Redux Toolkit",
      "Responsive slider UI with Tailwind CSS",
      "Clear color-coded awareness feedback",
    ],
    tech: ["React.js", "Redux Toolkit", "Tailwind CSS", "Vite"],
    stackBreakdown: [
      { label: "Frontend", items: ["React.js", "Vite", "Tailwind CSS"], accent: "sky" },
      { label: "State", items: ["Redux Toolkit"], accent: "violet" },
    ],
    images: [],
    previewHost: "health-calc.local",
    theme: "impact",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: false,
  },
  {
    id: "fastapi-auth-rbac-kit",
    index: "07",
    title: "FastAPI Auth & RBAC Starter",
    category: "Backend API · Security Kit",
    filterTag: "Cybersecurity",
    tagline:
      "Reusable Python, FastAPI, SQLite & Google OAuth 2.0 authentication starter with role-based access control (RBAC).",
    description:
      "A modular backend foundation designed to speed up new Full Stack apps with clean REST routes, role permissions (Admin / Staff / User), and SQLite persistence.",
    overview:
      "Provides a structured FastAPI starter architecture covering login workflows, Google OAuth 2.0 integration concepts, RBAC route guards, and organized SQLite models.",
    problemSolved:
      "Rebuilding auth and role checks for every new project wastes time and introduces mistakes. This starter establishes clean, repeatable backend patterns.",
    myRole: "Backend Developer — Structured FastAPI routers, SQLite tables & RBAC access guards.",
    modules: [
      { name: "Google OAuth 2.0 Flow", detail: "Structured sign-in integration pattern for web clients." },
      { name: "RBAC Role Guards", detail: "Permission separation across Admin, Staff & standard users." },
      { name: "SQLite User Models", detail: "Clean relational table definitions and CRUD operations." },
      { name: "OpenAPI / REST Docs", detail: "Auto-documented FastAPI endpoints for quick frontend pairing." },
    ],
    highlights: [
      "Modular FastAPI + SQLite project layout",
      "Role-based access control (RBAC) patterns",
      "Google OAuth 2.0 ready sign-in structure",
    ],
    tech: ["Python", "FastAPI", "SQLite", "REST APIs", "Google OAuth 2.0"],
    stackBreakdown: [
      { label: "Backend & API", items: ["Python", "FastAPI", "REST APIs"], accent: "emerald" },
      { label: "DB & Auth", items: ["SQLite", "Google OAuth 2.0", "RBAC"], accent: "violet" },
    ],
    images: [],
    previewHost: "auth-kit.api",
    theme: "security",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: false,
  },
  {
    id: "taskflow-manager",
    index: "08",
    title: "TaskFlow Manager",
    category: "Productivity · Full Stack App",
    filterTag: "Full Stack",
    tagline:
      "Clean task & productivity tracker built with React.js, Redux Toolkit, Vite, Axios, and FastAPI CRUD APIs.",
    description:
      "Lightweight Kanban-inspired workflow tracker supporting task creation, priority badges, completion filters, and RESTful backend persistence.",
    overview:
      "A practical CRUD productivity web app showcasing seamless integration between a Redux-powered React.js board and Python/FastAPI REST endpoints stored in SQLite.",
    problemSolved:
      "Helps students and developers organize daily milestones, assignments, and coding tasks inside a clean distraction-free dark board.",
    myRole: "Full Stack Developer — Designed board UI, Redux slices, Axios calls & FastAPI CRUD routes.",
    modules: [
      { name: "Task CRUD Board", detail: "Create, edit, complete & filter tasks by priority or status." },
      { name: "Axios API Layer", detail: "Clean HTTP request wrapper handling FastAPI responses & errors." },
      { name: "SQLite Persistence", detail: "Saves tasks reliably across sessions and reloads." },
      { name: "Priority Badges", detail: "Color-coded High / Medium / Low visual indicators." },
    ],
    highlights: [
      "End-to-end CRUD with React + FastAPI + SQLite",
      "Global state & filters via Redux Toolkit",
      "Fast Vite build with Tailwind CSS styling",
    ],
    tech: ["React.js", "Vite", "Redux Toolkit", "Axios", "FastAPI", "SQLite"],
    stackBreakdown: [
      { label: "Frontend", items: ["React.js", "Vite", "Redux Toolkit"], accent: "sky" },
      { label: "Backend & DB", items: ["FastAPI", "Axios", "SQLite"], accent: "emerald" },
    ],
    images: [],
    previewHost: "taskflow.local",
    theme: "healthcare",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: false,
  },
  {
    id: "pulse-weather-dashboard",
    index: "09",
    title: "Pulse Weather & Info Hub",
    category: "API Practice · Frontend App",
    filterTag: "E-Commerce",
    tagline:
      "Responsive dashboard consuming live REST APIs with Axios/Fetch, clean cards, city search, and Bootstrap/CSS layouts.",
    description:
      "Built to sharpen asynchronous JavaScript, API error handling, loading skeletons, and responsive multi-card grid presentation across devices.",
    overview:
      "A crisp API-driven dashboard displaying current weather conditions, forecast cards, search history, and responsive mobile-first layouts using clean JS and CSS.",
    problemSolved:
      "Demonstrates practical async data fetching, loading states, graceful error banners, and clean card layout engineering.",
    myRole: "Web Developer — Built responsive dashboard grid, search flow & REST API consumer.",
    modules: [
      { name: "City Search Flow", detail: "Instant query input with validation & empty-state handling." },
      { name: "REST API Consumer", detail: "Clean async/await + Axios data parsing and error fallbacks." },
      { name: "Responsive Cards", detail: "Mobile-first metric cards built with CSS3 & Bootstrap." },
      { name: "Saved Lookups", detail: "Quick recent city chips for fast repeated checks." },
    ],
    highlights: [
      "Async REST API consumption with clean error states",
      "Responsive cards styled with CSS3 & Bootstrap",
      "Fast search UX with recent history chips",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Axios", "REST APIs"],
    stackBreakdown: [
      { label: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Bootstrap"], accent: "amber" },
      { label: "API", items: ["Axios", "REST APIs"], accent: "emerald" },
    ],
    images: [],
    previewHost: "pulse-hub.local",
    theme: "ecommerce",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: false,
  },
  {
    id: "portfolio-v2-showcase",
    index: "10",
    title: "Developer Portfolio v2",
    category: "Personal Brand · Next.js App",
    filterTag: "Full Stack",
    tagline:
      "This interactive dark-theme portfolio featuring Next.js App Router, Tailwind CSS, kinetic sliders, Command Palette & 3D cards.",
    description:
      "Engineered with custom CSS keyframes, 5-panel intro shutter reveal, live auto-typing code terminal, 3D tilt spotlight cards, slide-over project drawers, and Ctrl+K quick navigation.",
    overview:
      "A high-craft personal engineering showcase bringing together every part of my developer identity — Education, Frontend/Backend/Database skills, 10+ projects, interactive slides, and instant contact.",
    problemSolved:
      "Static PDF resumes don't show how a developer actually thinks about UI polish and interactivity. This portfolio turns my resume into a memorable live experience.",
    myRole: "Full Stack Developer & Designer — Architected components, animations, sliders & responsive layouts.",
    modules: [
      { name: "Kinetic Intro Slider", detail: "5-panel multi-color shutter reveal with staggered text slides." },
      { name: "Command Palette (Ctrl+K)", detail: "Spotlight launcher to jump to sections or open any project." },
      { name: "3D Tilt & Theme Switcher", detail: "Interactive spotlight cards & live color mood presets." },
      { name: "Project Detail Drawer", detail: "Slide-over panel with inner media carousel & segmented tabs." },
    ],
    highlights: [
      "Next.js App Router + Tailwind CSS dark architecture",
      "10+ projects with interactive drawers & sliders",
      "Live auto-typing terminal, Ctrl+K palette & ambient canvas",
    ],
    tech: ["Next.js", "React.js", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
    stackBreakdown: [
      { label: "Framework & UI", items: ["Next.js", "React.js", "Tailwind CSS"], accent: "sky" },
      { label: "Motion & Craft", items: ["CSS Keyframes", "Canvas API", "3D Tilt"], accent: "violet" },
    ],
    images: [],
    previewHost: "bharatkaushik.dev",
    theme: "impact",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: false,
  },
];
