const Arrow = ({ down = false }: { down?: boolean }) => (
  <span className="arrow" aria-hidden="true">{down ? "↓\uFE0E" : "↗\uFE0E"}</span>
);

const featuredWork = [
  {
    company: "Google",
    role: "Software Engineer",
    period: "2020—2023",
    technologies: ["Go", "Python", "TypeScript", "GCP"],
    title: "Turning research and complex systems into reliable products.",
    description:
      "Built a full-stack admin app for a DeepMind robotics team, productionized a research ML algorithm on Google Cloud, and drove data-quality work for Document AI—including a model-based re-labeling project that cut rework by roughly 10×.",
    metrics: [
      ["01", "Robotics admin tooling"],
      ["02", "ML on Google Cloud"],
      ["03", "Document AI quality"],
    ],
    href: "https://cloud.google.com/document-ai",
    linkLabel: "Explore Document AI",
    tone: "dark",
  },
  {
    company: "Coinbase",
    role: "Software Engineer",
    period: "2023—2025",
    technologies: ["Go", "MongoDB", "AWS"],
    title: "Financial infrastructure designed for real-world scale.",
    description:
      "Led architecture and backend work across high-traffic search, staking reports, billing, and security. The work improved query performance, enabled global scale, and supported a critical institutional business line.",
    metrics: [
      ["01", "High-traffic performance"],
      ["02", "Horizontal scaling"],
      ["03", "X.509 across 8 services"],
    ],
    href: "https://www.coinbase.com/prime",
    linkLabel: "Explore Coinbase Prime",
    tone: "pine",
  },
] as const;

const projects = [
  {
    name: "PhotoAnalytica",
    period: "2026-present",
    type: "Founder · Consumer Utility · AI",
    description:
      "A guided passport-photo product that uses LLMs for compliance insights and agentic operational workflows.",
    detail: "1,000+ passport photos processed",
    status: "Active",
    href: "https://photoanalytica.com",
  },
  {
    name: "Foundation",
    period: "2026-present",
    type: "Founder · Personal finance · macOS",
    description:
      "A local-first Mac app that brings assets, liabilities, allocation, and net worth into one calm, private view.",
    detail: "Local-first · Private by design",
    status: "Active",
    href: "https://foundation-beta-0.vercel.app/",
  },
  {
    name: "Baseline",
    period: "2023-2023",
    type: "Founder · Developer tools · AI",
    description:
      "An LLM-powered developer platform that stayed current as a codebase changed—helping teams debug issues, build features, and onboard engineers faster.",
    detail: "10+ teams onboarded",
    status: "Sunset",
    href: "https://github.com/Erick-Suarez/baseline",
  },
  {
    name: "PoolUp",
    period: "2019—2022",
    type: "Founder · Rideshare",
    description:
      "A long-distance ride-sharing platform for college communities. Led a team of 8+ backend and frontend engineers through product development and deployment.",
    detail: "$50K raised · 250+ rides",
    status: "Sunset",
    href: "https://www.instagram.com/poolupofficial/",
  },
] as const;

const ActiveIcon = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className="status-icon"
  >
    <circle cx="8" cy="8" r="3.2" fill="currentColor" />
    <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
  </svg>
);

