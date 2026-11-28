"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { animate, stagger } from "animejs";

const featuredProjects = [
  {
    title: "DevRelay",
    result: "Outage detection in under an hour at SeamsFriendly",
    description: "A multi-tenant monitoring and incident-response app for HTTP, TLS, and DNS, with live status pages, deduplicated emails, and signed webhooks. At SeamsFriendly it enabled outage detection in under an hour after a prior outage went unnoticed for 12 hours.",
    githubHref: "https://github.com/neevj2006/DevRelay",
    demoHref: "https://devrelay-delta.vercel.app/"
  },
  {
    title: "TransitPulse",
    result: "74% Redis cache hit rate",
    description: "An MBTA progressive web app with a FastAPI backend, versioned GTFS imports, and live feeds polled every 60 seconds. It falls back to schedules when live feeds are stale and reports delay percentiles, on-time performance, and missed-transfer risk. The Redis cache hit rate reached 74%. Lighthouse measured a 1.0s First Contentful Paint and 0.006 Cumulative Layout Shift.",
    githubHref: "https://github.com/neevj2006/TransitPulse",
    demoHref: "https://transit-pulse-web.vercel.app"
  },
  {
    title: "SpecGuard",
    result: "Used by three companies for about 30 pull requests a week",
    description: "A pull request review tool adopted by three companies, with a GitHub App, CLI, and Next.js workspace. It checks changes against editable requirements and validates source citations using syntax-aware chunks and hybrid BM25 and vector retrieval. Review history, notes, and JSON exports preserve an audit trail.",
    githubHref: "https://github.com/neevj2006/SpecGuard",
    demoHref: undefined
  },
  {
    title: "FraudGraph",
    result: "33% precision on the top 100 alerts",
    description: "A fraud investigation workbench for 590,000 IEEE-CIS transactions. The model reached 33% precision on the top 100 alerts. Analysts can trace connections through shared-entity graphs, record decisions in access-controlled cases, and export an audit trail.",
    githubHref: "https://github.com/neevj2006/FraudGraph",
    demoHref: undefined
  }
];

const archiveProjects = [
  {
    name: "F1 Race Predictor",
    detail: "A Formula 1 forecasting pipeline built on 81 races, 1,640 driver-race records, and 29 features. It runs 10,000 Monte Carlo simulations per race to estimate finish order and win, podium, top-10, and DNF probabilities. On five held-out 2026 races, the post-qualifying model reached 0.754 mean Spearman correlation and a mean absolute error of 2.84 positions.",
    githubHref: "https://github.com/neevj2006/F1_Race_Predictor"
  },
  {
    name: "Gideon",
    detail: "A Windows personal assistant with voice and command-line interfaces, direct command handling, reminders, and SQLite storage. Uses a quantized 1.5B-parameter local LLM through Ollama and an Android bridge secured with HMAC-SHA256, with optional OpenAI or OpenRouter fallback. Runs locally; setup is in the repository.",
    githubHref: "https://github.com/neevj2006/Gideon"
  },
  {
    name: "Vehicle Speed Detection",
    detail: "A recorded-video workflow using YOLOv8, DeepSORT, and OpenCV to detect and track vehicles, then estimate speed from pixel displacement and a perspective-based pixel-to-meter conversion. Built for Google Colab.",
    githubHref: "https://github.com/neevj2006/Vehicle_Speed_Detection"
  }
];

