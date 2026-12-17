// Single source of truth for all portfolio content (kept in sync with the CV).

export const profile = {
  name: "Hammad Akram",
  shortName: "H. Akram",
  roles: ["Full-Stack Developer", "Cybersecurity Enthusiast", "CS Student @ PUCIT"],
  tagline:
    "I build full-stack web apps with TypeScript, React and Next.js — and break into vulnerable systems in the lab to learn how to defend real ones.",
  location: "Lahore, Pakistan",
  email: "hamad.akram70@gmail.com",
  phone: "+92 311 6251731",
  phoneHref: "tel:+923116251731",
  linkedin: "https://www.linkedin.com/in/hammad-akram-3809b43a1",
  github: "https://github.com/hyehammad",
  cv: "Hammad_Akram_CV.pdf",
};

export const about = [
  "I'm a Computer Science undergraduate at PUCIT, University of the Punjab, working where software engineering meets security. I've shipped a full-stack hotel management system with automated tests, built a CTF platform for a university competition, and documented end-to-end exploitation of vulnerable services in an isolated lab.",
  "Before university I worked in client-facing sales, closing $15K in revenue in three months. That taught me to listen to what people actually need, and I bring it to every product I build. My interests span software engineering, cybersecurity, AI and DevOps.",
];

export const stats = [
  { value: "6", label: "Projects built" },
  { value: "ISO 27001", label: "Certified associate" },
  { value: "300+", label: "Event attendees served" },
  { value: "$15K", label: "Revenue closed in sales" },
];

export interface Education {
  school: string;
  degree: string;
  detail: string;
  period: string;
  location: string;
}

export const education: Education[] = [
  {
    school: "University of the Punjab (PUCIT)",
    degree: "BS Computer Science",
    detail: "CGPA 3.02 / 4.00 · 3rd semester",
    period: "2025 – Present",
    location: "Lahore",
  },
  {
    school: "Punjab Group of Colleges",
    degree: "Intermediate, FSc Pre-Medical",
    detail: "1092 / 1100 · 99.3%",
    period: "2019 – 2021",
    location: "Pakistan",
  },
  {
    school: "Government High School Farooqa",
    degree: "Matriculation, SSC",
    detail: "1058 / 1100 · 96.2%",
    period: "2019",
    location: "Farooqa",
  },
];

export type ProjectCategory = "Development" | "Security";

export interface ProjectImage {
  src: string; // path inside client/public
  alt: string;
  caption: string;
  url: string; // shown in the browser-frame address bar
}

export type ProjectVisual = "msf-terminal" | "ctf-board" | "osint-search";

