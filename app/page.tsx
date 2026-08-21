const Arrow = ({ direction = "up" }: { direction?: "up" | "down" }) => (
  <span aria-hidden="true">{direction === "up" ? "↗" : "↓"}</span>
);

const projects = [
  {
    number: "01",
    company: "PhotoAnalytica",
    period: "2026—Present",
    title: "Making passport compliance less painful.",
    description:
      "Building a guided passport-photo product that uses LLMs for compliance insights and agentic workflows for back-office operations—serving both individual travelers and passport acceptance facilities.",
    tags: ["LLMs", "Agentic workflows", "B2C + B2B", "Product"],
    variant: "photo",
    href: "https://photoanalytica.com",
  },
  {
    number: "02",
    company: "Baseline",
    period: "2023",
    title: "A personalized ChatGPT for a changing codebase.",
    description:
      "Built a developer platform for codebase questions. Improved repository embedding creation and updates by roughly 10× through differential ingestion, asynchronous computation, and flexible file filtering.",
    tags: ["AI", "Embeddings", "Developer tools", "Product"],
    variant: "baseline",
    href: null,
  },
  {
    number: "03",
    company: "Coinbase + Google",
    period: "2020—2025",
    title: "Scaling systems where reliability is the product.",
    description:
      "Led high-traffic architecture at Coinbase—including a search migration with up to 10× faster queries—and built ML evaluation workflows at Google that cut re-labeling time by roughly 10× and production issues by 10×.",
    tags: ["Go", "Python", "MongoDB", "Distributed systems"],
    variant: "systems",
    href: null,
  },
] as const;

const experience = [
  {
    company: "Rillet",
    role: "Software Engineer",
    period: "Aug 2026 — Present",
    focus: "Backend software engineering · Current role",
  },
  {
    company: "Coinbase",
    role: "Software Engineer",
    period: "Sep 2023 — Sep 2025",
    focus: "High-scale backend systems · Staking · Billing · Reliability",
  },
  {
    company: "Google",
    role: "Software Engineer",
    period: "Oct 2020 — Jan 2023",
    focus: "Document AI · ML evaluation · Developer tooling · Robotics",
  },
  {
    company: "PoolUp",
    role: "Co-Founder",
    period: "Jun 2019 — Dec 2022",
    focus: "Product development · Team leadership · Fundraising",
  },
] as const;

