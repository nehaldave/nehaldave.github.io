import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  RadioTower
} from "lucide-react";
import { FadeIn } from "@/components/Motion";
import { Section } from "@/components/Section";
import {
  checkIcon,
  contactLinks,
  githubIcon,
  githubUrl,
  experience,
  heroMetrics,
  navItems,
  principles,
  projects,
  skills,
  stack,
  terminalIcon
} from "@/lib/content";

export default function Home() {
  const TerminalIcon = terminalIcon;
  const CheckIcon = checkIcon;
  const GithubIcon = githubIcon;

  return (
    <main className="relative overflow-hidden">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-[720px]" />
      <Header />

      <section className="relative mx-auto grid min-h-[92vh] w-full max-w-6xl items-center gap-10 px-5 pb-14 pt-28 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
        <FadeIn>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-xs text-muted">
            <RadioTower className="h-3.5 w-3.5 text-accent" aria-hidden />
            Open to remote roles and freelance projects
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-normal text-paper sm:text-5xl lg:text-6xl">
            Full-Stack Software Engineer building scalable SaaS products and event-driven systems.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            For 8+ years I&apos;ve been building software across mobile, web and backend: TypeScript and Node.js services, React and Next.js frontends, and the Docker and CI/CD pipelines that ship them. I enjoy the messy problems that appear once products start growing: performance bottlenecks, architecture decisions, reliability, and keeping a team fast without creating future headaches.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects">View Projects</ButtonLink>
            <ButtonLink href={githubUrl} variant="secondary">
              <GithubIcon className="h-4 w-4" aria-hidden />
              GitHub
            </ButtonLink>
            <ButtonLink href="/Nehal-Dave-Resume.pdf" variant="secondary">
              <Download className="h-4 w-4" aria-hidden />
              Download Resume
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              Contact Me
              <ArrowDown className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </div>
          <dl className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="border-l border-line pl-4">
                <dt className="text-sm text-muted">{metric.label}</dt>
                <dd className="mt-1 font-mono text-xl text-paper">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="rounded-lg border border-line bg-panel/85 shadow-glow backdrop-blur">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-muted">stack.ts</span>
            </div>
            <div className="p-5 font-mono text-sm leading-7">
              <p className="mb-4 flex items-center gap-2 text-accent">
                <TerminalIcon className="h-4 w-4" aria-hidden />
                nehal.currentStack()
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {stack.map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-md bg-white/[0.035] px-3 py-2">
                    <CheckIcon className="h-4 w-4 text-accent" aria-hidden />
                    <span className="text-paper">{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-muted">
                return <span className="text-paper">&quot;systems that survive real usage&quot;</span>;
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <Section
        id="about"
        eyebrow="About"
        title="Building software that scales with both users and teams."
        intro="I started my career building Android applications, where every performance issue and usability problem was immediately visible to users.
Over time, my focus shifted from building individual features to designing the systems behind them. That journey took me through full-stack JavaScript, microservices, cloud infrastructure, and mentoring the engineers around me.
Today, I spend most of my time working on SaaS products, backend systems, architecture decisions, and helping teams deliver software that remains maintainable as it grows.
What keeps me interested isn't just writing code. It's understanding a business problem, finding the simplest solution that works, and building systems that engineers won't hate maintaining two years later."
      >
        <FadeIn className="space-y-5 text-base leading-8 text-muted" delay={0.08}> <p> Throughout that journey, I've had the opportunity to work across the entire stack—from React and Next.js frontends to Node.js services, cloud infrastructure, CI/CD pipelines, and microservice architectures. I've built products from scratch, modernized existing platforms, and spent plenty of time solving the challenges that appear once software starts serving real users at scale. </p> <p> Today, my focus is on building systems that balance business needs with long-term maintainability. I enjoy working on architecture decisions, performance improvements, engineering processes, and creating an environment where teams can move quickly without sacrificing quality. </p> <blockquote className="border-l border-accent pl-5 text-paper"> Good engineering isn't just about writing code. It's about making thoughtful decisions, building systems that teams can confidently evolve, and leaving things better than you found them. </blockquote> </FadeIn>
      </Section>

      <Section
        id="experience"
        eyebrow="Experience"
        title="Teams, systems, and production ownership."
        intro="The common thread across the work is practical architecture: making systems easier to change while keeping the product moving."
      >
        <div className="space-y-5">
          {experience.map((item, index) => (
            <FadeIn key={item.company} delay={index * 0.04}>
              <article className="grid gap-5 rounded-lg border border-line bg-panel/55 p-6 lg:grid-cols-[260px_1fr]">
                <div>
                  <p className="font-mono text-sm text-accent">{item.period}</p>
                  <h3 className="mt-3 text-xl font-semibold text-paper">{item.company}</h3>
                  <p className="mt-1 text-sm text-muted">{item.role}</p>
                </div>
                <div>
                  <p className="leading-7 text-muted">{item.summary}</p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-6 text-muted">
                        <CheckIcon className="mt-1 h-4 w-4 flex-none text-accent" aria-hidden />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section
        id="skills"
        eyebrow="Skills"
        title="A stack shaped by production constraints."
        intro="Tools matter most when they help a team build, ship, observe, and improve software with fewer surprises."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => {
            const Icon = group.icon;
            return (
              <FadeIn key={group.title} delay={index * 0.04}>
                <article className="h-full rounded-lg border border-line bg-panel/55 p-5">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-white/[0.035]">
                      <Icon className="h-5 w-5 text-accent" aria-hidden />
                    </div>
                    <h3 className="text-lg font-semibold text-paper">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span key={skill} className="rounded-md border border-line bg-white/[0.025] px-2.5 py-1.5 text-sm text-muted">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </Section>

      <Section
        id="projects"
        eyebrow="Featured Projects"
        title="Real systems, with the decisions behind them."
        intro="Open-source code you can read and work from my roles: the kind of problems I like, from scaling SaaS platforms to making failures recoverable."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <FadeIn key={project.title} delay={index * 0.04}>
                <article className="h-full rounded-lg border border-line bg-panel/55 p-6">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <Icon className="mb-4 h-7 w-7 text-accent" aria-hidden />
                      <p className="mb-2 font-mono text-xs text-muted">{project.tag}</p>
                      <h3 className="text-xl font-semibold text-paper">{project.title}</h3>
                    </div>
                    {project.links?.[0] ? (
                      <Link href={project.links[0].href} aria-label={project.links[0].label} className="text-muted transition hover:text-accent">
                        <ArrowUpRight className="h-5 w-5" aria-hidden />
                      </Link>
                    ) : null}
                  </div>
                  <CaseStudyLabel label="Business problem" text={project.problem} />
                  <CaseStudyLabel label="Architecture decisions" text={project.decisions} />
                  <CaseStudyLabel label="Challenges" text={project.challenges} />
                  <CaseStudyLabel label="Outcomes" text={project.outcome} />
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-md bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 grid gap-2 sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div key={metric} className="rounded-md border border-line bg-ink/50 p-3 text-xs leading-5 text-paper">
                        {metric}
                      </div>
                    ))}
                  </div>
                  {project.links?.length ? (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition hover:text-paper"
                        >
                          {link.label}
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </article>
              </FadeIn>
            );
          })}
        </div>
      </Section>

      <Section
        id="philosophy"
        eyebrow="Engineering Philosophy"
        title="Build the thing people can keep building on."
        intro="Good architecture is not ceremony. It is a set of choices that makes the next useful change less expensive."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {principles.map((principle, index) => (
            <FadeIn key={principle.title} delay={index * 0.04}>
              <article className="rounded-lg border border-line bg-panel/55 p-6">
                <h3 className="text-lg font-semibold text-paper">{principle.title}</h3>
                <p className="mt-3 leading-7 text-muted">{principle.body}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section
        id="contact"
        eyebrow="Contact"
        title="Let’s talk about the system behind the product."
        intro="Whether you're building a new product, scaling an existing platform, or looking for engineering leadership, I'd be happy to connect."
      >
        <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          <FadeIn className="rounded-lg border border-line bg-panel/55 p-6">
            <h3 className="text-xl font-semibold text-paper">What I’m useful for</h3>
            <p className="mt-4 max-w-2xl leading-8 text-muted">
              I’m at my best around ambiguous product and platform problems: defining service boundaries, making
              legacy code easier to change, building reliable event-driven backends, shipping web and mobile
              products, and mentoring engineers. Open to full-time remote roles, EU relocation and freelance work.
            </p>
            <Link
              href="mailto:nehaldave4646@gmail.com"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-paper focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Send an email
            </Link>
          </FadeIn>
          <FadeIn delay={0.08} className="space-y-3">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-4 rounded-lg border border-line bg-panel/55 p-4 transition hover:border-accent/55"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-white/[0.035]">
                    <Icon className="h-5 w-5 text-accent" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{link.label}</span>
                    <span className="block text-sm font-medium text-paper">{link.value}</span>
                  </span>
                </Link>
              );
            })}
          </FadeIn>
        </div>
      </Section>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Nehal Dave. Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </div>
      </footer>
    </main>
  );
}

function Header() {
  const GithubIcon = githubIcon;
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-6" aria-label="Primary">
        <Link href="#" className="font-mono text-sm font-semibold text-paper">
          Nehal Dave
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted transition hover:text-paper">
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
        <Link
          href={githubUrl}
          aria-label="GitHub"
          className="inline-flex items-center rounded-md border border-line p-2 text-paper transition hover:border-accent/60"
        >
          <GithubIcon className="h-4 w-4" aria-hidden />
        </Link>
        <Link
          href="mailto:nehaldave4646@gmail.com"
          className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm text-paper transition hover:border-accent/60"
        >
          <Mail className="h-4 w-4" aria-hidden />
          Contact
        </Link>
        </div>
      </nav>
    </header>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const styles = {
    primary: "bg-accent text-ink hover:bg-paper",
    secondary: "border border-line bg-white/[0.035] text-paper hover:border-accent/60",
    ghost: "text-muted hover:text-paper"
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}

function CaseStudyLabel({ label, text }: { label: string; text: string }) {
  return (
    <div className="mt-4">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{label}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
    </div>
  );
}