const SunsetIcon = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="status-icon"
  >
    <path d="M2 13.5h12" />
    <path d="M4.5 13.5a3.5 3.5 0 0 1 7 0" />
    <path d="M8 2.5v3.5" />
    <path d="m4.8 5.5 1.8 1.8" />
    <path d="m11.2 5.5-1.8 1.8" />
  </svg>
);

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Erick Suarez, home">
          <span className="brand-mark" aria-hidden="true" />
          <span>Erick Suarez</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="https://github.com/erick-suarez" target="_blank" rel="noreferrer">
            GitHub <Arrow />
          </a>
          <a href="https://www.linkedin.com/in/erick-suarez" target="_blank" rel="noreferrer">
            LinkedIn <Arrow />
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-meta">
          <p>Software Engineer · Backend Systems</p>
          <p>37.7749° N · 122.4194° W</p>
        </div>
        <div className="orbit-marker" aria-hidden="true">
          <span className="orbit-outer" />
          <span className="orbit-inner" />
          <i />
          <p>EARTH / 01</p>
        </div>
        <h1>
          I build systems that scale
          <span>and products that matter.</span>
        </h1>
        <div className="hero-bottom">
          <p>
            I&apos;m Erick. I build backend systems and zero-to-one products.
            Previously built applications, improved ML data quality, and scaled infrastructure at Google and Coinbase. Currently
            engineering at Rillet.
          </p>
          <a className="underlined-link" href="#work">
            Explore my work <Arrow down />
          </a>
        </div>
      </section>

      <section className="section" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <p>01 / Experience</p>
          <h2 id="work-title">Work at scale</h2>
        </div>

        <div className="featured-grid">
          {featuredWork.map((work) => (
            <article className={`featured-card featured-${work.tone}`} key={work.company}>
              <div className="card-meta">
                <p>{work.company}</p>
                <p>{work.period}</p>
              </div>
              <div className="card-copy">
                <p className="role">{work.role}</p>
                <ul className="tech-stack" aria-label={`${work.company} technologies`}>
                  {work.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <h3>{work.title}</h3>
                <p className="description">{work.description}</p>
                <a className="card-link" href={work.href} target="_blank" rel="noreferrer">
                  {work.linkLabel} <Arrow />
                </a>
              </div>
              <dl className="metrics">
                {work.metrics.map(([value, label]) => (
                  <div key={label}>
                    <dt>{value}</dt>
                    <dd>{label}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <p>02 / Projects</p>
          <h2 id="projects-title">Things I&apos;ve built</h2>
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <article className="project-row" key={project.name}>
              <p className="project-index">0{index + 1}</p>
              <div className="project-title">
                <h3>{project.name}</h3>
                <p>{project.type}</p>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-end">
                <p>{project.detail}</p>
                <div className="project-lifecycle">
                  <p>{project.period}</p>
                  <span className={`status status-${project.status.toLowerCase()}`}>
                    {project.status === "Active" ? <ActiveIcon /> : <SunsetIcon />}
                    {project.status}
                  </span>
                </div>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    Visit <Arrow />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="about" aria-labelledby="about-title">
        <div className="section-heading">
          <p>03 / About</p>
          <h2 id="about-title">A little context</h2>
        </div>
        <div className="about-grid">
          <p className="about-lead">
            Ambitious about the future. Grounded in where I came from.
          </p>
          <div className="about-copy">
            <p>
              My background spans distributed backend systems, ML tooling,
              developer products, and startups. I&apos;m most useful where a messy,
              consequential problem needs both technical depth and clear product
              judgment. That desire to work on consequential problems is
              personal.
            </p>
            <p className="origin-note">
              My parents came to the United States from Latin America with very
              little. Their decision gave me opportunities they didn&apos;t have,
              and it left me with a simple perspective: building is a privilege,
              and I want to use it on things that matter.
            </p>
            <dl className="details">
              <div><dt>Currently</dt><dd>Software Engineer at Rillet</dd></div>
              <div><dt>Strengths</dt><dd>Backend systems, product engineering</dd></div>
              <div><dt>Education</dt><dd>B.S. Computer Science, UC Santa Barbara</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="contact" aria-labelledby="contact-title">
        <p>Have a hard problem worth solving?</p>
        <h2 id="contact-title">Let&apos;s talk.</h2>
        <div>
          <a className="underlined-link" href="https://www.linkedin.com/in/erick-suarez" target="_blank" rel="noreferrer">
            Connect on LinkedIn <Arrow />
          </a>
          <a href="https://github.com/erick-suarez" target="_blank" rel="noreferrer">
            Explore GitHub <Arrow />
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Erick Suarez</p>
        <p>Backend systems · Useful products</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
