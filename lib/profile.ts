// ─────────────────────────────────────────────────────────────────────────────
// EDIT THIS FILE to change everything on the profile page.
// Each `info` row renders as a colored label + value, neofetch-style.
// A row with `dynamic: "uptime"` shows your age, computed live from birthDate.
// A row with key "" renders as a blank spacer (section break).
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  // Prompt line: user@host, e.g. ekram@devops:~$
  user: "ekram",
  host: "devops",

  name: "Ekram Kumdin",
  role: "Infrastructure Manager · DevOps & Cloud Engineer",

  // ⇩ EDIT THIS: your birth date as "YYYY-MM-DD".
  // Drives the live "Uptime" row (years, months, days since you were born).
  birthDate: "1998-01-05",

  // Left panel style:
  //   "ascii" → your photo rendered as ASCII art (like the inspo profile)
  //   "photo" → your photo as a circular avatar (public/avatar.jpg)
  avatarMode: "ascii" as "ascii" | "photo",
  avatar: "/avatar.jpg", // used only when avatarMode = "photo"

  // The command "typed" at the top of the terminal.
  command: "neofetch",

  // Left→right label/value rows. `accent` picks the label color:
  //   cyan | yellow | green | magenta
  info: [
    // ── system / "about me" block ──────────────────────────────
    { key: "OS",       value: "macOS 16 · iOS · Kali Linux",            accent: "cyan" },
    { key: "Uptime",   dynamic: "uptime",                               accent: "cyan" }, // ← your age, live
    { key: "Host",     value: "10 Academy",                             accent: "cyan" },
    { key: "Kernel",   value: "DevOps & Cloud Engineer",                accent: "cyan" },
    { key: "Location", value: "Addis Ababa, Ethiopia",                  accent: "cyan" },

    { key: "" }, // spacer

    // ── skills / stack block (from CV) ─────────────────────────
    { key: "Cloud",     value: "AWS, Azure",                            accent: "yellow" },
    { key: "IaC",       value: "Terraform, Kubernetes, Docker",         accent: "yellow" },
    { key: "CI/CD",     value: "GitHub Actions, Azure DevOps",          accent: "yellow" },
    { key: "Monitoring",value: "Prometheus, Grafana",                   accent: "yellow" },
    { key: "Frontend",  value: "React, JavaScript, Tailwind, Redux",    accent: "yellow" },
    { key: "Backend",   value: "Node.js, Python, PostgreSQL",           accent: "yellow" },
    { key: "Certifications", value: "AWS SA–Associate · CCNA · Udacity Cloud Dev", accent: "yellow" },

    { key: "" }, // spacer

    // ── languages block ────────────────────────────────────────
    { key: "Languages.Programming", value: "Python, JavaScript, C++",   accent: "magenta" },
    { key: "Languages.Computer",    value: "SQL, YAML, HCL, Tailwind",  accent: "magenta" },
    { key: "Languages.Spoken",      value: "Amharic, English",          accent: "magenta" },
  ],

  // Contact / social links. Set href to "" to render as non-clickable text.
  contact: [
    { key: "Email",     value: "bintkumdin@gmail.com",          href: "mailto:bintkumdin@gmail.com",                            accent: "green" },
    { key: "LinkedIn",  value: "linkedin.com/in/ekram-kumdin",  href: "https://www.linkedin.com/in/ekram-kumdin/",              accent: "green" },
    { key: "GitHub",    value: "github.com/ikramkumdin",        href: "https://github.com/ikramkumdin",                         accent: "green" },
    { key: "Portfolio", value: "graphical site ↗",              href: "https://portfolio-six-iota-meypqlbclb.vercel.app/gui",   accent: "green" },
  ],
} as const;

export type InfoRow = (typeof profile.info)[number];
export type ContactRow = (typeof profile.contact)[number];

// ── Content shown by the interactive commands (about, projects, …) ──────

export const about = {
  headline: "Ekram Kumdin — Infrastructure Manager · DevOps & Cloud Engineer",
  intro:
    "Hi, I'm Ekram 👋 — a multi-cloud Infrastructure Manager and full-stack developer " +
    "based in Addis Ababa, Ethiopia.",
  summary:
    "I build systems that bridge high-performance infrastructure and user-centric design. " +
    "My work spans Medical AI, SaaS automation, and enterprise web — from automated " +
    "provisioning tools for pan-African academic cohorts to secure medical model-training " +
    "platforms. I'm happiest turning messy, manual infrastructure into one-click, " +
    "self-healing systems — and making the interface on top of it genuinely pleasant to use.",
  highlights: [
    "🏗️  Architect & automate AWS + Azure infrastructure with Terraform & Kubernetes",
    "⚡  Cut manual provisioning time by 60% at 10 Academy via custom CI/CD & autoscaling",
    "🩺  Built a secure, compliant medical-AI training platform on Azure (Grailabs)",
    "🎨  Full-stack: React front-ends sitting on cloud-native back-ends",
    "🎓  M.Sc. Computer Science (Cloud) · AWS Certified Solutions Architect – Associate",
  ],
  closing: "Currently keeping infrastructure boring (in the best way) at 10 Academy.",
};

