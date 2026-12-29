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
    "GSAP & Tailwind UI Builder",
    "Python, FastAPI & JWT Developer",
    "MCA from MDU Rohtak (2024–2026)",
  ],
  shortBio:
    "MCA from MDU Rohtak (2024–2026). Full Stack Developer building responsive HTML5, CSS3, React.js, Next.js & GSAP interfaces powered by Python, FastAPI, REST APIs, JWT, SQL, PostgreSQL, Google OAuth 2.0, and Google Gemini AI.",
  location: "Faridabad, Haryana, India",
  education: "MCA from MDU Rohtak",
  university: "Maharshi Dayanand University (MDU), Rohtak",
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
  { value: 24, suffix: "+", label: "Tech & Tools", color: "text-emerald-400" },
  { value: 2026, suffix: "", label: "MCA Batch", color: "text-violet-400" },
  { value: 100, suffix: "%", label: "Ready to Learn", color: "text-amber-300" },
];

export const ABOUT_HIGHLIGHTS = [
  { label: "Post Graduation", value: "MCA from MDU Rohtak (2024–2026)", color: "text-sky-300" },
  { label: "Graduation", value: "B.Com (Computer Application) · (2021–2023)", color: "text-amber-200" },
  { label: "Experience", value: "Fresher · Ready for Real-World Projects", color: "text-emerald-300" },
  { label: "Location", value: "Faridabad, Haryana, India", color: "text-cyan-300" },
  { label: "Frontend", value: "HTML5 · CSS3 · JS · React · Next.js · GSAP", color: "text-sky-200" },
  { label: "Backend & DB", value: "Python · FastAPI · JWT · SQL · PostgreSQL", color: "text-emerald-200" },
  { label: "Design, SEO & AI", value: "SEO · Canva · OAuth 2.0 · Gemini AI", color: "text-fuchsia-300" },
  { label: "Languages", value: "Hindi, English", color: "text-violet-200" },
];

export const JOURNEY_TIMELINE = [
  {
    period: "2021 – 2023 · Graduation",
    title: "B.Com (Computer Application)",
    subtitle: "Aggarwal College",
    description:
      "Completed undergraduate studies in Computer Application, building strong foundations in computing, programming basics, and modern web development.",
    accent: "from-amber-300 to-orange-400",
    dot: "bg-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.85)]",
  },
  {
    period: "2024 – 2026 · Post Graduation",
    title: "MCA from MDU Rohtak",
    subtitle: "Master of Computer Applications · Maharshi Dayanand University",
    description:
      "Specialized in Full Stack Web Development — starting with Frontend (HTML5, CSS3, JavaScript ES6+, React.js, Next.js, Vite, Redux Toolkit, React Router DOM, Tailwind CSS, Bootstrap, GSAP) and advancing into Backend (Python, FastAPI, REST APIs, JWT) & Databases (SQL, PostgreSQL).",
    accent: "from-sky-400 to-cyan-300",
    dot: "bg-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.85)]",
  },
  {
    period: "Hands-On Builds & Integrations",
    title: "Real-World Full Stack, SEO & AI Projects",
    subtitle: "MedCore · Nirnay Foundation · Amazon Clone · Cyber Security",
    description:
      "Built 10+ web platforms integrating Google OAuth 2.0, JWT auth, Google Gemini AI, text-to-speech, Redux Toolkit state flows, Axios REST communication, RBAC, Canva visuals, and SEO best practices.",
    accent: "from-emerald-400 to-teal-300",
    dot: "bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.85)]",
  },
];

export const PRINCIPLES = [
  {
    title: "1. Frontend & Motion",
    description:
      "Responsive, animated UIs built with HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Vite, Redux Toolkit, React Router DOM, Tailwind CSS, Bootstrap & GSAP.",
    accent: "sky",
  },
  {
    title: "2. Backend, APIs & JWT",
    description:
      "Clean server logic and fast RESTful APIs built with Python & FastAPI, secured with JWT token auth, Axios integration & role-based access control (RBAC).",
    accent: "emerald",
  },
  {
    title: "3. Database Handling",
    description:
      "Structured relational storage using SQL & PostgreSQL to manage hospital records, OPD/IPD, billing, blood bank, users, and application workflows reliably.",
    accent: "violet",
  },
  {
    title: "4. SEO, Design & AI",
    description:
      "Google OAuth 2.0, Google Gemini AI, on-page SEO, Canva graphics, and daily workflows in Git/GitHub, VS Code, Termux, and Acode.",
    accent: "amber",
  },
];

