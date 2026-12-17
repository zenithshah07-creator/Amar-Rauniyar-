/**
 * ---------------------------------------------------------------------------
 *  ALL TEXT AND PERSONAL DETAILS LIVE IN THIS FILE.
 *  Anything written in [SQUARE BRACKETS] is a placeholder — replace it before
 *  publishing. Nothing on the site is invented: unknown facts stay visible
 *  as placeholders so it is always clear what still needs an answer.
 * ---------------------------------------------------------------------------
 */

export type Segment = { text: string; green?: boolean };

/** True when a value is still a "[PLACEHOLDER]" that the owner must fill in. */
export const isPlaceholder = (value: string): boolean =>
  /^\[.+\]$/.test(value.trim());

export const site = {
  name: "Amar Rauniyar",
  domain: "amarrauniyar.com",
  url: "https://amarrauniyar.com",
  location: "Revere, Massachusetts",
  roleLine: "IT SUPPORT · TRAINING · BUSINESS DEVELOPMENT",
  intro:
    "Educator turned IT and business professional, now based in Boston and helping teams run smoothly with dependable technology and clear communication.",
  availability:
    "Open to IT support and business roles in Boston and Greater Boston.",

  // --- Contact details ---------------------------------------------------
  email: "amarrauniyarusa@gmail.com",
  phone: "[PHONE]",
  linkedin: "https://www.linkedin.com/in/amarrauniyar/",

  // --- Files -------------------------------------------------------------
  /** Transparent portrait PNG stored in public/ (served from the site root). */
  photo: "/profil.jpeg",
  photoAlt: "Portrait of Amar Rauniyar",
  /** Drop the résumé PDF at public/resume.pdf. */
  resumePath: "/resume.pdf",
  resumeLabel: "Résumé (PDF)",
} as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Experience" },
  { href: "/education", label: "Education" },
] as const;

export type Service = {
  id: string;
  name: string;
  description: string;
  /** "How I can help" — points are derived only from the description above. */
  help: string[];
  /** Card background: sage | mist | sand */
  tone: "sage" | "mist" | "sand";
};

export const services: Service[] = [
  {
    id: "it-support",
    name: "IT Support",
    description:
      "Troubleshooting hardware and software, setting up users and devices, and keeping systems running.",
    help: [
      "Troubleshooting hardware and software problems",
      "Setting up users, laptops and devices",
      "Keeping systems running day to day",
    ],
    tone: "mist",
  },
  {
    id: "training",
    name: "Training & Leadership",
    description:
      "Seven years teaching computers and leading a department: I make technology easy for people to learn.",
    help: [
      "Teaching computers in plain language",
      "Leading a department of teachers",
      "Helping colleagues learn new tools",
    ],
    tone: "sage",
  },
  {
    id: "business-development",
    name: "Business Development",
    description:
      "Building client relationships and growing business opportunities, from my role with a group of companies in Doha.",
    help: [
      "Building client relationships",
      "Growing business opportunities",
      "Working with a group of companies in Doha",
    ],
    tone: "sand",
  },
];

export const serviceOptions = [
  { value: "it-support", label: "IT Support" },
  { value: "training", label: "Training & Leadership" },
  { value: "business-development", label: "Business Development" },
  { value: "job", label: "Job opportunity" },
  { value: "other", label: "Something else" },
] as const;

/** Maps a dropdown value to the label used in emails. */
export const serviceLabel = (value: string): string =>
  serviceOptions.find((option) => option.value === value)?.label ?? value;

export const about = {
  statement: [
    { text: "I spent seven years as a " },
    { text: "Computer Teacher and Head of Department", green: true },
    { text: " in Kathmandu, then moved into " },
    { text: "business development", green: true },
    { text: " in Doha, Qatar." },
  ] as Segment[],
  second:
    "Today I live in Revere, Massachusetts, and I'm looking for IT support and business roles across Greater Boston, where I can bring patient problem-solving, team leadership and a habit of explaining technology in plain language.",
  journey: [
    {
      step: "01",
      place: "Kathmandu",
      country: "Nepal",
      role: "Computer Teacher & Head of Department",
      note: "Seven years teaching computers and leading a department.",
    },
    {
      step: "02",
      place: "Doha",
      country: "Qatar",
      role: "Business Development Manager",
      note: "Client relationships and business growth with a group of companies.",
    },
    {
      step: "03",
      place: "Massachusetts",
      country: "United States",
      role: "IT Support & Business Roles",
      note: "Now in Revere, looking for IT support and business roles across Greater Boston.",
    },
  ],
  /** Short, honest highlights used on the Home page. */
  highlights: [
    "Seven years teaching computers and leading a department.",
    "Business development experience with a group of companies in Doha, Qatar.",
    "Now based in Revere, Massachusetts, working across Greater Boston.",
  ],
};

export type ExperienceRole = {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
};

export const experience: ExperienceRole[] = [
  {
    role: "Business Development Manager",
    company: "Lahanco Trading and Services W.L.L.",
    location: "Doha, Qatar",
    period: "[YEARS]",
    points: [
      "[OWNER TO CONFIRM: clients you worked with and how you built those relationships]",
      "[OWNER TO CONFIRM: partnerships you set up and the opportunities they created]",
      "[OWNER TO CONFIRM: results you are comfortable putting in writing]",
    ],
  },
  {
    role: "Computer Teacher & Head of Department",
    company: "[SCHOOL NAME]",
    location: "Kathmandu, Nepal",
    period: "[YEARS] · 7 years",
    points: [
      "[OWNER TO CONFIRM: what you taught and who you taught]",
      "[OWNER TO CONFIRM: how you ran and led the department]",
      "[OWNER TO CONFIRM: any results worth mentioning, in plain numbers]",
    ],
  },
];

export type Degree = {
  degree: string;
  institution: string;
  year: string;
};

export const education: Degree[] = [
  { degree: "Bachelor of Laws (LLB)", institution: "Tribhuvan University", year: "[YEAR]" },
  { degree: "Master's in Rural Development", institution: "Tribhuvan University", year: "2020" },
  { degree: "Bachelor of Education", institution: "Tribhuvan University", year: "[YEAR]" },
  { degree: "Bachelor of Information Management", institution: "Tribhuvan University", year: "2014" },
];

export const pageMeta = {
  home: {
    title: "IT Support, Training & Business Development",
    description:
      "Amar Rauniyar is an educator turned IT and business professional based in Revere, Massachusetts, working across Greater Boston.",
  },
  about: {
    title: "About",
    description:
      "Seven years as a Computer Teacher and Head of Department in Kathmandu, then business development in Doha. Now in Revere, Massachusetts.",
  },
  services: {
    title: "Services",
    description:
      "IT support, training and leadership, and business development — from Amar Rauniyar, based in Revere, Massachusetts.",
  },
  experience: {
    title: "Experience",
    description:
      "Work history as Business Development Manager in Doha and Computer Teacher & Head of Department in Kathmandu.",
  },
  education: {
    title: "Education",
    description:
      "Four degrees: a Master's in Rural Development, an LLB, a Bachelor of Information Management and a Bachelor of Education.",
  },
  contact: {
    title: "Contact",
    description:
      "Get in touch with Amar Rauniyar about IT support, training, business development or a job opportunity in Greater Boston.",
  },
} as const;