const skills = {
  intelligence: [
    "Python",
    "pandas / NumPy",
    "scikit-learn",
    "PyTorch",
    "TensorFlow",
    "GraphSAGE / XGBoost",
    "Model evaluation",
    "BM25 / vector retrieval",
    "Ollama / LLM APIs",
    "OpenCV / YOLO"
  ],
  interfaces: [
    "TypeScript / JavaScript",
    "React / Next.js",
    "Node.js / NestJS",
    "FastAPI",
    "PostgreSQL / Prisma",
    "Redis / BullMQ",
    "WebSockets / SSE",
    "Jest / Playwright",
    "Docker / AWS"
  ]
};

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [skillMode, setSkillMode] = useState<keyof typeof skills>("intelligence");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = animate(".skill-block", {
      opacity: { from: 0 },
      scale: { from: 0.88 },
      y: { from: "1.25rem" },
      delay: stagger(55, { from: "center" }),
      duration: 620,
      ease: "outExpo",
    });
    return () => {
      animation.revert();
    };
  }, [skillMode]);

  return (
    <main>
      <a className="skip-link" href="#work">Skip to projects</a>

      <nav className="site-nav" aria-label="Portfolio navigation">
        <a className="monogram" href="#top" aria-label="Neev Jain, back to top">NJ<span>.</span></a>
        <div className="nav-links">
          <a href="#work">Projects</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
        </div>
        <div className="nav-downloads">
          <a className="nav-resume" href="/Resume.pdf" download="Neev_Jain_AI_ML_Resume.pdf" aria-label="Download Neev Jain AI/ML resume">AI/ML resume <ArrowIcon /></a>{" "}
          <a className="nav-resume" href="/Resume-FullStack.pdf" download="Neev_Jain_FullStack_Resume.pdf" aria-label="Download Neev Jain full-stack resume">Full-stack resume <ArrowIcon /></a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">Boston University · Computer Engineering</div>
          <h1>Neev Jain</h1>
          <div className="hero-role" aria-label="ML & Full-Stack Engineer">
            <span>ML</span><strong>&amp;</strong><span>Full-Stack Engineer</span>
          </div>
          <p className="hero-tagline">From models to working software.</p>
          <p className="hero-intro">
            I&apos;m a Computer Engineering student at Boston University (ML concentration) who builds machine learning models and the full-stack software around them. I&apos;m looking for Summer 2027 internships in AI/ML and software engineering.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">See my projects <ArrowIcon /></a>
            <a className="text-link" href="#about">About my work <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <div className="portrait-stage" aria-label="Portrait of Neev Jain">
          <div className="portrait-frame">
            <Image
              src="/neev-jain.jpeg"
              alt="Neev Jain in glasses and a dark blazer"
              fill
              priority
              unoptimized
              sizes="(max-width: 780px) 220px, 280px"
            />
          </div>
        </div>

        <div className="hero-proof" aria-label="Education facts">
          <div><strong>BU</strong><span>Computer Engineering · ML concentration</span></div>
          <div><strong>3.7/4.0</strong><span>GPA · Dean&apos;s List</span></div>
          <div><strong>DEC&apos;27</strong><span>expected graduation</span></div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <header className="section-header"><h2>Projects</h2></header>

        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <article className="project-card" key={project.title} aria-label={project.title}>
              <h3><a href={project.githubHref} target="_blank" rel="noopener noreferrer">{project.title}</a></h3>
              <p>{project.description}</p>
              <p className="project-result"><span>Result</span>{project.result}</p>
              <div className="project-actions">
                {project.demoHref ? <a href={project.demoHref} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${project.title} demo`}>Demo <ArrowIcon /></a> : null}
                <a href={project.githubHref} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>GitHub <ArrowIcon /></a>
              </div>
            </article>
          ))}
        </div>
        <div className="archive">
          <h3>More projects</h3>
          {archiveProjects.map((project) => (
            <article className="archive-row" key={project.name}>
              <h4>{project.name}</h4>
              <p>{project.detail}</p>
              <a className="text-link" href={project.githubHref} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} on GitHub`}>GitHub <ArrowIcon /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section about-section" id="about">
        <header className="section-header"><h2>About</h2></header>
        <div className="about-grid">
          <div className="about-statement">
            <p className="large-copy">I build models and the tools people use to work with them.</p>
            <p>I study Computer Engineering at Boston University with a machine learning concentration. My projects span fraud investigation, evidence-grounded code review, local voice tools, and real-time web applications. I am interested in internships where I can contribute across model evaluation, backend systems, and user-facing software.</p>
            <a className="text-link" href="mailto:neevj2006@gmail.com">Email me about an internship <ArrowIcon /></a>
          </div>
          <div className="skill-lab">
            <div className="skill-switch" role="group" aria-label="Technical skills">
              <button className={skillMode === "intelligence" ? "active" : ""} onClick={() => setSkillMode("intelligence")} aria-pressed={skillMode === "intelligence"}>AI / ML</button>
              <button className={skillMode === "interfaces" ? "active" : ""} onClick={() => setSkillMode("interfaces")} aria-pressed={skillMode === "interfaces"}>Full stack</button>
            </div>
            <div className="skill-panel" aria-live="polite">
              <div className="skill-panel-head">
                <span>Tools I use</span>
                <strong>{skillMode === "intelligence" ? "MODELS & DATA" : "WEB & SYSTEMS"}</strong>
              </div>
              <div className="skill-blocks">
              {skills[skillMode].map((skill, index) => (
                <span className="skill-block" key={skill}><small>{String(index + 1).padStart(2, "0")}</small>{skill}</span>
              ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <header className="section-header"><h2>Experience</h2></header>
        <div className="timeline">
          <article>
            <div className="timeline-date">May 2026 - Aug 2026</div>
            <div><span>SportsExcitement · Remote</span><h3>Software Engineering Intern</h3></div>
            <p>Built authenticated search, editable profiles, and a School Finder in Next.js for a pre-launch athlete platform. Shipped Express/Prisma APIs for mentorship. Fixed a login and OTP issue that blocked signups, improved eight authentication workflows, and cut reported errors by about 40%. Added 43 Jest, React Testing Library, and Supertest tests.</p>
          </article>
          <article>
            <div className="timeline-date">May 2025 - Apr 2026</div>
            <div><span>SeamsFriendly · Remote</span><h3>AI &amp; Machine Learning Intern</h3></div>
            <p>Built a Next.js/PostgreSQL order management system that cut turnaround time by 30%. Audited 71 Make scenarios and migrated retained workflows to n8n, eliminating 60,000 Make operations per month. Integrated four webhook sources and 17 background jobs, and replaced Shopify with a custom storefront and CMS while retaining payments.</p>
          </article>
          <article>
            <div className="timeline-date">Expected Dec 2027</div>
            <div><span>Boston University · Boston, MA</span><h3>B.S. Computer Engineering</h3></div>
            <p>Machine learning concentration. GPA: 3.7/4.0. Dean&apos;s List.</p>
          </article>
        </div>
        <div className="credentials">
          <div><span className="eyebrow">Engineering practices</span></div>
          <article><span>Evaluation</span><h3>Report the limits</h3><p>Chronological test splits and scoped benchmark claims.</p></article>
          <article><span>Evidence</span><h3>Make work reviewable</h3><p>Source code, setup steps, and documented results.</p></article>
          <article><span>Reliability</span><h3>Test the failure paths</h3><p>Unit, integration, and browser checks.</p></article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <h2>Contact</h2>
        <p>Open to Summer 2027 internships in AI/ML and software engineering.</p>
        <a className="contact-email" href="mailto:neevj2006@gmail.com" aria-label="Email Neev Jain at neevj2006@gmail.com">neevj2006@gmail.com <ArrowIcon /></a>
        <div className="contact-links">
          <a href="https://www.linkedin.com/in/neevj2006" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowIcon /></a>
          <a href="https://github.com/neevj2006" target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon /></a>
          <a href="/Resume.pdf" download="Neev_Jain_AI_ML_Resume.pdf" aria-label="Download Neev Jain AI/ML resume">AI/ML resume <ArrowIcon /></a>
          <a href="/Resume-FullStack.pdf" download="Neev_Jain_FullStack_Resume.pdf" aria-label="Download Neev Jain full-stack resume">Full-stack resume <ArrowIcon /></a>
        </div>
      </section>

      <footer>
        <span>© 2026 Neev Jain</span>
        <div className="footer-links">
          <a href="https://github.com/neevj2006" target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon /></a>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </main>
  );
}