export const CAPABILITIES = [
  {
    index: "01",
    title: "Full Stack Web Applications",
    description:
      "End-to-end web apps combining responsive React.js / Next.js UIs with Python & FastAPI APIs, JWT auth, and SQL / PostgreSQL persistence.",
    tags: ["React.js", "Next.js", "Python", "FastAPI", "JWT", "PostgreSQL"],
    accent: "sky",
  },
  {
    index: "02",
    title: "Animated Frontend & State",
    description:
      "Mobile-first HTML5/CSS3 interfaces with smooth GSAP & keyframe motion, multi-page routing, and predictable Redux Toolkit state.",
    tags: ["HTML5", "CSS3", "GSAP", "Tailwind CSS", "Redux Toolkit"],
    accent: "violet",
  },
  {
    index: "03",
    title: "REST APIs & Authentication",
    description:
      "Well-structured CRUD endpoints, Axios integration, JWT token auth, Google OAuth 2.0 sign-in, and role-based access control (RBAC).",
    tags: ["FastAPI", "REST APIs", "JWT", "OAuth 2.0", "Axios"],
    accent: "emerald",
  },
  {
    index: "04",
    title: "SEO, Design & AI Features",
    description:
      "Search-friendly SEO metadata & sitemaps, clean Canva visuals, Google Gemini AI assistants, and text-to-speech accessibility tools.",
    tags: ["SEO", "Canva", "Google Gemini AI", "Git/GitHub"],
    accent: "amber",
  },
];

export const STRENGTHS = [
  { title: "Fast Learner", detail: "Quickly adapts to new frameworks, APIs, and project architectures." },
  { title: "Problem Solver", detail: "Breaks complex features like hospital workflows into clean modular steps." },
  { title: "Bilingual Communicator", detail: "Comfortable collaborating clearly in both Hindi and English." },
  { title: "Phone & Laptop Ready", detail: "Every layout is responsive, fast & tuned for mobile and desktop." },
];

export const ARCHITECTURE_SLIDES = [
  {
    id: "frontend-layer",
    index: "01",
    title: "Responsive Frontend & GSAP Motion",
    badge: "Frontend Layer",
    description:
      "Interactive multi-page interfaces engineered with HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Vite, Tailwind CSS, Bootstrap & GSAP — with custom routing and Redux Toolkit state flows.",
    stack: ["HTML5", "CSS3", "React.js", "Next.js", "GSAP", "Redux Toolkit"],
    gradient: "from-sky-500/22 via-cyan-500/12 to-transparent",
    badgeClass: "border-sky-400/45 bg-sky-500/15 text-sky-200",
  },
  {
    id: "backend-apis",
    index: "02",
    title: "Python, FastAPI, REST APIs & JWT Auth",
    badge: "Backend Layer",
    description:
      "Fast, structured backend endpoints powered by Python and FastAPI, handling JWT authentication, Google OAuth 2.0, AI integration (Google Gemini AI), RBAC, and smooth Axios communication.",
    stack: ["Python", "FastAPI", "REST APIs", "JWT", "Axios", "Gemini AI"],
    gradient: "from-emerald-500/22 via-teal-500/12 to-transparent",
    badgeClass: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200",
  },
  {
    id: "database-seo",
    index: "03",
    title: "SQL, PostgreSQL, SEO & Security",
    badge: "Database & Growth",
    description:
      "Reliable SQL & PostgreSQL relational tables supporting full hospital operations alongside threat-detection concepts, Canva visuals, and technical SEO for fast search visibility.",
    stack: ["SQL", "PostgreSQL", "RBAC", "SEO", "Canva"],
    gradient: "from-violet-500/22 via-fuchsia-500/12 to-transparent",
    badgeClass: "border-violet-400/45 bg-violet-500/15 text-violet-200",
  },
];