// Each project may carry an `orgUrl` (company site), `repo` (source), and `demo` (live URL).
// Leave a field as "" to hide that link.
export const projects = [
  {
    name: "DevOps Terminal Portfolio",
    org: "Personal project",
    orgUrl: "",
    repo: "https://github.com/ikramkumdin/portfolio",
    demo: "https://portfolio-six-iota-meypqlbclb.vercel.app/gui",
    stack: "Next.js · TypeScript · LLM",
    desc: "This site — an interactive terminal + graphical portfolio with light/dark theming, a command interpreter, and an AI assistant that answers recruiter questions. Built with Next.js and deployed on Vercel.",
  },
  {
    name: "Lifolio",
    org: "Personal project",
    orgUrl: "",
    repo: "https://github.com/ikramkumdin/lifolio",
    demo: "https://lifolio-chi.vercel.app",
    stack: "React 19 · TypeScript · Vite · IndexedDB · PWA",
    desc: "\"Your life. Your wishes. Your experiences.\" A personal life portfolio that brings a wishlist, hobbies, projects and memories into one place. Track savings toward a wish, log practice hours and weekly streaks for a hobby, and tick off project milestones. When something is done, a \"What I gained\" reflection records what you learned, how it felt and whether you'd do it again, and it lands on a Memories wall of polaroids. Also has a timeline, a year in review with badges, before-and-after photo comparisons, and sage or lavender themes. Private by design: everything stays on the device, with one-file backups. Installs on a phone like an app.",
  },
  {
    name: "Autograph",
    org: "Personal project",
    orgUrl: "",
    repo: "https://github.com/ikramkumdin/autograph",
    demo: "https://autograph-six.vercel.app/en",
    stack: "Next.js 16 · React 19 · TypeScript · Supabase · Tailwind v4",
    desc: "A bilingual (Amharic/English) web app that recreates the childhood autograph book online. Owners pick a cover from ten hardcover designs, share a link or QR code, and friends each sign a page with a note, photos, stickers and doodles on a drag-and-drop canvas, no account needed. Owners approve pages, then read everything in an animated 3D flip-book. Lavender-and-blush landing page with a real-looking open book full of friends' handwriting, magic-link auth, full i18n and RLS-secured, privacy-first data.",
  },
  {
    name: "Wazi Journal",
    org: "Personal project",
    orgUrl: "",
    repo: "https://github.com/ikramkumdin/wazi-journal",
    demo: "https://wazi-journal.vercel.app",
    stack: "GitHub Actions · Node.js · Claude API · Vercel",
    desc: "A self-updating morning news brief on AI, cybersecurity, world affairs and Ethiopia — \"the world, thoughtfully told.\" A scheduled GitHub Actions job reads ~17 RSS/Atom feeds, uses Claude to pick stories and write short summaries (plus a \"detection angle\" for each security story), commits the edition as JSON, and Vercel redeploys. Installable as a phone web app with saved stories, weekly and monthly highlights, and an archive. No server, no database.",
  },
  {
    name: "Hikaya",
    org: "Personal project",
    orgUrl: "",
    repo: "https://github.com/ikramkumdin/hikaya",
    demo: "https://hikaya-sandy.vercel.app",
    stack: "Next.js 16 · React 19 · TypeScript · IndexedDB · PWA · Vitest",
    desc: "\"Every journey has a story.\" A travel journal that turns your trip memories and photos into a printable book. Write a memory, pick one of six page layouts or design the page yourself with a drag-and-drop editor (snapping, layers, undo), and preview it as a 3D page-turning book before saving a PDF. One shared TypeScript book engine handles pagination and rendering, so the preview, the flipbook and the PDF always match. Private by design: journals and photos stay on the device, with one-file backups to Google Drive. Installs on a phone like an app.",
  },
  {
    name: "tenx SaaS Management System",
    org: "10 Academy",
    orgUrl: "https://www.10academy.org",
    repo: "",
    demo: "",
    stack: "Terraform · Kubernetes · React",
    desc: "A management platform powering tenx's commercial services. Terraform + Kubernetes dynamically provision resources, and a React dashboard lets non-technical staff launch a new cohort with one click — with automated scaling and secure per-client isolation.",
  },
  {
    name: "Medical AI Training Platform",
    org: "Grailabs",
    orgUrl: "",
    repo: "",
    demo: "",
    stack: "Azure · React.js · IAM",
    desc: "Azure cloud infrastructure for a platform physicians use to train medical AI models. Built a React interface for doctors to work with complex datasets, with rigorous security and resource isolation for medical-data compliance.",
  },
  {
    name: "Enterprise Web Applications",
    org: "DAFTech Social ICT Solutions",
    orgUrl: "",
    repo: "",
    demo: "",
    stack: "React.js · Tailwind · Redux",
    desc: "Led development of responsive, enterprise-grade web apps with clean UI architecture and optimized user journeys, bridging stakeholders and technical teams for on-time delivery.",
  },
];

