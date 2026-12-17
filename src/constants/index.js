import coinranking from "../assets/company/coinranking.svg";
import bjak from "../assets/company/bjak.png";
import seagate from "../assets/company/seagate.webp";
import anthonyLondon from "../assets/company/anthonyLondon.webp";
import cardranking from "../assets/cardranking.webp";
import fuyoh from "../assets/fuyoh.webp";
import check4d from "../assets/check4d.webp";
import angelcircle from "../assets/angelcircle.webp";
import idential from "../assets/idential.webp";

export const navLinks = [
  { id: "work", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "about", title: "About" },
  { id: "contact", title: "Contact" },
];

const services = [
  {
    title: "Frontend",
    desc: "Product UIs that stay fast as they grow — SSR/static sites, design-system components, charts over live market data.",
    stack: ["TypeScript", "React", "Next.js", "Astro", "Tailwind"],
  },
  {
    title: "Backend",
    desc: "APIs and services behind them — real-time price pipelines, account/billing, third-party integrations, caching that keeps p99 flat.",
    stack: ["Node.js", "Go", "Fastify", "Express", "MariaDB", "Redis", "Docker", "AWS"],
  },
];

const experiences = [
  {
    id: "coinranking",
    title: "Software Engineer",
    company_name: "Coinranking",
    location: "Netherlands",
    icon: coinranking,
    date: "Jul 2024 - Nov 2026",
    duration: "2 yrs 5 mos",
    focus: "Crypto market data & developer platforms",
    points: [
      "Built across the full stack on Coinranking Hub: production crypto market data, real-time prices, microservices, and account and billing systems.",
      "Built a Go service using Claude’s Batch API with web search to generate coin descriptions, about pages, and tags.",
      "Worked on [Worldvectorlogo](https://worldvectorlogo.com): Stripe business accounts, a credit-billed public API, trigram search, perceptual-hash duplicate detection, and Claude-translated brand pages.",
      "Generated llms.txt and Markdown API documentation. Used Claude Code and Codex in daily engineering work.",
    ],
    stack: ["TypeScript", "Node.js", "Go", "React", "Astro", "Fastify", "Express", "PHP / Laravel", "MariaDB", "PostgreSQL", "Redis", "Docker", "AWS"],
  },
  {
    id: "bjak",
    title: "Full Stack Developer",
    company_name: "Bjak",
    location: "Malaysia",
    icon: bjak,
    date: "Aug 2021 - Jul 2024",
    duration: "3 yrs",
    focus: "Insurance, motor loans & product launches",
    points: [
      "Shipped motor insurance and loan products, owning end-to-end features across the frontend, backend algorithms, third-party API integrations, and peer code review.",
      "Bootstrapped Motor Loan from zero: architecture, data model, integrations, and launch.",
      "Led [Cantan](https://cantan.jp/ja), a car insurance comparison site for Japan, from project kickoff through to its first MVP launch.",
    ],
    stack: ["Next.js", "React", "Node.js", "NestJS", "Express", "MongoDB"],
  },
  {
    id: "seagate",
    title: "Full Stack Developer Intern",
    company_name: "Seagate",
    icon: seagate,
    date: "Feb 2020 - Jul 2020",
    duration: "6 mos",
    focus: "Internal applications & access provisioning",
    points: [
      "Built and maintained internal web applications using Java, JSP, Servlets, and SQL.",
      "Worked with product managers and engineers on the access-provisioning module for internal tooling. Delivered responsive interfaces supporting legacy IE and modern browsers.",
    ],
    stack: ["Java", "JSP", "Servlets", "SQL"],
  },
];

const projects = [
  {
    name: "Cardranking",
    category: "Mobile apps · In development",
    summary: "A home for trading card collections. Shared infrastructure, a Gundam app, and a scanner that recognises cards by number or artwork.",
    description:
      "Card catalogue and scanner apps for the Naruto and Gundam trading card games, in development. Built the shared Go backend (Echo, GORM, PostgreSQL) that serves every game, the Gundam app in Expo, and the card scanner: ML Kit reads the card number on the phone, and a MobileCLIP-S2 image-embedding service matches cards by their art when it can't.",
    tags: [
      { name: "go", color: "blue-text-gradient" },
      { name: "react-native", color: "green-text-gradient" },
      { name: "postgresql", color: "pink-text-gradient" },
    ],
    image: cardranking,
    source_code_link: "https://cardranking.app/",
  },
  {
    name: "Fuyoh",
    category: "Insurance · Web platform",
    summary: "Making insurance easier to compare. Five insurer integrations, a multilingual storefront, and the services that connect them.",
    description:
      "Malaysian motor and travel insurance aggregator. Worked on a Go/Gin backend integrating five insurers for quotes, policies and payments, a Playwright scraper that recovers quotes when insurer portals return referred cases, a Next.js storefront in EN/MS/ZH, and a Go service that renders policy PDFs.",
    tags: [
      { name: "go", color: "blue-text-gradient" },
      { name: "nextjs", color: "green-text-gradient" },
      { name: "playwright", color: "pink-text-gradient" },
    ],
    image: fuyoh,
    source_code_link: "https://www.fuyoh.my/ms/",
  },
  {
    name: "Check4DResult",
    category: "Live data · Web app",
    summary: "Malaysian 4D results in one place, with automatic updates during live draws.",
    description:
      "Live 4D results for Magnum, Sports Toto, Da Ma Cai and more. Auto-refresh during draw windows.",
    tags: [],
    image: check4d,
    source_code_link: "https://www.check4dresult.com/",
  },
  {
    name: "Angel Circle",
    category: "Events & membership · Web platform",
    summary: "Event registration and member management for a Malaysian angel-investor community, from sign-up and payment to QR check-in at the door.",
    description:
      "Bilingual (Chinese and English) event pages with member pricing, QR tickets, and a members-only video area. Admins get a landing page editor, a member CRM, and a phone-camera check-in scanner. Built with Next.js, React and TypeScript on Supabase (PostgreSQL and image storage), with Stripe Checkout for payments, Resend for email, Twilio for WhatsApp, and hosting on Vercel.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "supabase", color: "green-text-gradient" },
      { name: "stripe", color: "pink-text-gradient" },
    ],
    image: angelcircle,
    source_code_link: "https://myangelcircle.com/",
  },
  {
    name: "Idential.xyz",
    description:
      "Infrastructure for issuing micro-credentials and making them searchable in a curated, verifiable way. Built the platform end-to-end on Next.js and MongoDB. Past project — deprecated.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: idential,
  },
  {
    name: "Anthony's London",
    description:
      "Admin platform for a London menswear brand — order management, inventory and customer ops. Built on Next.js and PostgreSQL. Past project — deprecated.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "postgresql", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: anthonyLondon,
  },
];

export { services, experiences, projects };