// STRICT ORDER: Frontend (HTML5, CSS3, Next.js, GSAP) -> Backend (Python, FastAPI, REST APIs, JWT, Axios) -> Database -> Tools, Design, SEO & AI
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend Skills",
    tag: "Frontend",
    description:
      "Modern, responsive user interfaces, SSR/App Router apps, smooth GSAP motion, and state management.",
    skills: [
      { name: "HTML5", detail: "Semantic & SEO-friendly page structure", level: 95, category: "Frontend", accent: "sky" },
      { name: "CSS3", detail: "Flexbox, Grid, responsive & keyframe motion", level: 93, category: "Frontend", accent: "sky" },
      { name: "JavaScript (ES6+)", detail: "Async/await, DOM & modern JS patterns", level: 89, category: "Frontend", accent: "amber" },
      { name: "React.js", detail: "Hooks, reusable UI & component architecture", level: 90, category: "Frontend", accent: "sky" },
      { name: "Next.js", detail: "App Router, SEO metadata & fast React apps", level: 85, category: "Frontend", accent: "sky" },
      { name: "GSAP", detail: "ScrollTrigger, timelines & 60fps UI animations", level: 82, category: "Frontend", accent: "emerald" },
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
      "Fast API endpoints, JWT authentication, server-side logic, and seamless client-server communication.",
    skills: [
      { name: "Python", detail: "Core backend programming & logic", level: 89, category: "Backend", accent: "emerald" },
      { name: "FastAPI", detail: "High-speed Python REST API framework", level: 88, category: "Backend", accent: "emerald" },
      { name: "REST APIs", detail: "CRUD endpoints, JSON & HTTP workflows", level: 90, category: "Backend", accent: "emerald" },
      { name: "JWT", detail: "Token-based auth, protected routes & sessions", level: 85, category: "Backend", accent: "pink" },
      { name: "Axios", detail: "Client-to-API requests & response handling", level: 86, category: "Backend", accent: "amber" },
    ],
  },
  {
    title: "Database",
    tag: "Database",
    description:
      "Structured relational storage powering hospital, user, and project data workflows.",
    skills: [
      { name: "SQL", detail: "Relational queries, joins, CRUD & filtering", level: 88, category: "Database", accent: "violet" },
      { name: "PostgreSQL", detail: "Scalable relational database & indexing", level: 85, category: "Database", accent: "sky" },
      { name: "DBMS Fundamentals", detail: "Schemas, relations & organized records", level: 84, category: "Database", accent: "pink" },
    ],
  },
  {
    title: "Tools, Design, SEO & AI",
    tag: "Tools & AI",
    description:
      "Version control, authentication, AI features, search optimization, and visual design tools.",
    skills: [
      { name: "Git / GitHub", detail: "Version control, commits & repositories", level: 88, category: "Tools & AI", accent: "amber" },
      { name: "Google OAuth 2.0", detail: "Secure Google sign-in authentication", level: 84, category: "Tools & AI", accent: "emerald" },
      { name: "Google Gemini AI", detail: "AI assistant & text-to-speech features", level: 87, category: "Tools & AI", accent: "pink" },
      { name: "SEO", detail: "Meta tags, Open Graph, sitemap & JSON-LD", level: 85, category: "Tools & AI", accent: "emerald" },
      { name: "Canva", detail: "UI banners, thumbnails & graphic assets", level: 88, category: "Tools & AI", accent: "sky" },
      { name: "VS Code", detail: "Primary desktop development editor", level: 92, category: "Tools & AI", accent: "sky" },
      { name: "Termux", detail: "Mobile Linux terminal & CLI workflow", level: 82, category: "Tools & AI", accent: "emerald" },
      { name: "Acode", detail: "On-the-go mobile code editor", level: 84, category: "Tools & AI", accent: "amber" },
    ],
  },
];

