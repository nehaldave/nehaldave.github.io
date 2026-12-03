import {
  Boxes,
  Bot,
  Sparkles,
  CheckCircle2,
  Code2,
  Database,
  Github,
  Layers3,
  Mail,
  Network,
  Rocket,
  Search,
  ShieldCheck,
  Terminal,
  Users
} from "lucide-react";

export const githubUrl = "https://github.com/nehaldave";
export const email = "nehaldave4646@gmail.com";

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

export const stack = [
  "TypeScript",
  "Node.js",
  "React",
  "Next.js",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Kubernetes",
  "Claude Code"
];

export const experience = [
  {
    company: "Red Thread Innovations",
    role: "Software Engineer · Remote",
    period: "2021 - Present",
    summary:
      "Architecture and hands-on engineering for microservices-based SaaS applications in an Agile Scrum team, from service design to production releases.",
    highlights: [
      "Architected and led development of microservices-based SaaS applications, improving scalability and long-term maintainability.",
      "Redesigned the React.js frontend architecture and optimised RESTful backend APIs, contributing to a 34% increase in application traffic.",
      "Containerised services with Docker and built CI/CD pipelines for frequent, zero-downtime deployments.",
      "Mentored junior engineers, set code review standards and improved team velocity through tooling and process changes."
    ]
  },
  {
    company: "Tidbit Solutions LLP",
    role: "Full Stack JavaScript Developer · Ahmedabad",
    period: "2020 - 2021",
    summary:
      "Web and mobile product work across the stack: React and React Native frontends, Node.js services and the data models behind them.",
    highlights: [
      "Delivered mobile and web applications across 3+ concurrent full-stack projects with a 100% on-time completion rate.",
      "Designed data models and database schemas for complex business logic and fast queries.",
      "Built and optimised backend services with Node.js and Express.js.",
      "Coordinated cross-functional teams so projects stayed within scope and timeline."
    ]
  },
  {
    company: "SRKay Consulting Group",
    role: "Associate Software Developer · Surat",
    period: "2019 - 2020",
    summary: "Data-heavy backend systems: multi-source integrations, search, and a jobs and talent platform.",
    highlights: [
      "Built a consumer data integration system that aggregated multiple sources through a Node.js backend.",
      "Designed and implemented an Elasticsearch-powered inventory system for a diamond export client.",
      "Contributed to a digital platform for jobs, work and talent solutions."
    ]
  },
  {
    company: "iSaprrow Solutions",
    role: "Android Developer · Ahmedabad",
    period: "2018",
    summary: "Where it started: native Android apps, built from scratch and shipped to real users.",
    highlights: [
      "Developed and published 3 Android applications on Google Play.",
      "Improved UI/UX and implemented security best practices.",
      "Took part in code reviews and kept thorough technical documentation."
    ]
  }
];

