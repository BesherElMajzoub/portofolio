import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Github,
  Layers3,
  Linkedin,
  Facebook,
  Mail,
  MessageCircle,
  Plug,
  Server,
  TerminalSquare,
  Workflow,
  Phone,
  MapPin,
  Globe,
  FileText,
  Cog,
  Wrench,
  Search,
  Gauge,
  TrendingUp,
  Cpu,
  Layers,
  Key,
  Share2,
  ArrowDownToLine,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import profileImage from "@/assets/ChatGPT Image.png";
import bareeqScreenshot from "@/assets/screenshot-bareeq.jpeg";
import otantikScreenshot from "@/assets/screenshot-1779738591759.png";
import athathScreenshot from "@/assets/screenshot-athath-jeddah.jpeg";
import cvPdf from "@/assets/Bishr_Majzoub_Cv.pdf";

const mainSkills = [
  "Laravel",
  "PHP",
  "REST APIs",
  "MySQL",
  "Redis",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Git",
  "Linux",
  "Docker",
  "Firebase",
  "Google Ads API",
  "Meta API",
  "Telegram API",
];

const timeline = [
  {
    year: "2018 - 2020",
    icon: Code2,
    title: "Backend Developer",
    desc: "Built and optimized backend systems & APIs.",
  },
  {
    year: "2020 - 2022",
    icon: FileText,
    title: "Full Stack Developer",
    desc: "Developed SaaS products and web applications.",
  },
  {
    year: "2022 - 2023",
    icon: Globe,
    title: "SEO & Growth Engineer",
    desc: "Focused on technical SEO, ads, and growth strategies.",
  },
  {
    year: "2023 - Present",
    icon: Cog,
    title: "Product Builder",
    desc: "Building scalable products, integrations, and automation.",
  },
];

const toolbox = [
  {
    icon: Code2,
    title: "Backend",
    skills: "Laravel, PHP, REST API, MySQL, Redis, Queues, Scheduler, Swagger, etc.",
  },
  {
    icon: Globe,
    title: "Frontend",
    skills: "React, JavaScript, Tailwind CSS, HTML, CSS.",
  },
  {
    icon: Server,
    title: "DevOps",
    skills: "Linux, Nginx, Apache, SSH, VPS, cPanel, Deployment.",
  },
  {
    icon: Plug,
    title: "Integrations",
    skills: "Meta API, Google Ads API, Telegram API, Firebase, Google OAuth.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    skills: "Technical SEO, Google Ads, Performance Optimization, Conversion Thinking.",
  },
];

const servicesList = [
  {
    icon: Server,
    title: "Backend Development",
    desc: "Scalable, secure and high-performance backend systems.",
  },
  {
    icon: Key,
    title: "API Development",
    desc: "RESTful APIs design, integration and documentation.",
  },
  {
    icon: Layers,
    title: "SaaS Architecture",
    desc: "Building SaaS platforms with clean architecture and scalability.",
  },
  {
    icon: Share2,
    title: "Third-party Integrations",
    desc: "Integrate any third-party service or API smoothly and securely.",
  },
  {
    icon: Search,
    title: "Technical SEO",
    desc: "Improve site structure, speed, indexing and search visibility.",
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    desc: "Make your application faster, lighter and more efficient.",
  },
];

interface ProjectLink {
  label: string;
  url: string;
}

interface ProjectItem {
  title: string;
  category: string;
  mockupType: string;
  desc: string;
  stack: string[];
  link?: string;
  links?: ProjectLink[];
  image?: string;
}