export interface Project {
  title: string;
  org: string;
  role: string;
  year?: string;
  category: ProjectCategory;
  summary: string;
  highlights: string[];
  tech: string[];
  links?: { label: string; href: string }[];
  images?: ProjectImage[];
  visual?: ProjectVisual;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Hotel Management System",
    org: "University Project",
    role: "Full-Stack Developer",
    year: "2026",
    category: "Development",
    featured: true,
    summary:
      "Two live web apps — a staff portal and a guest booking portal — deployed on Vercel and Railway.",
    highlights: [
      "Relational schema for rooms, reservations and staff with Prisma; Zod validation keeps bad bookings out of the DB",
      "Argon2 password hashing on every staff account",
      "4 kinds of automated tests: unit, component, end-to-end and accessibility (Vitest + Playwright)",
    ],
    tech: ["TypeScript", "Next.js", "React", "Prisma", "MySQL", "Tailwind CSS"],
    links: [
      { label: "Guest Portal", href: "https://guest-portal-production-26c6e0ca.up.railway.app" },
      { label: "Staff Portal", href: "https://hotel-management-system-five-self.vercel.app/" },
    ],
    images: [
      {
        src: "projects/hotel-guest-home.jpg",
        alt: "Aurelmont House guest portal home page with a full-bleed lobby hero",
        caption: "Guest portal: landing page",
        url: "guest-portal-production.up.railway.app",
      },
      {
        src: "projects/hotel-guest-rooms.jpg",
        alt: "Suites and residences listing with room type filters and nightly tariffs",
        caption: "Guest portal: suites listing with filters and live availability",
        url: "guest-portal-production.up.railway.app/rooms",
      },
      {
        src: "projects/hotel-guest-booking.jpg",
        alt: "Booking form with suite selection, dates and a reservation summary",
        caption: "Guest portal: self-service booking with live price summary",
        url: "guest-portal-production.up.railway.app/book",
      },
      {
        src: "projects/hotel-staff-login.jpg",
        alt: "Staff portal sign-in screen",
        caption: "Staff portal: secure sign-in (Argon2-hashed accounts)",
        url: "hotel-management-system-five-self.vercel.app",
      },
    ],
  },
  {
    title: "Cyber Fest 2026 Website",
    org: "TechHierarchy",
    role: "Web Developer",
    year: "2026",
    category: "Development",
    summary:
      "Event website for Cyber Fest 2026 (Garrison University, Lahore): countdown, speakers, two-day timeline and registration.",
    highlights: ["Built the complete site, serving 300+ attendees"],
    tech: ["HTML", "CSS"],
    links: [{ label: "Live Site", href: "https://cyberfest.techierarchy.org/" }],
    images: [
      { src: "projects/cyberfest-home.jpg", alt: "Cyber Fest 2026 hero with countdown timer and register button", caption: "Landing page with live event countdown", url: "cyberfest.techierarchy.org" },
      { src: "projects/cyberfest-about.jpg", alt: "About Cyber Fest section with event stats", caption: "About section with event stats", url: "cyberfest.techierarchy.org/#about" },
      { src: "projects/cyberfest-timeline.jpg", alt: "Two-day event timeline with day tabs", caption: "Two-day event timeline", url: "cyberfest.techierarchy.org/#timeline" },
    ],
  },
  {
    title: "Metasploitable 2 Exploitation Lab",
    org: "Cybersecurity Lab",
    role: "Penetration Tester",
    category: "Security",
    summary:
      "Service-based vulnerability assessment of an intentionally vulnerable machine in an isolated lab.",
    highlights: [
      "Full enumeration → exploitation chain across 4+ critical services",
      "Remote access via vsftpd backdoor (CVE-2011-2523), Samba usermap script (CVE-2007-2447) and UnrealIRCd (CVE-2010-2075)",
      "Remediation report with CVE references, reproduction steps and patching strategies",
    ],
    tech: ["Vulnerability Assessment", "Exploitation", "CVE Research"],
    visual: "msf-terminal",
  },
  {
    title: "Bulcathon CTF Platform",
    org: "Bahria University",
    role: "Platform Developer",
    category: "Security",
    summary:
      "Capture The Flag competition platform for Bahria University's Bulcathon event, built on open-source CTFd.",
    highlights: [
      "One place for participants to solve challenges, submit flags and track scores",
      "Configured challenges, scoring and the live leaderboard so the event ran fully online",
    ],
    tech: ["CTFd", "Event Platforms"],
    visual: "ctf-board",
  },
  {
    title: "OSINT Exposure Assessment",
    org: "Cybersecurity Research",
    role: "OSINT Researcher",
    category: "Security",
    summary:
      "Passive internet-exposure research on IoT broadcast encoders using the Shodan search engine.",
    highlights: [
      "Device indexing and banner grabbing to find exposed HELO Plus encoders, filtered by geography and open port 80",
      "Flagged devices whose banners indicated unauthenticated access and documented how to secure them",
    ],
    tech: ["Shodan", "OSINT", "Banner Grabbing"],
    visual: "osint-search",
  },
  {
    title: "Personal Portfolio",
    org: "Personal Project",
    role: "Full-Stack Developer",
    year: "2026",
    category: "Development",
    summary:
      "The site you're on: a React + Vite front end with an Express 5 / PostgreSQL / Drizzle back end.",
    highlights: [
      "Express 5 API, PostgreSQL with Drizzle ORM and session-based auth (Passport)",
      "One link for universities and recruiters to review all projects and skills",
    ],
    tech: ["TypeScript", "React", "Vite", "Express", "PostgreSQL", "Drizzle"],
    featured: true,
    links: [
      { label: "Live Site", href: "https://portfoliohammadakram70.netlify.app/" },
      { label: "Source", href: "https://github.com/hyehammad/Portfolio-Main" },
    ],
    images: [
      { src: "projects/portfolio-home.jpg", alt: "Portfolio hero with the HA logo and gold serif name", caption: "Hero with logo, roles and CV download", url: "portfoliohammadakram70.netlify.app" },
      { src: "projects/portfolio-projects.jpg", alt: "Projects section with live screenshot gallery", caption: "Projects with live screenshot galleries", url: "portfoliohammadakram70.netlify.app/#projects" },
      { src: "projects/portfolio-experience.jpg", alt: "Experience and leadership timeline", caption: "Experience & leadership", url: "portfoliohammadakram70.netlify.app/#experience" },
      { src: "projects/portfolio-credentials.jpg", alt: "Certifications and awards section", caption: "Certifications & awards", url: "portfoliohammadakram70.netlify.app/#credentials" },
    ],
  },
];

