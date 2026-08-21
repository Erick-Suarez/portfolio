const Arrow = ({ down = false }: { down?: boolean }) => (
  <span aria-hidden="true">{down ? "↓" : "↗"}</span>
);

const featuredWork = [
  {
    company: "Google",
    role: "Software Engineer",
    period: "2020—2023",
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
    name: "Baseline",
    period: "2023",
    type: "Developer tools · AI",
    description:
      "A personalized ChatGPT for codebases that stay current as the code changes. Differential ingestion and asynchronous computation made embedding updates roughly 10× faster.",
    detail: "~10× faster ingestion",
    href: null,
  },
  {
    name: "PoolUp",
    period: "2019—2022",
    type: "Co-founder · Mobility",
    description:
      "A ride-sharing platform taken from idea through deployment. Led the engineering team, secured $50,000 in venture funding, and grew the service to more than 250 completed rides.",
    detail: "$50K raised · 250+ rides",
    href: null,
  },
  {
    name: "PhotoAnalytica",
    period: "2026—Present",
    type: "Founder project · AI",
    description:
      "A guided passport-photo product using LLMs for compliance insights and agentic workflows to reduce operational friction for travelers and passport acceptance facilities.",
    detail: "B2C + B2B",
    href: "https://photoanalytica.com",
  },
] as const;

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Erick Suarez, home">
          Erick Suarez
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
            I&apos;m Erick—a software engineer by trade and a builder at heart.
            I&apos;ve built backend systems at Rillet, Google, and Coinbase, and
            brought products from zero to real-world use.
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
                <p>{project.period}</p>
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
              <div><dt>Languages</dt><dd>Go, Python, TypeScript</dd></div>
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