// Marquee Row 1 = Frontend (HTML5, CSS3, Next.js, GSAP) | Row 2 = Backend, Database, JWT, SEO, Canva & AI
export const MARQUEE_ROW_ONE = [
  "HTML5",
  "CSS3",
  "JavaScript (ES6+)",
  "React.js",
  "Next.js",
  "GSAP",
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
  "JWT",
  "SQL",
  "PostgreSQL",
  "Axios",
  "Google OAuth 2.0",
  "Google Gemini AI",
  "SEO",
  "Canva",
  "Git / GitHub",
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
      "Built with React.js, JavaScript, Python, FastAPI, JWT, SQL, PostgreSQL, and REST APIs, MedCore covers Admin Dashboard, Doctor/Patient/OPD/IPD Management, Laboratory, Pharmacy, Billing, Blood Bank, and Emergency Management — enhanced with Google Gemini AI, text-to-speech, Google OAuth 2.0 sign-in, and RBAC.",
    overview:
      "MedCore is a full-scale Smart Hospital Management System designed to replace disconnected paperwork and spreadsheets with a single, connected healthcare web platform. From administrator welcome dashboards to patient appointments, lab reports, pharmacy stock, blood bank inventory, and emergency triage — every department works inside one unified system.",
    problemSolved:
      "Hospitals juggle dozens of daily workflows across reception, doctors, labs, pharmacy, and billing. Fragmented tools slow care down and cause record mismatches. MedCore centralizes every department with JWT authentication and role-based access control (RBAC).",
    myRole: "Full Stack Developer — Designed UI, built FastAPI REST APIs, JWT/OAuth auth, SQL / PostgreSQL schema & Gemini AI features.",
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
      "Google OAuth 2.0, JWT authentication & role-based access control (RBAC)",
    ],
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Python",
      "FastAPI",
      "JWT",
      "SQL",
      "PostgreSQL",
      "REST APIs",
      "Google OAuth 2.0",
      "Google Gemini AI",
    ],
    stackBreakdown: [
      { label: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js"], accent: "sky" },
      { label: "Backend & API", items: ["Python", "FastAPI", "REST APIs", "JWT"], accent: "emerald" },
      { label: "Database", items: ["SQL", "PostgreSQL"], accent: "violet" },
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
    myRole: "Full Stack Developer — Built multi-page React + Vite frontend, Redux Toolkit state, custom routing, Canva assets & FastAPI integration.",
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
      "HTML5",
      "CSS3",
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
      { label: "Frontend", items: ["HTML5", "CSS3", "React.js", "Vite", "Tailwind CSS", "React Router DOM"], accent: "sky" },
      { label: "State & API", items: ["Redux Toolkit", "Axios"], accent: "violet" },
      { label: "Backend & Design", items: ["Python", "FastAPI", "Canva"], accent: "emerald" },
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
      "Responsive e-commerce web application developed using HTML5, CSS3, and JavaScript.",
    description:
      "Recreates core online storefront patterns including product listings grid, clean search interface, hero slider, and custom responsive navigation built purely with semantic HTML5, CSS3, and vanilla JavaScript.",
    overview:
      "This Amazon Clone storefront project strengthens core web engineering fundamentals without relying on heavy frameworks — recreating multi-column product cards, a sticky navigation header, search bar, hero carousel banner, and responsive mobile layout using clean HTML5, CSS3, and JavaScript.",
    problemSolved:
      "Designed as a practical frontend engineering exercise to master CSS3 Grid/Flexbox layouts, DOM interactivity, e-commerce navigation hierarchy, and responsive design patterns from scratch.",
    myRole: "Web Developer — Hand-coded semantic HTML5 structure, responsive CSS3 styling, and interactive JavaScript components.",
    modules: [
      { name: "Custom Navigation Header", detail: "Top Amazon-inspired header with brand slot, location bar, account & cart UI." },
      { name: "Search Interface", detail: "Clean category selector and interactive storefront search bar layout." },
      { name: "Hero Carousel Slider", detail: "Featured promotional banner slider with crisp visual transitions." },
      { name: "Product Listings Grid", detail: "Multi-column responsive cards for Gaming, PCs, Fashion & daily essentials." },
    ],
    highlights: [
      "Responsive multi-category product listings & card layouts",
      "Clean search interface and interactive storefront header",
      "Custom navigation bar built with pure HTML5, CSS3 & JavaScript",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    stackBreakdown: [
      { label: "Core Web", items: ["HTML5", "CSS3", "JavaScript"], accent: "amber" },
      { label: "Layout", items: ["Flexbox", "CSS3 Grid", "Responsive Design"], accent: "sky" },
    ],
    images: [
      {
        src: "/projects/amazon-clone-real.jpg",
        alt: "Amazon Clone — Clothes, Electronics, Furniture, Beauty, Toys & Fashion storefront",
        caption: "Amazon Clone — Live Multi-Category Storefront (HTML5 · CSS3 · JS)",
      },
      {
        src: "/projects/amazon-ui.jpg",
        alt: "Amazon Clone alternate storefront carousel view",
        caption: "Alternate storefront view with hero carousel & product cards",
      },
    ],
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
      "Explores how defensive layers protect modern systems through real-time alert awareness, threat detection modeling, JWT security practices, and structured system security hardening concepts.",
    overview:
      "Cyber Security Defense Network is a security-focused project simulating how modern network defense layers detect threats, monitor suspicious activity, and harden system boundaries against common attack surfaces.",
    problemSolved:
      "Modern web applications and networks face constant automated probes and misconfigurations. This project illustrates proactive threat detection concepts, defensive awareness, and structured hardening checklists.",
    myRole: "Developer & Researcher — Modeled defense workflows, alert categorization UI, and security hardening guidelines.",
    modules: [
      { name: "Network Defense Simulation", detail: "Layered defense visualization illustrating perimeter protection & traffic inspection." },
      { name: "Threat Detection Strategies", detail: "Concept model for identifying anomalies and categorizing alert severity." },
      { name: "System Security Hardening", detail: "Practical checklist covering JWT access control, validation & safe configuration." },
      { name: "Live Monitoring HUD", detail: "High-contrast radar & live status log concept built for quick scanning." },
    ],
    highlights: [
      "Network defense mechanism simulation & monitoring concept",
      "Threat detection strategies & severity awareness breakdown",
      "Focus on system security hardening, JWT & safer web practices",
    ],
    tech: ["Network Defense", "Threat Detection", "JWT", "Python", "FastAPI"],
    stackBreakdown: [
      { label: "Security Focus", items: ["Network Defense", "Threat Detection", "Security Hardening"], accent: "emerald" },
      { label: "Backend & Auth", items: ["Python", "FastAPI", "JWT", "RBAC"], accent: "violet" },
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
      "Direct client-side AI calls expose keys and offer limited UX control. Routing through FastAPI keeps integrations organized, extensible, and ready for PostgreSQL chat history.",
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
      { label: "Frontend", items: ["HTML5", "CSS3", "React.js", "Tailwind CSS"], accent: "sky" },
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
      { label: "Frontend", items: ["HTML5", "CSS3", "React.js", "Vite", "Tailwind CSS"], accent: "sky" },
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
    category: "Backend API · JWT Security Kit",
    filterTag: "Cybersecurity",
    tagline:
      "Reusable Python, FastAPI, JWT, SQL, PostgreSQL & Google OAuth 2.0 authentication starter with role-based access control (RBAC).",
    description:
      "A modular backend foundation designed to speed up new Full Stack apps with clean REST routes, JWT bearer tokens, role permissions (Admin / Staff / User), and PostgreSQL persistence.",
    overview:
      "Provides a structured FastAPI starter architecture covering login workflows, signed JWT bearer tokens, Google OAuth 2.0 integration concepts, RBAC route guards, and organized SQL / PostgreSQL models.",
    problemSolved:
      "Rebuilding auth and role checks for every new project wastes time and introduces mistakes. This starter establishes clean, repeatable JWT & RBAC backend patterns.",
    myRole: "Backend Developer — Structured FastAPI routers, JWT middleware, PostgreSQL tables & RBAC access guards.",
    modules: [
      { name: "JWT Token Auth", detail: "Signed stateless bearer token creation & route verification." },
      { name: "Google OAuth 2.0 Flow", detail: "Structured sign-in integration pattern for web clients." },
      { name: "RBAC Role Guards", detail: "Permission separation across Admin, Staff & standard users." },
      { name: "PostgreSQL User Models", detail: "Clean relational table definitions and CRUD operations." },
    ],
    highlights: [
      "Modular FastAPI + JWT + PostgreSQL project layout",
      "Role-based access control (RBAC) patterns",
      "Google OAuth 2.0 ready sign-in structure",
    ],
    tech: ["Python", "FastAPI", "JWT", "SQL", "PostgreSQL", "Google OAuth 2.0"],
    stackBreakdown: [
      { label: "Backend & API", items: ["Python", "FastAPI", "REST APIs", "JWT"], accent: "emerald" },
      { label: "DB & Auth", items: ["SQL", "PostgreSQL", "Google OAuth 2.0", "RBAC"], accent: "violet" },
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
      "A practical CRUD productivity web app showcasing seamless integration between a Redux-powered React.js board and Python/FastAPI REST endpoints stored in PostgreSQL.",
    problemSolved:
      "Helps students and developers organize daily milestones, assignments, and coding tasks inside a clean distraction-free dark board.",
    myRole: "Full Stack Developer — Designed board UI, Redux slices, Axios calls & FastAPI CRUD routes.",
    modules: [
      { name: "Task CRUD Board", detail: "Create, edit, complete & filter tasks by priority or status." },
      { name: "Axios API Layer", detail: "Clean HTTP request wrapper handling FastAPI responses & errors." },
      { name: "PostgreSQL Persistence", detail: "Saves tasks reliably across sessions and reloads." },
      { name: "Priority Badges", detail: "Color-coded High / Medium / Low visual indicators." },
    ],
    highlights: [
      "End-to-end CRUD with React + FastAPI + PostgreSQL",
      "Global state & filters via Redux Toolkit",
      "Fast Vite build with Tailwind CSS styling",
    ],
    tech: ["React.js", "Vite", "Redux Toolkit", "Axios", "FastAPI", "SQL", "PostgreSQL"],
    stackBreakdown: [
      { label: "Frontend", items: ["React.js", "Vite", "Redux Toolkit"], accent: "sky" },
      { label: "Backend & DB", items: ["FastAPI", "Axios", "SQL", "PostgreSQL"], accent: "emerald" },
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
    category: "API Practice · Web App",
    filterTag: "Full Stack",
    tagline:
      "Responsive dashboard consuming live REST APIs with Axios/Fetch, clean cards, city search, and Bootstrap/CSS3 layouts.",
    description:
      "Built to sharpen asynchronous JavaScript, API error handling, loading skeletons, and responsive multi-card grid presentation across devices.",
    overview:
      "A crisp API-driven dashboard displaying current weather conditions, forecast cards, search history, and responsive mobile-first layouts using clean JS and CSS3.",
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
    category: "Personal Brand · Next.js & SEO",
    filterTag: "Full Stack",
    tagline:
      "This interactive dark-theme portfolio featuring Next.js App Router, Tailwind CSS, GSAP-inspired motion, SEO & Ask Bharat AI.",
    description:
      "Engineered with Next.js App Router, Tailwind CSS, 5-panel intro reveal, live auto-typing terminal, Ctrl+K Command Palette, Ask Bharat AI API route, sitemap/robots/JSON-LD SEO, and smooth mobile performance.",
    overview:
      "A high-craft personal engineering showcase bringing together every part of my developer identity — MCA from MDU Rohtak, Frontend/Backend/Database/SEO/Canva skills, 10+ projects, interactive slides, AI chat & instant contact.",
    problemSolved:
      "Static PDF resumes don't show how a developer actually thinks about UI polish, SEO, and interactivity. This portfolio turns my resume into a fast, memorable live web experience.",
    myRole: "Full Stack Developer & Designer — Architected components, animations, API route, SEO, Canva visuals & responsive layouts.",
    modules: [
      { name: "Kinetic Intro Slider", detail: "5-panel multi-color shutter reveal with staggered text slides." },
      { name: "Ask Bharat AI (/api/chat)", detail: "Gemini-powered assistant route with smart instant fallback." },
      { name: "Free Technical SEO", detail: "Dynamic sitemap.xml, robots.txt, Open Graph & JSON-LD Person schema." },
      { name: "Mobile-Tuned Performance", detail: "Adaptive lightweight background & blur tuning for zero phone lag." },
    ],
    highlights: [
      "Next.js App Router + Tailwind CSS + HTML5 + CSS3",
      "Technical SEO (sitemap, robots, JSON-LD) & mobile optimization",
      "10+ projects, Ctrl+K palette, API Lab & Ask Bharat AI",
    ],
    tech: ["Next.js", "React.js", "Tailwind CSS", "HTML5", "CSS3", "GSAP", "SEO", "Canva"],
    stackBreakdown: [
      { label: "Frontend", items: ["Next.js", "React.js", "Tailwind CSS", "HTML5", "CSS3", "GSAP"], accent: "sky" },
      { label: "SEO & AI", items: ["SEO", "JSON-LD", "Ask Bharat AI", "Canva"], accent: "violet" },
    ],
    images: [],
    previewHost: "my-portfolio-sage-two-14.vercel.app",
    theme: "impact",
    githubUrl: "https://github.com/Bharatkaushik07",
    featured: false,
  },
];
