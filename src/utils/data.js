import {
  Code2,
  Award,
  Rocket,
  Heart,
  Coffee,
  BookOpen,
  Database,
  Server,
  Cloud,
  Mail,
  MapPin,
  Phone,
  Zap,
} from 'lucide-react';

import { FiGithub, FiLinkedin } from 'react-icons/fi';

import PROJECT_IMG_2 from '../assets/images/project-2.png'
import PROJECT_IMG_3 from '../assets/images/project-3.png'
import PROJECT_IMG_10 from '../assets/images/project-10.png'
import PROJECT_IMG_11 from '../assets/images/project-11.png'
import PROJECT_IMG_12 from '../assets/images/project-12.png'

export const SKILLS_CATEGORY = [
  {
    title: 'Frontend',
    icon: Code2,
    description: 'Crafting beautiful, responsive user interfaces',
    skills: [
      { name: 'JavaScript', level: 99, color: 'bg-yellow-400' },
      { name: 'React', level: 95, color: 'bg-blue-500' },
      { name: 'Next.js', level: 95, color: 'bg-slate-500' },
      { name: 'React Native', level: 85, color: 'bg-pink-500' },
      { name: 'Tailwind CSS', level: 92, color: 'bg-cyan-500' },
      { name: 'TypeScript', level: 90, color: 'bg-blue-600' },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    description: 'Building robust server-side solutions',
    skills: [
      { name: 'Node.js', level: 90, color: 'bg-green-500' },
      { name: 'PHP', level: 88, color: 'bg-slate-500' },
      { name: 'Python', level: 85, color: 'bg-amber-300' },
      // { name: 'GraphQL', level: 80, color: 'bg-pink-500' },
      { name: 'REST APIs', level: 82, color: 'bg-orange-500' },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    description: 'Managing and optimizing data storages',
    skills: [
      { name: 'SQL', level: 90, color: 'bg-blue-700' },
      { name: 'MongoDB', level: 80, color: 'bg-green-600' },
      { name: 'PostgreSQL', level: 88, color: 'bg-indigo-600' },
      { name: 'SQLite', level: 82, color: 'bg-yellow-600' },
      { name: 'Redis', level: 80, color: 'bg-red-500' },
    ],
  },
  {
    title: 'DevOps',
    icon: Cloud,
    description: 'Developing and scaling applications',
    skills: [
      { name: 'Docker', level: 90, color: 'bg-blue-600' },
      // { name: 'AWS', level: 88, color: 'bg-orange-600' },
      // { name: 'Vercel', level: 85, color: 'bg-gray-900' },
      { name: 'Git', level: 80, color: 'bg-orange-700' },
      { name: 'CI/CD', level: 82, color: 'bg-purple-600' },
    ],
  },
];

export const TECH_STACK = [
  'Node.js',
  'Next.js',
  'React',
  'React Native',
  'Expo',
  'JavaScript',
  'TailwindCSS',
  'CSS3',
  'Vite',
  'Figma',
  'FastAPI',
  'Python',
  'C++',
  'Arduino',
  'Android',
];

export const STATS = [
  { number: '3+', label: 'Years Experience' },
  { number: '10+', label: 'Projects Built' },
  { number: '20+', label: 'Technologies' },
];



/**
 * @typedef {Object} BaseProject
 * @property {number} id - Unique numeric identifier for the project.
 * @property {string} title - Project title or i18n translation key in the `projects` namespace.
 * @property {string} description - Project description or i18n translation key.
 * @property {string} [subtitle] - Optional subtitle or i18n translation key displayed in project detail hero.
 * @property {string|boolean} [image] - Imported image asset or false to show the placeholder banner.
 * @property {string[]} tags - Technologies and frameworks used.
 * @property {string} [liveUrl] - Optional URL for live preview or production deployment.
 * @property {boolean} [featured] - Whether the project is highlighted as featured.
 * @property {string} category - Category label (e.g. 'Full Stack', 'Frontend', 'Backend', 'Mobile App', etc.).
 * @property {"completed" | "in-development"} status - Development status shown as a tag on the project card.
 * @property {string} [lastCommitDate] - ISO date (`YYYY-MM-DD`) of the project's last commit.
 *   Required date source for private projects; optional fallback for public ones if the GitHub API fetch fails.
 *
 * @typedef {BaseProject & {
 *   type?: "public",
 *   githubUrl: string
 * }} PublicProject
 * Public project configuration.
 * - `type`: Optional, defaults to `"public"`.
 * - `githubUrl`: Public GitHub repository URL (e.g. `https://github.com/username/repo`).
 *   The project detail view fetches the README directly from GitHub raw content and displays a GitHub repository button.
 *
 * @typedef {BaseProject & {
 *   type: "private",
 *   slug?: string,
 *   readme?: string,
 *   githubUrl?: string
 * }} PrivateProject
 * Private project configuration (e.g. client work, proprietary apps, or non-public repos).
 * - `type`: Set to `"private"`.
 * - `slug` (or `readme`): Directory slug under `public/docs/<slug>/` where local markdown documentation is stored.
 *   - English: `public/docs/<slug>/README.md`
 *   - Localized lookup order (e.g. Persian): `README-fa.md` -> `README-FA.md` -> fallback `README.md`
 *   - Assets: Place images directly in `public/docs/<slug>/` and reference them relatively (e.g. `![Preview](./preview.png)`).
 * - `githubUrl`: Not required and not displayed in the UI for private projects.
 * - `lastCommitDate`: Since private repos can't be queried, this config value is the date source used for
 *   sorting (newest → oldest) and for the approximate-time tag on the card.
 *
 * @typedef {PublicProject | PrivateProject} Project
 *
 * @example
 * // Public Project:
 * {
 *   id: 1,
 *   title: "project title 1",
 *   description: "project description 1",
 *   image: PROJECT_IMG_1,
 *   tags: ["Next.js", "React"],
 *   type: "public",
 *   githubUrl: "https://github.com/imanlangaran/repo",
 *   liveUrl: "https://example.com",
 *   featured: true,
 *   category: "Full Stack",
 *   status: "completed"
 * }
 *
 * @example
 * // Private Project:
 * {
 *   id: 9,
 *   title: "Enterprise Dashboard",
 *   description: "Internal client management platform",
 *   image: false,
 *   tags: ["React", "Node.js", "PostgreSQL"],
 *   type: "private",
 *   slug: "enterprise-dashboard", // reads public/docs/enterprise-dashboard/README.md
 *   liveUrl: "https://demo.example.com",
 *   featured: false,
 *   category: "Full Stack",
 *   status: "in-development",
 *   lastCommitDate: "2026-09-12" // required date source for private projects
 * }
 */

/** @type {Project[]} */
export const PROJECTS = [
  {
    id: 1,
    title: "project title 1",
    description: "project description 1",
    image: PROJECT_IMG_3,
    tags: ["Next.js", "Tailwind", "React", "NeonDb", "PostgreSQL"],
    liveUrl: "https://next-js-library.vercel.app/",
    githubUrl: "https://github.com/imanlangaran/Next_Js_Library",
    type: "public",
    featured: true,
    category: "Full Stack",
    status: "completed",
    lastCommitDate: "2026-05-18",
  },
  {
    id: 2,
    title: "project title 2",
    description: "project description 2",
    image: PROJECT_IMG_2,
    tags: ["React-Native", "JavaScript", "API", "Tailwind", "Expo"],
    githubUrl: "https://github.com/imanlangaran/RN_Movie",
    type: "public",
    featured: false,
    category: "Mobile App",
    status: "completed",
    lastCommitDate: "2026-05-17",
  },
  {
    id: 3,
    title: "project title 3",
    description: "project description 3",
    image: false,
    tags: ["Python", "FastAPI", "Swagger", "MySQL"],
    githubUrl: "https://github.com/imanlangaran/SpeachToSummaryText_backend",
    type: "public",
    featured: true,
    category: "Backend",
    status: "in-development",
    lastCommitDate: "2026-07-21",
  },
  {
    id: 4,
    title: "project title 4",
    description: "project description 4",
    image: false,
    tags: ["Python", "Telegram-Bot", "MySQL"],
    githubUrl: "https://github.com/imanlangaran/python-telegram-bot",
    type: "public",
    featured: false,
    category: "Telegram Bot",
    status: "completed",
    lastCommitDate: "2026-05-17",
  }, {
    id: 5,
    title: "project title 5",
    description: "project description 5",
    image: false,
    tags: ["React", "Tailwind", "Vite", "Three.js", "JavaScript"],
    liveUrl: "https://imanlangaran.github.io/3D-portfolio-1/",
    githubUrl: "https://github.com/imanlangaran/3D-portfolio-1",
    type: "public",
    featured: false,
    category: "Frontend",
    status: "completed",
    lastCommitDate: "2026-05-17",
  }, {
    id: 6,
    title: "project title 6",
    description: "project description 6",
    image: false,
    tags: ["React-Native", "Expo", "TypeScript", "Drizzle-ORM"],
    githubUrl: "https://github.com/imanlangaran/RN_DentalLabAcc",
    type: "public",
    featured: true,
    category: "Mobile App",
    status: "in-development",
    lastCommitDate: "2026-05-18",
  }, {
    id: 7,
    title: "project title 7",
    description: "project description 7",
    image: false,
    tags: ["Arduino", "Embedded Systems", "MAX30102", "IoT"],
    githubUrl: "https://github.com/imanlangarann/Pulse-oximeter",
    type: "public",
    featured: false,
    category: "Embedded Systems",
    status: "completed",
    lastCommitDate: "2026-05-23",
  }, {
    id: 8,
    title: "project title 8",
    description: "project description 8",
    image: false,
    tags: ["React-Native", "Expo", "TypeScript"],
    githubUrl: "https://github.com/imanlangaran/RN_BudgetBuddy",
    type: "public",
    featured: false,
    category: "Mobile App",
    status: "completed",
    lastCommitDate: "2026-05-18",
  },
  {
    id: 9,
    title: "project title 9",
    description: "project description 9",
    image: false,
    tags: ["Python", "LLM", "FastAPI", "CCXT", "Pandas", "Docker"],
    type: "private",
    slug: "trade-agent",
    featured: true,
    category: "AI Agent",
    status: "in-development",
    lastCommitDate: "2026-10-21",
  },
  {
    id: 10,
    title: "project title 10",
    description: "project description 10",
    image: PROJECT_IMG_10,
    tags: ["Go", "FFmpeg", "SQLite", "Docker", "REST API"],
    githubUrl: "https://github.com/imanlangaran/AdobeConnect-file-recorder",
    type: "public",
    featured: true,
    category: "CLI & Media Tool",
    status: "completed",
    lastCommitDate: "2026-10-25",
  },
  {
    id: 11,
    title: "project title 11",
    description: "project description 11",
    image: PROJECT_IMG_11,
    tags: ["Python", "PyQt5", "sherpa-onnx", "Parakeet", "Linux"],
    githubUrl: "https://github.com/imanlangaran/local-speach-to-text",
    type: "public",
    featured: true,
    category: "Desktop App",
    status: "completed",
    lastCommitDate: "2026-12-20",
  },
  {
    id: 12,
    title: "project title 12",
    description: "project description 12",
    image: PROJECT_IMG_12,
    tags: ["React", "Three.js", "GSAP", "Vite", "JavaScript"],
    liveUrl: "https://imanlangaran.github.io/plumping-spa-3d/",
    githubUrl: "https://github.com/imanlangaran/plumping-spa-3d",
    type: "public",
    featured: true,
    category: "Frontend",
    status: "completed",
    lastCommitDate: "2026-12-25",
  }
]

export const WORK_EXPERIENCE = [
  {
    id: "part-corp",
    periodKey: "EXP_1_PERIOD",
    titleKey: "EXP_1_TITLE",
    companyKey: "EXP_1_COMPANY",
    typeKey: "EXP_TYPE_FULLTIME",
    summaryKey: "EXP_1_SUMMARY",
    highlights: ["EXP_1_TAG_1", "EXP_1_TAG_2", "EXP_1_TAG_3"],
    current: true,
    icon: Zap,
    color: "bg-blue-500",
  },
  {
    id: "dpm",
    periodKey: "EXP_2_PERIOD",
    titleKey: "EXP_2_TITLE",
    companyKey: "EXP_2_COMPANY",
    typeKey: "EXP_TYPE_FULLTIME",
    summaryKey: "EXP_2_SUMMARY",
    highlights: ["EXP_2_TAG_1", "EXP_2_TAG_2", "EXP_2_TAG_3"],
    current: false,
    icon: Award,
    color: "bg-cyan-500",
  },
  {
    id: "imam-reza",
    periodKey: "EXP_3_PERIOD",
    titleKey: "EXP_3_TITLE",
    companyKey: "EXP_3_COMPANY",
    typeKey: "EXP_TYPE_INTERNSHIP",
    summaryKey: "EXP_3_SUMMARY",
    highlights: ["EXP_3_TAG_1", "EXP_3_TAG_2"],
    current: false,
    icon: Rocket,
    color: "bg-purple-500",
  },
];

export const PASSIONS = [
  {
    icon: Heart,
    title: 'User Experience',
    description: "Crafting intuitive interfaces that users love",
  },
  {
    icon: Coffee,
    title: 'Problem Solving',
    description: "Turning complex challenges into elegant solutions",
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description: "Always exploring new technologies and best practices",
  },
]

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    icon: FiGithub,
    url: 'https://github.com/imanlangaran',
    color: 'hover:text-gray-400',
    bgColor: 'hover:bg-gray-800',
  },
  {
    name: 'LinkedIn',
    icon: FiLinkedin,
    url: 'https://www.linkedin.com/in/imanlangaran',
    color: 'hover:text-blue-400',
    bgColor: 'hover:bg-blue-500/10',
  },
  // {
  //   name: 'Twitter',
  //   icon: FiTwitter,
  //   url: '#',
  //   color: 'hover:text-sky-400',
  //   bgColor: 'hover:bg-sky-500/10',
  // },
  {
    name: 'Email',
    icon: Mail,
    url: 'mailto:imanlangaran@gmail.com',
    color: 'hover:text-green-400',
    bgColor: 'hover:bg-green-500/10',
  },
]

export const CONTACT_INFO = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Mashhad, Iran'
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'imanlangaran@gmail.com'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: 'my phone'
  },
]