export interface Experience {
  org: string;
  orgNote: string;
  role: string;
  period: string;
  bullets: string[];
}

export const experience: Experience[] = [
  {
    org: "Techman Ventures",
    orgNote: "Web development, SEO & SaaS services",
    role: "Sales & Client Solutions Representative",
    period: "Jul 2024 – Sep 2024",
    bullets: [
      "Closed 15 sales generating $15K in revenue in 3 months by matching each client's needs to the right digital service",
      "Trained new colleagues on the sales process and service catalogue",
    ],
  },
  {
    org: "Nixxe Solutions",
    orgNote: "Outbound campaigns for the US market",
    role: "Sales Representative",
    period: "Jan 2024 – Feb 2024",
    bullets: ["150+ outbound calls per day to US prospects; closed ~20 sales in 2 months"],
  },
];

export const leadership: Experience[] = [
  {
    org: "PUCIT, University of the Punjab",
    orgNote: "Class of 50 students",
    role: "Class Representative",
    period: "2 consecutive semesters",
    bullets: [
      "Elected for 2 consecutive terms as the main link between faculty and students",
    ],
  },
  {
    org: "Cyber Fest 2026 · TechHierarchy",
    orgNote: "300+ attendees",
    role: "Management Team Member",
    period: "2026",
    bullets: [
      "Coordinated speaker reception, schedules, logistics and food distribution",
      "Held two roles at once: managing the event and building its website",
    ],
  },
  {
    org: "AevaSoft",
    orgNote: "Startup",
    role: "Volunteer Front-End Developer",
    period: "",
    bullets: ["Built front-end pages for the startup's website"],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS"] },
  {
    title: "Web & Databases",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "Tailwind CSS",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "Prisma",
      "Drizzle ORM",
    ],
  },
  {
    title: "Security",
    items: [
      "Vulnerability Assessment",
      "Exploitation",
      "CVE Research",
      "OSINT (Shodan)",
      "CTFd",
      "ISO/IEC 27001",
    ],
  },
  {
    title: "Testing & Tools",
    items: ["Vitest", "Playwright", "Git", "GitHub", "Vercel", "Netlify", "Railway", "Figma"],
  },
  {
    title: "AI & Automation",
    items: ["LLMs", "Prompt Engineering", "LangGraph", "Pinecone", "n8n", "Make.com"],
  },
  { title: "Languages Spoken", items: ["English — Professional (IELTS 6.5)", "Urdu — Native"] },
];

export const certifications = [
  {
    title: "ISO/IEC 27001:2022 Information Security Associate",
    issuer: "SkillFront · Credential ID 81724774381153",
    date: "Dec 2026",
    featured: true,
  },
  { title: "Network Security Internship & Training", issuer: "TechHierarchy", date: "Mar 2026" },
  { title: "Cybersecurity Fundamentals", issuer: "CyberBridge Program", date: "Mar 2026" },
  { title: "AI Skills Training", issuer: "Microsoft AI Skills Fest", date: "2026" },
  { title: "Malware Development & Analysis Training", issuer: "Cyber Iftar", date: "" },
  { title: "IELTS Academic — Overall Band 6.5", issuer: "Language test", date: "" },
];

export const awards = [
  "Honhaar Scholarship — Government of Punjab (academic merit)",
  "Punjab Benevolent Fund Scholarship",
  "75% merit scholarship — University of Lahore",
  "Second Position for academic achievement at school",
  "Second Position — Tehsil-level Grade 5 Scholarship exam",
];