const projects: ProjectItem[] = [
  {
    title: "Bareeq Platform",
    category: "AdTech SaaS Platform",
    mockupType: "bareeq",
    desc: "A SaaS advertising platform built to simplify campaign management for businesses. Clients can create campaigns, manage balances, and track performance through a clean dashboard. Includes Meta Ads integrations, reporting systems, wallet logic, and admin management tools.",
    stack: [
      "Laravel",
      "React",
      "REST APIs",
      "Meta Marketing API",
      "MySQL",
      "Authentication",
      "Admin Dashboard",
    ],
    link: "https://bareeqplatform.site",
    image: bareeqScreenshot,
  },
  {
    title: "Factory Task Management System",
    category: "Enterprise Management System",
    mockupType: "tasks",
    desc: "A Laravel backend system for managing factory employees, task assignments, hourly reporting, push notifications, live location tracking, and workflow automation.",
    stack: [
      "Laravel",
      "Sanctum",
      "MySQL",
      "Firebase FCM",
      "Scheduler",
      "Notifications",
      "Location Tracking",
    ],
  },
  {
    title: "Otantik Queen",
    category: "Ecommerce Platform",
    mockupType: "ecommerce",
    desc: "Full ecommerce backend system with authentication, order workflows, email automation, password reset flows, API integrations, and frontend/backend communication.",
    stack: ["Laravel", "React", "REST APIs", "Authentication", "Mail Systems", "Orders"],
    link: "https://otantikqueen.com",
    links: [
      { label: "Website", url: "https://otantikqueen.com" },
      { label: "API", url: "https://apis.otantikqueen.com" },
    ],
    image: otantikScreenshot,
  },
  {
    title: "Industmap Marketplace",
    category: "B2B Marketplace Platform",
    mockupType: "marketplace",
    desc: "A scalable marketplace architecture inspired by Alibaba-style systems, built with advanced product management, variants, structured catalog architecture, media handling, order workflows, and scalable backend design.",
    stack: [
      "Laravel",
      "MySQL",
      "Spatie Media Library",
      "REST APIs",
      "Variants Architecture",
      "Product Management",
      "Order Systems",
    ],
  },
  {
    title: "Google Ads / Meta Integration Systems",
    category: "API Integration Engineering",
    mockupType: "integrations",
    desc: "Built integrations for advertising APIs including campaign reporting, token management, authentication flows, insights retrieval, admin dashboards, and automated reporting systems.",
    stack: [
      "Google Ads API",
      "Meta Marketing API",
      "Laravel",
      "OAuth",
      "REST APIs",
      "Reporting Systems",
    ],
  },
  {
    title: "Authentication & Identity Systems",
    category: "Security / Identity Engineering",
    mockupType: "auth",
    desc: "Built production-ready authentication systems including login flows, email verification, OTP verification, password reset systems, access control, Google social login, and secure API authentication.",
    stack: [
      "Laravel Sanctum",
      "JWT",
      "Google OAuth",
      "OTP",
      "Email Verification",
      "Password Reset",
      "Authorization Policies",
    ],
  },
  {
    title: "Athath Jeddah",
    category: "SEO Lead Generation Platform",
    mockupType: "seo",
    desc: "A conversion-focused SEO platform designed for local lead generation, technical SEO optimization, performance improvements, and keyword-driven acquisition.",
    stack: ["Laravel", "SEO", "Technical SEO", "Performance Optimization", "Lead Generation"],
    link: "https://athath-jeddah.com",
    image: athathScreenshot,
  },
];

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-12 flex flex-col justify-between border-t border-ink/10 pt-8 md:flex-row md:items-end">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <h2 className="font-sans text-xl font-extrabold uppercase tracking-wide text-ink">
          {eyebrow}
        </h2>
      </div>
      <p className="mt-2 text-xs font-black uppercase tracking-[0.2em] text-ink/40 md:mt-0">
        {title}
      </p>
    </div>
  );
}

