import SatelliteMotion from "./SatelliteMotion";

function Orbit({step}: {step: number}) {
  return (
    <svg className="orbit" viewBox="0 0 112 64" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="56" cy="32" r="19" opacity=".65"/>
      <g transform="rotate(-22 56 32)">
        <ellipse data-track="" cx="56" cy="32" rx="53" ry="12" opacity=".55"/>
        <g data-phase={step / 4} transform={`translate(${56+53*Math.cos(step*1.57)} ${32+12*Math.sin(step*1.57)})`}>
          <circle r="3.6" fill="var(--satellite, #b84e2b)" stroke="none"/>
        </g>
      </g>
    </svg>
  )
}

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
      <SatelliteMotion />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Erick Suarez, home">
          <span className="brand-mark" aria-hidden="true" />
          <span>Erick Suarez</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Experience</a>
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
          <p>Software Engineer · AI Infrastructure & Backend Systems</p>
        </div>
        <figure className="earth">
          <svg viewBox="0 0 360 312" aria-hidden="true" fill="none" stroke="currentColor">
            <path d="M12 156H348M180 4V308" opacity=".36" strokeDasharray="3 5"/>
            <circle cx="180" cy="156" r="136" opacity=".35"/>
            {Array.from({length:60},(_,i) => (
              <path key={i} d={i%5 ? "M180 20v3" : "M180 20v8"} transform={`rotate(${i*6} 180 156)`} opacity=".55"/>
            ))}
            <g transform="translate(180 156) rotate(23.4)">
              <circle r="93" fill="#e5e9dd"/>
              <g opacity=".52" strokeWidth=".8">
                {[24,47,66,81,90].map(r=><ellipse key={r} rx={r} ry="93"/>)}
                {[-90,-81,-66,-47,-24,0,24,47,66,81,90].map(y=>{
                  const x=Math.sqrt(93**2-y**2)
                  return <path key={y} d={`M${-x} ${y}H${x}`}/>
                })}
                <path d="M0 -110V110"/>
              </g>
            </g>
            <ellipse data-track="" cx="180" cy="156" rx="180" ry="39" transform="rotate(-28 180 156)" strokeWidth="1.2"/>
            <g transform="rotate(-28 180 156)">
              <g data-phase="0.968" transform="translate(341 139)">
                <circle r="6" fill="#b84e2b" stroke="var(--paper)" strokeWidth="2"/>
              </g>
            </g>
          </svg>
          <figcaption><strong>Earth / 01</strong><span>37.7749° N · 122.4194° W</span></figcaption>
        </figure>
        <h1>
          I build infrastructure for AI
          <span>and products from scratch.</span>
        </h1>
        <div className="hero-bottom">
          <p>
            I&apos;m Erick, a software engineer in San Francisco. I build Rillet’s internal agent platform. Before that, I worked on ML tools at Google and financial infrastructure at Coinbase.
          </p>
          <a className="underlined-link" href="#work">
            Explore my work <Arrow down />
          </a>
        </div>
      </section>

      <section className="section" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <p aria-hidden="true">01</p>
          <h2 id="work-title">Experience</h2>
          <Orbit step={0} />
        </div>

        <article className="rillet">
          <header><strong>Rillet</strong><span>Software Engineer · Agent Platform</span><small>Current</small></header>
          <ul className="tech-stack" aria-label="Rillet technologies">
            <li>AWS</li>
            <li>TypeScript</li>
            <li>Go</li>
          </ul>
          <div className="story">
            <div>
              <h3>Bringing agents onto one platform.</h3>
              <p>I defined the technical direction and built Rillet’s internal agent platform. I brought the teams behind conversational AI and agent-driven development together around a shared architecture. That simplified the infrastructure and gave teams a way to create and run their own agents.</p>
            </div>
            <aside aria-label="Platform capabilities">
              <div><b>Agent infrastructure</b>Agent Gateway controls which tools agents can use and when they need human approval.</div>
              <div><b>Orchestration</b>Teams can trigger workflows from events and test changes alongside live processes.</div>
              <div><b>Applied AI</b>I build and operate production agents for engineering, QA, and customer support.</div>
              <div><b>Memory</b>People can review and edit what agents remember between runs.</div>
            </aside>
          </div>
          <details>
            <summary>Read the engineering case study</summary>
            <div className="chapters">
              {[
                ["Finding common ground", "Rillet had two independent products. One let people ask questions in chat. The other let engineers collaborate with agents to ship features. I worked with both teams to agree on what the products should share and how we could build it together."],
                ["Building a shared platform", "Some agents already existed, but running a new one often meant keeping a laptop online or asking an engineer to wire it up. I built a common platform where teams could create and manage agents, with less infrastructure to maintain."],
                ["Connecting tools and workflows", "I took Agent Gateway from experiment to production so agents could use internal tools under a common set of permissions. I also built a durable workflow engine with versioned plans, event triggers, and a shadow mode for testing changes safely."],
                ["Running agents in production", "I built new agents and maintained existing ones across engineering, QA, and support. For support triage, I ran an agent alongside the existing rules and compared its decisions with theirs before switching over. For QA, an agent tests changes in preview environments and posts screenshots with its findings."],
                ["Giving people control over memory", "I built storage and tools that let agents pick up where an earlier run left off. People can inspect and edit what their agent remembers before it starts another session."],
                ["Making idle time cheaper", "I set idle limits, reduced the size of agent environments and automated cleanup. In one month, weekly cloud spend for agent preview environments fell by about 75%."]
              ].map(([title, body], i) => (
                <section key={title}><small>0{i + 1}</small><h4>{title}</h4><p>{body}</p></section>
              ))}
            </div>
          </details>
        </article>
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
          <p aria-hidden="true">02</p>
          <h2 id="projects-title">Personal projects</h2>
          <Orbit step={1} />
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
          <p aria-hidden="true">03</p>
          <h2 id="about-title">About me</h2>
          <Orbit step={2} />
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
              <div><dt>Strengths</dt><dd>AI infrastructure, backend systems, product engineering</dd></div>
              <div><dt>Education</dt><dd>B.S. Computer Science, UC Santa Barbara</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="contact" aria-labelledby="contact-title">
        <Orbit step={3} />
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
        <p>Earth / 01 · San Francisco</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}