// Public repos you can browse the code of.
export const codeRepos = [
  { name: "AddisSoftware-test-project", url: "https://github.com/ikramkumdin/AddisSoftware-test-project" },
  { name: "react-todos",                url: "https://github.com/ikramkumdin/react-todos" },
  { name: "OBSA",                       url: "https://github.com/ikramkumdin/OBSA" },
];

export const experience = [
  { role: "Infrastructure Manager / DevOps Engineer", org: "10 Academy",                       period: "04/2024 – Present",  desc: "Architected & automated AWS infrastructure for pan-African training programs with Terraform + Kubernetes; cut manual provisioning time by 60%." },
  { role: "Infrastructure Manager & Front-End Developer", org: "Grailabs",                      period: "07/2024 – 12/2024",  desc: "Managed Azure infra for a medical AI platform and built the React interface used by physicians." },
  { role: "Front-End Developer & Project Manager", org: "DAFTech Social ICT Solutions",         period: "12/2022 – 04/2023",  desc: "Led React.js web app development and coordinated stakeholders and technical teams." },
  { role: "Academic & Research Assistant", org: "Adama Science and Technology University",      period: "09/2021 – 12/2022",  desc: "Mentored students in C++ and Python; supported research in software efficiency and data science." },
];

export const education = [
  { degree: "M.Sc. Computer Science Engineering (Cloud Computing)", org: "Adama Science and Technology University", period: "2021 – 2023" },
  { degree: "B.Sc. Computer Science & Engineering",                 org: "Adama Science and Technology University", period: "2016 – 2021" },
];

export const certifications = [
  "AWS Certified Solutions Architect – Associate",
  "AWS Certified Cloud Practitioner",
  "Cloud Developer Nanodegree – Udacity / ALX",
  "CCNA – Cisco Certified Network Associate",
];

// Name + email used across the terminal and GUI.
export const identity = {
  name: "Ekram Kumdin",
  email: "bintkumdin@gmail.com",
};

// Socials — numbered; `socials go <n>` opens the nth one.
export const socials = [
  { name: "Website",    url: "https://portfolio-six-iota-meypqlbclb.vercel.app/gui", handle: "portfolio ↗" },
  { name: "GitHub",     url: "https://github.com/ikramkumdin",            handle: "github.com/ikramkumdin" },
  { name: "LinkedIn",   url: "https://www.linkedin.com/in/ekram-kumdin/", handle: "linkedin.com/in/ekram-kumdin" },
  { name: "Instagram",  url: "https://instagram.com/ekramkumdin",         handle: "@ekramkumdin" },
  { name: "HackerRank", url: "https://hackerrank.com/bintkumdin",         handle: "@bintkumdin" },
  { name: "Email",      url: "mailto:bintkumdin@gmail.com",               handle: "bintkumdin@gmail.com" },
];

export { asciiPortrait } from "./ascii-portrait";

// Compute "X years, Y months, Z days" between birthDate and now.
export function computeUptime(birthDate: string, now: Date = new Date()): string {
  const b = new Date(birthDate + "T00:00:00");
  if (isNaN(b.getTime())) return "—";

  let years = now.getFullYear() - b.getFullYear();
  let months = now.getMonth() - b.getMonth();
  let days = now.getDate() - b.getDate();

  if (days < 0) {
    months -= 1;
    // days in the previous month
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const p = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;
  return `${p(years, "year")}, ${p(months, "month")}, ${p(days, "day")}`;
}

// DevOps-themed ASCII art fallback (used only if the photo is unavailable).
export const asciiArt = String.raw`
        ____  _____ _   __ ____   ___  _____
       / __ \/ ___/| | / // __ \ / _ \/ ___/
      / /_/ / /__  | |/ // /_/ //  __(__  )
     /_____/\___/  |___/ \____/ \___/____/
        .
        |    ____________
     ___|__ /            \      _____
    /       \____________/     ( o o )   .:: containerized ::.
   |   .-.   .-.   .-.   .-.  |  \_-_/    orchestrating clouds
   |  ( ~ ) ( ~ ) ( ~ ) ( ~ ) |   | |     one commit at a time
    \  '-'   '-'   '-'   '-'  /   /_\
     '~~~~~~~~~~~~~~~~~~~~~~~'
   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
`;