export const skills = [
  {
    title: "Languages & Frameworks",
    icon: Code2,
    items: ["TypeScript", "JavaScript", "Node.js", "Express.js", "React", "Next.js", "React Native", "GraphQL"]
  },
  {
    title: "Architecture",
    icon: Network,
    items: ["Microservices", "Event-Driven Systems", "REST API Design", "System Design"]
  },
  {
    title: "Cloud & DevOps",
    icon: Rocket,
    items: ["AWS (EC2, S3, Lambda)", "Docker", "Kubernetes", "Terraform", "CI/CD", "GitHub Actions"]
  },
  {
    title: "Databases & Messaging",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "RabbitMQ"]
  },
  {
    title: "Engineering Practices",
    icon: ShieldCheck,
    items: ["TDD", "Jest", "Agile / Scrum", "Performance Optimisation", "Code Reviews", "Mentoring"]
  },
  {
    title: "AI-Assisted Development",
    icon: Bot,
    items: ["Claude Code", "Claude API", "Cursor", "GitHub Copilot", "ChatGPT", "Agentic Workflows", "AI Code Review"]
  }
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  title: string;
  tag: string;
  icon: typeof Layers3;
  problem: string;
  decisions: string;
  challenges: string;
  outcome: string;
  technologies: string[];
  metrics: string[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    title: "event-driven-orders",
    tag: "Open source · Microservices",
    icon: Boxes,
    problem:
      "Order, payment and notification services that talk only through events must never lose an event, never charge or notify twice, and recover from downstream failures without blocking customers.",
    decisions:
      "Transactional outbox in every publishing service, idempotent consumers (database claims in the same transaction, Redis SET NX for external side effects), RabbitMQ delay queues for exponential backoff, dead-letter queues, and a database per service.",
    challenges:
      "Making at-least-once delivery safe end to end: a crash at any point must lead to a redelivery, never a lost or duplicated effect. Correlation IDs follow one order through every service and log line.",
    outcome:
      "Three Node.js + TypeScript services with Docker Compose, 36 Jest tests and GitHub Actions CI that spins up the whole stack and runs an end-to-end smoke test on every push.",
    technologies: ["Node.js", "TypeScript", "RabbitMQ", "PostgreSQL", "Redis", "Docker", "Jest", "GitHub Actions"],
    metrics: ["Transactional outbox", "Retries + dead-letter queues", "E2E-tested in CI"],
    links: [{ label: "View code on GitHub", href: "https://github.com/nehaldave/event-driven-orders" }]
  },
  {
    title: "job-match-agent",
    tag: "Open source · AI engineering",
    icon: Sparkles,
    problem:
      "LLMs are great at reading messy job posts and writing cover notes, but they embellish: a note can quietly claim a skill or a year of experience the candidate does not have.",
    decisions:
      "Claude does the language work (structured extraction through a forced tool call validated with Zod, then the cover note); plain TypeScript does the scoring and a grounding check that verifies every skill, year and percentage against the profile.",
    challenges:
      "Keeping the model honest without hiding failures: a failing draft gets one retry with the exact problems listed, and anything still wrong is flagged for review. Job posts are treated as untrusted input to resist prompt injection.",
    outcome:
      "A CLI that ranks job posts by fit, lists skill gaps and writes grounded cover notes, with an offline mode that needs no API key, 33 Jest tests and CI that runs a demo on every push.",
    technologies: ["TypeScript", "Node.js", "Claude API", "Tool use", "Zod", "Jest", "GitHub Actions"],
    metrics: ["LLM + deterministic checks", "Never invents experience", "Prompt-injection aware"],
    links: [{ label: "View code on GitHub", href: "https://github.com/nehaldave/job-match-agent" }]
  },
  {
    title: "SaaS platform modernisation",
    tag: "Red Thread Innovations",
    icon: Layers3,
    problem:
      "A growing SaaS product had reached the point where new features touched too many parts of the system, releases were slower than the business needed, and the frontend had become hard to reason about.",
    decisions:
      "Split high-change backend workflows into microservices with clear API contracts, redesigned the React architecture, optimised the REST APIs behind it, and containerised services with Docker behind CI/CD pipelines.",
    challenges:
      "Migrating without freezing delivery: changes shipped incrementally so customers stayed on stable releases while brittle internals were replaced.",
    outcome:
      "A platform that is easier to extend, with frequent zero-downtime deployments, and a 34% increase in application traffic.",
    technologies: ["React", "Node.js", "TypeScript", "Microservices", "Docker", "CI/CD"],
    metrics: ["34% traffic growth", "Zero-downtime releases", "Mentored engineers"]
  },
  {
    title: "Elasticsearch inventory system",
    tag: "SRKay Consulting Group",
    icon: Search,
    problem:
      "A diamond export business needed to find stones quickly across a large inventory with many attributes, using data that came from several sources.",
    decisions:
      "A Node.js backend that aggregates the sources into Elasticsearch indexes, so filtering and search run on a store built for them instead of the transactional database.",
    challenges:
      "Keeping the index consistent with several upstream sources while keeping queries fast for day-to-day operations.",
    outcome: "Efficient, searchable inventory operations for the client's team.",
    technologies: ["Node.js", "JavaScript", "Elasticsearch", "MongoDB"],
    metrics: ["Multi-source data", "Fast faceted search", "Operational tooling"]
  }
];

export const contactLinks = [
  {
    label: "Email",
    value: email,
    href: `mailto:${email}`,
    icon: Mail
  },
  {
    label: "GitHub",
    value: "github.com/nehaldave",
    href: githubUrl,
    icon: Github
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nehal-dave-534947143",
    href: "https://www.linkedin.com/in/nehal-dave-534947143",
    icon: Users
  }
];

export const principles = [
  {
    title: "Simplicity has to be designed",
    body:
      "Simple systems rarely happen by accident. They come from naming the real problem, choosing boundaries carefully, and resisting abstractions that only make diagrams look cleaner."
  },
  {
    title: "Maintainability is a business feature",
    body:
      "A system that stays understandable lets a company keep moving after the first launch. I care about code that future teams can read, change, test and operate without needing folklore."
  },
  {
    title: "Reliability needs visibility",
    body:
      "Logs, metrics, traces and clear failure states are part of the product. They shorten incidents, improve customer trust and make technical decisions less speculative."
  },
  {
    title: "AI is a teammate, not an autopilot",
    body:
      "I use Claude Code and other AI tools every day to move faster on code, reviews and debugging, while keeping the engineering judgement, tests and ownership firmly human."
  }
];

export const heroMetrics = [
  { label: "Years building software", value: "8+" },
  { label: "Traffic growth delivered", value: "34%" },
  { label: "Platforms shipped", value: "Web · Mobile · API" }
];

export const terminalIcon = Terminal;
export const checkIcon = CheckCircle2;
export const githubIcon = Github;