function FloatingBadge({
  className,
  icon: Icon,
  label,
  delay = 0,
}: {
  className: string;
  icon: LucideIcon;
  label: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute z-20 flex items-center gap-2 rounded-full border border-ink/10 bg-white/95 px-3 py-2 text-[10px] font-black uppercase tracking-wider shadow-sm backdrop-blur ${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      <Icon className="h-3.5 w-3.5 text-accent" />
      <span>{label}</span>
    </motion.div>
  );
}

function ProjectMockup({ type }: { type: string }) {
  if (type === "bareeq") {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-t-xl bg-[#f8fafc] border-b border-ink/5 p-3 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-ink/5 pb-1">
          <div className="flex items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-red-400" />
            <span className="h-1 w-1 rounded-full bg-yellow-400" />
            <span className="h-1 w-1 rounded-full bg-green-400" />
          </div>
          <div className="h-1.5 w-12 rounded bg-ink/10" />
        </div>
        <div className="grid grid-cols-[1fr_2fr] gap-2 grow pt-2">
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-accent/20" />
            <div className="h-1.5 w-4/5 rounded bg-ink/5" />
            <div className="h-1.5 w-3/4 rounded bg-ink/5" />
          </div>
          <div className="space-y-1">
            <div className="grid grid-cols-2 gap-1">
              <div className="rounded border border-ink/5 bg-white p-0.5 flex flex-col justify-between">
                <span className="text-[5px] text-ink/40 font-bold">WALLETS</span>
                <span className="text-[7px] font-black text-ink">$24.5K</span>
              </div>
              <div className="rounded border border-ink/5 bg-white p-0.5 flex flex-col justify-between">
                <span className="text-[5px] text-ink/40 font-bold">CAMPAIGNS</span>
                <span className="text-[7px] font-black text-accent">12 Active</span>
              </div>
            </div>
            <div className="h-6 rounded border border-ink/5 bg-white p-0.5 flex items-end gap-0.5">
              <div className="h-2 grow rounded-t bg-ink/10" />
              <div className="h-4 grow rounded-t bg-accent" />
              <div className="h-3 grow rounded-t bg-ink/15" />
              <div className="h-2.5 grow rounded-t bg-ink/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (type === "tasks") {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-t-xl bg-[#fafafa] border-b border-ink/5 p-3 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-ink/5 pb-1">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded bg-ink/15" />
            <div className="h-1.5 w-10 rounded bg-ink/10" />
          </div>
          <div className="flex gap-0.5">
            <span className="h-2 w-2 rounded-full bg-ink/10" />
            <span className="h-2 w-2 rounded-full bg-accent/20" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1 grow pt-2">
          <div className="rounded bg-ink/5 p-0.5 space-y-0.5">
            <div className="h-1 w-4 rounded bg-ink/20" />
            <div className="rounded bg-white p-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-0.5">
              <div className="h-0.5 w-full rounded bg-ink/10" />
              <div className="h-0.5 w-2/3 rounded bg-ink/5" />
            </div>
          </div>
          <div className="rounded bg-accent/5 p-0.5 space-y-0.5">
            <div className="h-1 w-5 rounded bg-accent/30" />
            <div className="rounded bg-white p-0.5 border border-accent/10 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-0.5">
              <div className="h-0.5 w-full rounded bg-accent" />
              <div className="h-0.5 w-1/2 rounded bg-ink/10" />
            </div>
          </div>
          <div className="rounded bg-ink/5 p-0.5 space-y-0.5">
            <div className="h-1 w-4 rounded bg-ink/20" />
            <div className="rounded bg-white p-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-0.5">
              <div className="h-0.5 w-full rounded bg-green-400" />
              <div className="h-0.5 w-3/4 rounded bg-ink/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (type === "ecommerce") {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-t-xl bg-white border-b border-ink/5 p-3 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-ink/5 pb-1">
          <div className="h-1.5 w-14 rounded bg-ink/10" />
          <div className="h-2 w-6 rounded bg-green-500/20" />
        </div>
        <div className="grid grid-cols-[1.5fr_1fr] gap-2 grow pt-2">
          <div className="grid grid-cols-2 gap-1">
            <div className="rounded border border-ink/5 bg-paper p-0.5 flex flex-col justify-between">
              <div className="aspect-square w-full rounded bg-ink/5" />
              <div className="h-0.5 w-3/4 rounded bg-ink/20 mt-0.5" />
              <div className="h-0.5 w-1/2 rounded bg-accent mt-0.5" />
            </div>
            <div className="rounded border border-ink/5 bg-paper p-0.5 flex flex-col justify-between">
              <div className="aspect-square w-full rounded bg-ink/5" />
              <div className="h-0.5 w-3/4 rounded bg-ink/20 mt-0.5" />
              <div className="h-0.5 w-1/2 rounded bg-accent mt-0.5" />
            </div>
          </div>
          <div className="space-y-0.5 flex flex-col justify-center">
            <div className="h-2.5 rounded bg-green-500/10 flex items-center justify-between px-0.5">
              <span className="text-[4px] text-green-700 font-bold">+$120</span>
              <span className="h-0.5 w-2 rounded bg-green-500" />
            </div>
            <div className="h-2.5 rounded bg-green-500/10 flex items-center justify-between px-0.5">
              <span className="text-[4px] text-green-700 font-bold">+$85</span>
              <span className="h-0.5 w-2 rounded bg-green-500" />
            </div>
            <div className="h-2.5 rounded bg-ink/5 flex items-center justify-between px-0.5">
              <span className="text-[4px] text-ink/50 font-bold">+$240</span>
              <span className="h-0.5 w-2 rounded bg-ink/20" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (type === "marketplace") {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-t-xl bg-[#0b0f17] border-b border-white/5 p-3 flex flex-col justify-between text-white/90 select-none">
        <div className="flex items-center justify-between border-b border-white/5 pb-1">
          <div className="flex items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-sky-500" />
            <div className="h-1.5 w-12 rounded bg-white/10" />
          </div>
          <span className="h-2 w-2 rounded bg-white/5" />
        </div>
        <div className="grid grid-cols-2 gap-1.5 grow pt-2 text-[5px]">
          <div className="rounded bg-white/5 p-0.5 space-y-0.5">
            <div className="flex justify-between border-b border-white/5 pb-0.5 font-bold">
              <span>Variant</span>
              <span>Price</span>
            </div>
            <div className="flex justify-between text-white/60">
              <span>Std</span>
              <span className="text-sky-400">$19</span>
            </div>
            <div className="flex justify-between text-white/60">
              <span>Prem</span>
              <span className="text-sky-400">$39</span>
            </div>
          </div>
          <div className="rounded bg-white/5 p-0.5 space-y-0.5">
            <span className="font-bold text-amber-400">★★★★★ 4.9</span>
            <div className="h-0.5 w-full rounded bg-white/10" />
            <div className="h-0.5 w-3/4 rounded bg-white/10" />
          </div>
        </div>
      </div>
    );
  }
  if (type === "seo") {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-t-xl bg-[#fafafa] border-b border-ink/5 p-3 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-ink/5 pb-1">
          <div className="h-1.5 w-14 rounded bg-ink/10" />
          <div className="flex gap-0.5">
            <span className="h-1.5 w-4 rounded bg-[#4caf50]/20" />
            <span className="h-1.5 w-4 rounded bg-accent/20" />
          </div>
        </div>
        <div className="grow pt-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[6px] font-bold">
            <span className="text-[#4caf50]">TRAFFIC +340%</span>
            <span className="text-ink/40">100k / mo</span>
          </div>
          <div className="relative h-8 w-full mt-0.5">
            <svg viewBox="0 0 100 30" className="absolute inset-0 h-full w-full overflow-visible">
              <path
                d="M0,25 Q15,22 30,12 T60,8 T90,2"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M0,25 Q15,22 30,12 T60,8 T90,2 L100,30 L0,30 Z"
                fill="url(#gradient)"
                opacity="0.1"
              />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    );
  }
  if (type === "integrations") {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-t-xl bg-[#0d0e15] border-b border-white/5 p-3 flex flex-col justify-between text-white/95 select-none">
        <div className="flex items-center justify-between border-b border-white/5 pb-1">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[6px] font-black uppercase tracking-wider text-white/50">
              API SYNC LIVE
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="rounded bg-accent/20 px-1 py-0.5 text-[5px] font-bold text-accent">
              META
            </span>
            <span className="rounded bg-sky-500/20 px-1 py-0.5 text-[5px] font-bold text-sky-400">
              GOOGLE
            </span>
          </div>
        </div>
        <div className="grid grid-cols-[1.25fr_0.95fr] gap-2 grow pt-2 font-mono text-[5px]">
          <div className="space-y-1 bg-white/5 rounded p-1 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/5 pb-0.5 text-white/40">
              <span>ENDPOINT</span>
              <span>STATUS</span>
            </div>
            <div className="flex items-center justify-between text-emerald-400">
              <span>/campaigns/report</span>
              <span className="font-bold">200 OK</span>
            </div>
            <div className="flex items-center justify-between text-emerald-400">
              <span>/ads/insights</span>
              <span className="font-bold">200 OK</span>
            </div>
            <div className="flex items-center justify-between text-white/60">
              <span>/oauth/token/refresh</span>
              <span className="text-accent font-bold">POST</span>
            </div>
          </div>
          <div className="flex flex-col justify-between bg-white/5 rounded p-1">
            <span className="text-white/40 text-[4px] uppercase tracking-wider">Sync Success</span>
            <div className="text-[9px] font-black text-accent mt-0.5">99.98%</div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mt-1 relative">
              <div className="absolute top-0 left-0 h-full w-[99.98%] bg-accent" />
            </div>
            <span className="text-white/30 text-[4px] mt-1">Latency: 124ms</span>
          </div>
        </div>
      </div>
    );
  }
  if (type === "auth") {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-t-xl bg-[#f8fafc] border-b border-ink/5 p-3 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-ink/5 pb-1">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-[6px] font-black uppercase tracking-wider text-ink/40">
              SECURE SYSTEM
            </span>
          </div>
          <div className="h-2 w-12 rounded bg-ink/10" />
        </div>
        <div className="grid grid-cols-[1fr_1.1fr] gap-2 grow pt-2">
          {/* Mock Sign-In Screen */}
          <div className="rounded border border-ink/5 bg-white p-1 flex flex-col justify-between">
            <div className="h-1 w-6 rounded bg-ink/30 mb-0.5" />
            <div className="space-y-0.5">
              <div className="h-1.5 w-full rounded border border-ink/5 bg-[#fafafa] flex items-center px-0.5">
                <div className="h-0.5 w-3 rounded bg-ink/20" />
              </div>
              <div className="h-1.5 w-full rounded border border-ink/5 bg-[#fafafa] flex items-center px-0.5">
                <div className="flex gap-0.5">
                  <span className="h-0.5 w-0.5 rounded-full bg-ink/60" />
                  <span className="h-0.5 w-0.5 rounded-full bg-ink/60" />
                  <span className="h-0.5 w-0.5 rounded-full bg-ink/60" />
                  <span className="h-0.5 w-0.5 rounded-full bg-ink/60" />
                </div>
              </div>
            </div>
            <div className="h-2 w-full rounded bg-ink text-white flex items-center justify-center mt-1">
              <span className="text-[4px] font-bold">SIGN IN</span>
            </div>
          </div>
          {/* Token & Protection status */}
          <div className="flex flex-col justify-between gap-1">
            <div className="rounded bg-emerald-500/5 border border-emerald-500/10 p-1 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[4px] text-emerald-800 font-bold">JWT STATUS</span>
                <span className="text-[6px] text-emerald-600 font-black">VERIFIED</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[5px] font-bold">
                ✓
              </span>
            </div>
            <div className="rounded bg-accent/5 border border-accent/10 p-1 flex items-center justify-between grow">
              <div className="flex flex-col justify-center">
                <span className="text-[4px] text-ink/50 font-bold">OTP GENERATOR</span>
                <span className="text-[7px] font-black tracking-widest text-ink mt-0.5">48219</span>
              </div>
              <span className="text-[5px] text-accent font-bold">59s</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return null;
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink/10 bg-paper">
      {/* Header / Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-paper transition-transform group-hover:scale-105">
            <Code2 className="h-5 w-5 stroke-[2.5]" />
          </span>
          <span className="leading-none">
            <span className="block text-[13px] font-extrabold tracking-[0.06em] uppercase text-ink">
              BESHER
            </span>
            <span className="block text-[8px] font-bold tracking-[0.22em] text-ink/45 uppercase mt-0.5">
              AL-MAJZOUB
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink/55 lg:flex">
          {["ABOUT", "WORK", "SERVICES", "SKILLS", "CONTACT"].map((link) => (
            <a
              key={link}
              className="relative py-1 transition-colors hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-accent after:transition-all hover:after:w-full"
              href={`#${link.toLowerCase()}`}
            >
              {link}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="group/btn inline-flex items-center gap-2.5 rounded-full bg-ink pl-6 pr-2 py-2.5 text-[10px] font-black uppercase tracking-[0.15em] text-paper transition-all hover:shadow-lg hover:shadow-ink/15"
        >
          LET'S TALK
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover/btn:rotate-45">
            <ArrowUpRight className="h-3 w-3 stroke-[3]" />
          </span>
        </a>
      </div>

      {/* Hero Body */}
      <div
        id="top"
        className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-20 pt-10 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-28 lg:pt-16 relative"
      >
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="relative z-10"
        >
          {/* Title block */}
          <div className="relative">
            <motion.span
              initial={{ opacity: 0, rotate: -20 }}
              animate={{ opacity: 1, rotate: -12 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-script absolute -top-9 left-2 text-[2rem] font-bold text-accent leading-none select-none z-10"
            >
              My
            </motion.span>
            <h1
              className="font-display text-ink leading-[0.85]"
              style={{ fontSize: "clamp(4.5rem, 10vw, 11rem)" }}
            >
              PORTO
              <br />
              FOLIO<span className="text-accent">.</span>
            </h1>
          </div>

          {/* Badge & description */}
          <div className="mt-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 shadow-md shadow-ink/10">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-paper">
                  Backend
                </span>
                <span className="font-script text-lg font-bold text-accent normal-case tracking-normal leading-none">
                  Engineer
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex items-stretch gap-0"
            >
              <div className="w-[3px] shrink-0 rounded-full bg-accent" />
              <p className="pl-5 max-w-md text-[15px] font-medium leading-[1.75] text-ink/65">
                I build scalable APIs, SaaS platforms, and backend systems that solve real business
                problems.
              </p>
            </motion.div>
          </div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#contact"
              className="group/hire inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-ink shadow-md shadow-accent/20 transition-all hover:bg-ink hover:text-paper hover:shadow-ink/20"
            >
              HIRE ME
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink/10 transition-colors group-hover/hire:bg-paper/15">
                <ArrowRight className="h-3 w-3 stroke-[3]" />
              </span>
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-white px-6 py-3 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink transition-all hover:border-ink hover:shadow-sm"
            >
              VIEW PROJECTS
            </a>
            <a
              href={cvPdf}
              download="Bishr_Majzoub_Cv.pdf"
              className="group/dl inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink/55 hover:text-ink transition-colors pl-1"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/10 bg-white transition-colors group-hover/dl:border-accent group-hover/dl:bg-accent/10">
                <ArrowDownToLine className="h-3 w-3 text-accent stroke-[2.5]" />
              </span>
              DOWNLOAD RESUME
            </a>
          </motion.div>

          {/* Tag pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-10 flex max-w-2xl flex-wrap gap-2"
          >
            {["LARAVEL SPECIALIST", "API ARCHITECT", "SEO + GROWTH", "PRODUCTION READY"].map(
              (tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/8 bg-white px-4 py-2 text-[9px] font-extrabold tracking-[0.15em] text-ink/50 transition-colors hover:border-accent/30 hover:text-ink/70"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {tag}
                </span>
              ),
            )}
          </motion.div>
        </motion.div>

        {/* Right Column — Profile Visual */}
        <motion.div
          className="relative flex items-end justify-center lg:min-h-[620px] min-h-[480px]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          {/* Decorative thin circle outline (left of arch) */}
          <div className="absolute left-[5%] top-[12%] h-44 w-44 rounded-full border border-ink/8 pointer-events-none" />

          {/* Decorative dotted grid pattern (bottom-right) */}
          <div className="absolute bottom-10 right-[5%] h-24 w-24 dotted-bg text-ink/12 pointer-events-none" />

          {/* Decorative thin circle outline (small, top-right) */}
          <div className="absolute right-[20%] top-[5%] h-16 w-16 rounded-full border border-accent/20 pointer-events-none" />

          {/* Main Orange Arch */}
          <div className="relative h-[88%] w-[72%] rounded-t-[12rem] rounded-b-[2.5rem] bg-accent overflow-hidden flex items-end justify-center shadow-lg shadow-accent/15">
            {/* Subtle inner gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-accent via-accent to-accent/80 pointer-events-none" />
            <img
              src={profileImage}
              alt="Besher Al-Majzoub"
              className="relative z-10 h-[94%] w-auto max-w-[110%] object-contain translate-y-2"
            />
          </div>

          {/* "Growth" badge top-right */}
          <motion.div
            className="absolute top-[10%] right-[2%] z-20 flex items-center gap-2 rounded-xl border border-ink/8 bg-white/95 px-3.5 py-2.5 shadow-sm backdrop-blur"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, delay: 0.6, ease: "easeInOut" }}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15">
              <TrendingUp className="h-3.5 w-3.5 text-accent stroke-[2.5]" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-ink">Growth</span>
          </motion.div>

          {/* Code widget — bottom-right, overlapping arch */}
          <motion.div
            className="absolute right-[-4%] bottom-[10%] z-30 w-[240px] rounded-2xl border border-ink/12 bg-[#1a1a2e] p-5 font-mono text-[10px] text-paper shadow-2xl shadow-ink/20"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <pre className="leading-[1.85] text-paper/80">
              <span className="text-[#c792ea]">function</span>{" "}
              <span className="text-[#82aaff]">buildSolutions</span>() {"{"}
              {"\n"} <span className="text-paper/90">solveProblems</span>
              <span className="text-accent">()</span>;{"\n"}{" "}
              <span className="text-paper/90">addValue</span>
              <span className="text-accent">()</span>;{"\n"}{" "}
              <span className="text-paper/90">repeat</span>
              <span className="text-accent">()</span>;{"\n"}
              {"}"}
            </pre>
          </motion.div>

          {/* Floating badge — left side */}
          <motion.div
            className="absolute left-[-3%] top-[35%] z-20 flex items-center gap-2 rounded-xl border border-ink/8 bg-white/95 px-3.5 py-2.5 shadow-sm backdrop-blur"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, delay: 0.2, ease: "easeInOut" }}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15">
              <Database className="h-3.5 w-3.5 text-accent stroke-[2.5]" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-ink">
              Database
            </span>
          </motion.div>

          {/* Floating badge — bottom-left */}
          <motion.div
            className="absolute left-[-1%] bottom-[22%] z-20 flex items-center gap-2 rounded-xl border border-ink/8 bg-white/95 px-3.5 py-2.5 shadow-sm backdrop-blur"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.3, repeat: Infinity, delay: 0.9, ease: "easeInOut" }}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15">
              <Plug className="h-3.5 w-3.5 text-accent stroke-[2.5]" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-ink">API</span>
          </motion.div>
        </motion.div>

        {/* Scroll Down — right edge */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2 select-none pointer-events-none">
          <span className="text-[8px] font-black uppercase tracking-[0.3em] text-ink/25 [writing-mode:vertical-rl]">
            SCROLL DOWN
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-1"
          >
            <ArrowRight className="h-3 w-3 rotate-90 text-ink/25 stroke-[2.5]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-white px-5 py-20 md:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr_0.85fr] lg:items-start">
          {/* Left Column (Avatar & Contact Card) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="space-y-6"
          >
            {/* Small Orange Arch Portrait */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[10rem] rounded-b-2xl bg-accent shadow-sm flex items-end justify-center">
              <img
                src={profileImage}
                alt="Besher Al-Majzoub portrait"
                loading="lazy"
                className="h-[92%] w-auto object-contain translate-y-3"
              />
            </div>

            {/* Contact details Card */}
            <div className="rounded-2xl bg-ink p-6 text-paper space-y-4 text-xs font-mono shadow-lg relative overflow-hidden">
              <div className="absolute bottom-0 right-0 h-24 w-24 dotted-bg text-paper/5 pointer-events-none" />
              <div className="flex items-center gap-3.5">
                <Mail className="h-4.5 w-4.5 text-accent stroke-[2]" />
                <a href="mailto:bshmajzoub@gmail.com" className="hover:text-accent transition">
                  bshmajzoub@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3.5">
                <Phone className="h-4.5 w-4.5 text-accent stroke-[2]" />
                <a
                  href="https://wa.me/963934509759"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition"
                >
                  +963934509759
                </a>
              </div>
              <div className="flex items-center gap-3.5">
                <MapPin className="h-4.5 w-4.5 text-accent stroke-[2]" />
                <span>Syria - Remote</span>
              </div>
              <div className="flex items-center gap-3.5">
                <Github className="h-4.5 w-4.5 text-accent stroke-[2]" />
                <a
                  href="https://github.com/BesherElMajzoub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition"
                >
                  github.com/BesherElMajzoub
                </a>
              </div>
            </div>
          </motion.div>

          {/* Middle Column (About Text & Experience) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-ink">
                  ABOUT ME
                </h3>
              </div>
              <p className="text-base font-extrabold leading-normal text-ink md:text-xl">
                I'm Besher Al-Majzoub, a backend-focused full stack developer with deep expertise in
                Laravel, API architecture, and integrations.
              </p>
              <p className="mt-4 text-xs font-medium leading-relaxed text-ink/60">
                I design systems that don't just work — they scale, solve problems, and drive
                growth. I love building clean, secure, and scalable solutions that solve real
                problems and create measurable business value.
              </p>
              <p className="font-script text-3xl text-accent pl-1.5 mt-4 -rotate-2 select-none">
                Besher.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4 border-t border-ink/5 pt-6">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-ink">
                  WORK EXPERIENCE
                </h3>
              </div>
              <ul className="grid gap-3.5 text-xs font-bold text-ink/75 pl-1.5">
                {[
                  "Backend Development (Laravel & PHP)",
                  "RESTful API & System Architecture",
                  "Database Design & Optimization",
                  "API Integrations (Meta, Google, Telegram)",
                  "Technical SEO & Performance Marketing",
                  "Problem Solver & Clean Code Lover",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column (Education & Stats) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.165 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-ink">
                  EDUCATION
                </h3>
              </div>
              <div className="pl-1.5">
                <span className="text-[10px] font-extrabold text-accent">2018 - 2021</span>
                <h4 className="mt-1 text-sm font-black text-ink">Informatics Engineering</h4>
                <p className="text-xs font-medium text-ink/50 mt-0.5">Damascues University</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-ink/5">
              {[
                ["5+", "YEARS EXPERIENCE"],
                ["40+", "PROJECTS COMPLETED"],
                ["12+", "API INTEGRATIONS"],
                ["98%", "CLIENT SATISFACTION"],
              ].map(([val, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm hover:shadow-md transition duration-300"
                >
                  <p className="font-display text-3xl text-accent">{val}</p>
                  <p className="mt-1.5 text-[8px] font-black tracking-wider text-ink/40 leading-none">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section id="timeline" className="bg-paper px-5 py-20 md:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="THE TIMELINE." title="EXPERIENCE" />

        <div className="relative mt-12">
          {/* Desktop horizontal dotted line connector */}
          <div className="absolute top-[34px] left-[8%] right-[8%] hidden md:block border-t-2 border-dashed border-ink/15" />

          <div className="grid gap-12 md:grid-cols-4 relative z-10">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="flex flex-col items-center md:items-start text-center md:text-left group"
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-accent mb-4">
                    {item.year}
                  </span>

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-ink/10 bg-white shadow-sm transition-all duration-300 group-hover:border-accent group-hover:scale-105 mb-5 z-10">
                    <Icon className="h-4.5 w-4.5 text-ink/70 group-hover:text-accent transition-colors" />
                    {/* Mobile vertical dotted line connector */}
                    {index < 3 && (
                      <div className="absolute top-14 bottom-[-48px] w-[1px] border-l-2 border-dashed border-ink/15 md:hidden" />
                    )}
                  </div>

                  <h3 className="text-base font-extrabold text-ink leading-tight">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/50 max-w-[200px] font-medium">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Toolbox() {
  return (
    <section id="skills" className="bg-white px-5 py-20 md:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="THE TOOLBOX." title="SKILLS" />

        <div className="grid gap-5 grid-cols-1 md:grid-cols-3 lg:grid-cols-5 mt-12">
          {toolbox.map((box, index) => {
            const Icon = box.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 text-accent">
                    <Icon className="h-5 w-5 stroke-[2.5]" />
                  </div>
                  <h3 className="text-base font-black text-ink mb-3">{box.title}</h3>
                  <p className="text-xs leading-relaxed text-ink/50 font-medium">{box.skills}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-paper px-5 py-20 md:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="WHAT I DO." title="SERVICES" />

        <div className="grid gap-4 grid-cols-1 md:grid-cols-3 lg:grid-cols-6 mt-12">
          {servicesList.map((srv, index) => {
            const Icon = srv.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 text-accent">
                    <Icon className="h-4.5 w-4.5 stroke-[2.5]" />
                  </div>
                  <h3 className="text-xs font-black text-ink leading-tight mb-2.5">{srv.title}</h3>
                  <p className="text-[10px] leading-relaxed text-ink/50 font-medium">{srv.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="work" className="bg-white px-5 py-20 md:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="SELECTED PROJECTS." title="WORK" />

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="rounded-2xl border border-ink/10 bg-paper overflow-hidden flex flex-col justify-between group shadow-sm hover:shadow-md hover:border-ink/20 transition-all duration-300"
            >
              {/* Dynamic CSS Mockup or Screenshot Image */}
              {project.image ? (
                <div className="relative h-32 w-full overflow-hidden rounded-t-xl bg-ink/5 border-b border-ink/5 flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <ProjectMockup type={project.mockupType} />
              )}

              {/* Info Body */}
              <div className="p-5 flex flex-col justify-between grow">
                <div className="mb-4">
                  <span className="text-[9px] font-black uppercase tracking-wider text-accent mb-1.5 block">
                    {project.category}
                  </span>
                  <h3 className="text-base font-extrabold text-ink leading-tight group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[11px] leading-relaxed text-ink/65 font-medium">
                    {project.desc}
                  </p>
                </div>

                <div className="mt-auto pt-4">
                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white border border-ink/5 px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-ink/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {/* Footer links */}
                  <div className="flex items-center justify-between border-t border-ink/5 pt-3.5">
                    {project.link || (project.links && project.links.length > 0) ? (
                      <div className="flex flex-wrap gap-1.5">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[8px] font-black uppercase tracking-wider text-paper hover:bg-accent hover:text-ink transition-all shadow-sm"
                          >
                            Visit
                            <ArrowUpRight className="h-2.5 w-2.5 stroke-[2.5]" />
                          </a>
                        )}
                        {project.links &&
                          project.links.map((lnk) => (
                            <a
                              key={lnk.label}
                              href={lnk.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[8px] font-black uppercase tracking-wider text-paper hover:bg-accent hover:text-ink transition-all shadow-sm"
                            >
                              {lnk.label}
                              <ArrowUpRight className="h-2.5 w-2.5 stroke-[2.5]" />
                            </a>
                          ))}
                      </div>
                    ) : (
                      <span className="text-[8px] font-black uppercase tracking-widest text-ink/30">
                        Proprietary System
                      </span>
                    )}

                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink/5 text-ink/40 group-hover:bg-accent group-hover:text-ink group-hover:rotate-45 transition-all duration-300">
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechStrip() {
  const techs = ["MySQL", "PostgreSQL", "Redis", "React", "TypeScript", "Laravel", "Tailwind CSS"];
  const loop = [...techs, ...techs, ...techs];

  return (
    <section className="overflow-hidden bg-ink py-6 text-paper select-none">
      <div className="marquee flex whitespace-nowrap items-center">
        {loop.map((tech, index) => (
          <div key={`${tech}-${index}`} className="flex items-center gap-4 px-6">
            <span className="font-sans text-xs font-black uppercase tracking-wider">{tech}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-paper px-5 py-20 md:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 mb-10 border-t border-ink/10 pt-8">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <h2 className="font-sans text-xl font-extrabold uppercase tracking-wide text-ink">
            GET IN TOUCH.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
          {/* Left Block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-2xl bg-white p-8 md:p-10 shadow-sm border border-ink/5"
          >
            <div>
              <h2 className="font-display text-[2.8rem] leading-[0.9] text-ink sm:text-[3.8rem] md:text-[4.5rem]">
                Let's build
                <br />
                <span className="font-script font-bold text-accent normal-case tracking-normal pl-1.5 -rotate-2 inline-block leading-none">
                  something
                </span>
                <br />
                powerful together.
              </h2>
              <p className="mt-6 max-w-xl text-xs font-medium leading-relaxed text-ink/50">
                Open to senior remote backend roles and serious freelance projects. Let's create
                something amazing.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="mailto:bshmajzoub@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-wider text-ink transition hover:bg-ink hover:text-paper"
              >
                EMAIL ME <ArrowRight className="h-3.5 w-3.5 stroke-[3]" />
              </a>
              <a
                href="https://wa.me/963934509759"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-wider text-ink transition hover:border-ink"
              >
                <MessageCircle className="h-4 w-4 text-green-500 fill-green-500 stroke-[1.5]" />
                WHATSAPP
              </a>
            </div>
          </motion.div>

          {/* Right Orange Block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative overflow-hidden rounded-2xl bg-accent p-8 text-ink md:p-10 shadow-sm flex flex-col justify-between min-h-[340px]"
          >
            {/* Dotted pattern in corner */}
            <div className="absolute top-0 left-0 h-28 w-28 dotted-bg text-ink/8 pointer-events-none" />

            <div>
              <h3 className="font-sans text-xl font-extrabold uppercase tracking-wide text-ink mb-6">
                Let's Work Together!
              </h3>

              <div className="space-y-4 font-mono text-[11px] font-bold">
                <a
                  href="mailto:bshmajzoub@gmail.com"
                  className="flex items-center gap-3 border-b border-ink/10 pb-3 hover:text-ink/80 transition"
                >
                  <Mail className="h-4 w-4 stroke-[2.5]" />
                  <span>bshmajzoub@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/963934509759"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border-b border-ink/10 pb-3 hover:text-ink/80 transition"
                >
                  <Phone className="h-4 w-4 stroke-[2.5]" />
                  <span>+963 934 509 759</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/bisher-el-majzoub-b70348201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border-b border-ink/10 pb-3 hover:text-ink/80 transition"
                >
                  <Linkedin className="h-4 w-4 stroke-[2.5]" />
                  <span>linkedin.com/in/bisher-el-majzoub</span>
                </a>
                <a
                  href="https://github.com/BesherElMajzoub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border-b border-ink/10 pb-3 hover:text-ink/80 transition"
                >
                  <Github className="h-4 w-4 stroke-[2.5]" />
                  <span>github.com/BesherElMajzoub</span>
                </a>
                <a
                  href="https://www.facebook.com/bisherelmajzoub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-ink/80 transition"
                >
                  <Facebook className="h-4 w-4 stroke-[2.5]" />
                  <span>facebook.com/bisherelmajzoub</span>
                </a>
              </div>
            </div>

            {/* Tuxedo avatar peaking in from bottom-right */}
            <div className="absolute bottom-0 right-0 h-44 w-44 overflow-hidden pointer-events-none select-none">
              <img
                src={profileImage}
                alt="Besher portrait"
                className="h-full w-full object-cover object-top translate-y-6 translate-x-4 scale-105"
              />
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ink/10 pt-8 text-[9px] font-black uppercase tracking-wider text-ink/40">
          <span>© 2024 Besher Al-Majzoub. Crafted with care.</span>
          <span>Built with Laravel, Next.js & Tailwind CSS ❤️</span>
        </footer>
      </div>
    </section>
  );
}

export function PortfolioPage() {
  return (
    <main className="bg-paper text-ink selection:bg-accent selection:text-ink">
      <Hero />
      <About />
      <Timeline />
      <Toolbox />
      <Services />
      <Projects />
      <TechStrip />
      <Contact />
    </main>
  );
}