function ProjectVisual({ variant }: { variant: (typeof projects)[number]["variant"] }) {
  if (variant === "photo") {
    return (
      <div className="passport-visual" aria-hidden="true">
        <div className="passport-frame">
          <span className="corner corner-tl" /><span className="corner corner-tr" />
          <span className="corner corner-bl" /><span className="corner corner-br" />
          <div className="portrait-shape"><i /></div>
          <p>COMPLIANCE CHECK</p>
          <strong>PASS</strong>
        </div>
        <div className="agent-chip">LLM INSIGHTS</div>
        <div className="facility-chip">B2C <span>+</span> B2B</div>
      </div>
    );
  }

  if (variant === "baseline") {
    return (
      <div className="baseline-visual" aria-hidden="true">
        <div className="repo-card">
          <p>REPOSITORY / Δ</p>
          <span /><span /><span /><span /><span />
        </div>
        <div className="baseline-metric"><strong>~10×</strong><small>faster ingestion</small></div>
        <div className="chat-chip">ASK → ANSWER</div>
      </div>
    );
  }

  return (
    <div className="scale-visual" aria-hidden="true">
      <div className="scale-line line-a"><span /><span /><span /><span /></div>
      <div className="scale-line line-b"><span /><span /><span /></div>
      <div className="metric metric-a"><strong>10×</strong><small>query speed</small></div>
      <div className="metric metric-b"><strong>10×</strong><small>fewer issues</small></div>
      <div className="metric metric-c"><strong>~10×</strong><small>re-labeling</small></div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="mark" href="#top" aria-label="Erick Suarez, home">
          ES<span className="mark-dot">.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a className="nav-external nav-github" href="https://github.com/erick-suarez" target="_blank" rel="noreferrer">
            GitHub <Arrow />
          </a>
          <a className="nav-external" href="https://www.linkedin.com/in/erick-suarez" target="_blank" rel="noreferrer">
            LinkedIn <Arrow />
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-topline">
          <p className="eyebrow"><span className="status-dot" /> Builder · Backend software engineer</p>
          <p className="folio">Portfolio / 2026</p>
        </div>

        <h1>
          I build useful things
          <span>—and scale what matters.</span>
        </h1>

        <div className="hero-footer">
          <p>
            I&apos;m Erick—a backend-focused software engineer at Rillet. I&apos;ve
            scaled financial systems at Coinbase, built ML infrastructure at
            Google, and taken products from idea to venture-backed reality.
          </p>
          <a className="text-link" href="#work">Selected work <Arrow direction="down" /></a>
        </div>
      </section>

      <section className="work section" id="work" aria-labelledby="work-title">
        <div className="section-label">
          <span>01</span>
          <h2 id="work-title">Selected impact</h2>
          <p>Real systems. Measurable outcomes.</p>
        </div>

        <div className="projects">
          {projects.map((project) => (
            <article className={`project project-${project.variant}`} key={project.number}>
              <div className="project-head">
                <span>{project.number} / 03</span>
                <span>{project.company}</span>
                <span>{project.period}</span>
              </div>
              <ProjectVisual variant={project.variant} />
              <div className="project-copy">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul aria-label="Technologies and disciplines">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                {project.href ? (
                  <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                    Visit project <Arrow />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience section" id="experience" aria-labelledby="experience-title">
        <div className="section-label">
          <span>02</span>
          <h2 id="experience-title">Experience</h2>
          <p>From infrastructure to product.</p>
        </div>

        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-row" key={item.company}>
              <span className="experience-index">0{index + 1}</span>
              <div>
                <h3>{item.company}</h3>
                <p>{item.role}</p>
              </div>
              <p className="experience-focus">{item.focus}</p>
              <time>{item.period}</time>
            </article>
          ))}
        </div>
      </section>

      <section className="approach section" aria-labelledby="approach-title">
        <div className="section-label">
          <span>03</span>
          <h2 id="approach-title">How I work</h2>
          <p>Good work is a team sport.</p>
        </div>

        <div className="approach-intro">
          <h3>The best work feels obvious<span>after the hard thinking.</span></h3>
          <p>
            I like the part where a fuzzy problem becomes a clear system—from
            database architecture and migrations to the product experience on
            the other side. I keep the whole system in view.
          </p>
        </div>

        <ol className="principles">
          <li><span>01</span><h4>Start with the why</h4><p>Understand the real problem before getting attached to a solution.</p></li>
          <li><span>02</span><h4>Design for scale</h4><p>Build for today without closing off the system tomorrow will need.</p></li>
          <li><span>03</span><h4>Care past “done”</h4><p>Reliability, clarity, and polish are all different ways of earning trust.</p></li>
        </ol>
      </section>

      <section className="about section" id="about" aria-labelledby="about-title">
        <div className="section-label light-label">
          <span>04</span>
          <h2 id="about-title">A little about me</h2>
          <p>Builder by default. Curious by nature.</p>
        </div>

        <div className="about-grid">
          <div className="about-statement">
          <p>I&apos;m most at home turning consequential problems into systems people can trust.</p>
            <div className="about-stamp" aria-hidden="true"><span>ES</span></div>
          </div>
          <div className="about-copy">
            <p>
              My background spans distributed backend systems, ML tooling,
              product work, and building startups across teams of very different
              sizes. I want that experience to compound toward missions with a
              lasting, positive impact.
            </p>
            <dl>
              <div><dt>Based in</dt><dd>San Francisco Bay Area</dd></div>
              <div><dt>Core strengths</dt><dd>Systems, backend, product engineering</dd></div>
              <div><dt>Languages</dt><dd>Go, Python, TypeScript</dd></div>
              <div><dt>Education</dt><dd>B.S. Computer Science · UC Santa Barbara</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="contact" aria-labelledby="contact-title">
        <p className="eyebrow">Let&apos;s make something useful</p>
        <h2 id="contact-title">Have a hard problem<span>worth making simple?</span></h2>
        <div className="contact-actions">
          <a className="contact-link" href="https://www.linkedin.com/in/erick-suarez" target="_blank" rel="noreferrer">
            Start a conversation <Arrow />
          </a>
          <a className="secondary-link" href="https://github.com/erick-suarez" target="_blank" rel="noreferrer">
            Explore GitHub <Arrow />
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Erick Suarez</p>
        <p>Designed with intention. Built with care.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
