const Arrow = ({ direction = "up" }: { direction?: "up" | "down" }) => (
  <span aria-hidden="true">{direction === "up" ? "↗" : "↓"}</span>
);

const projectDetails = [
  {
    number: "01",
    eyebrow: "Featured · 2026",
    title: "A clearer digital home.",
    description:
      "A focused portfolio that turns a professional timeline, point of view, and selected work into a story a hiring manager can scan in minutes.",
    tags: ["Product direction", "Design", "Frontend"],
    variant: "feature",
  },
  {
    number: "02",
    eyebrow: "Ongoing practice",
    title: "AI workflow lab",
    description:
      "Experiments in making ambitious work more legible and less repetitive—using AI as a collaborator without outsourcing judgment.",
    tags: ["AI", "Prototyping", "Systems"],
    variant: "lab",
  },
] as const;

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="mark" href="#top" aria-label="Erick Suarez, home">
          ES<span className="mark-dot">.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a
            className="nav-external"
            href="https://www.linkedin.com/in/erick-suarez"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <Arrow />
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-topline">
          <p className="eyebrow">
            <span className="status-dot" /> Software engineer · Product thinker
          </p>
          <p className="folio">Portfolio / 2026</p>
        </div>

        <h1>
          I build useful things
          <span>—and sweat the details.</span>
        </h1>

        <div className="hero-footer">
          <p>
            I&apos;m Erick, a builder focused on thoughtful digital products,
            clear systems, and technology that feels human.
          </p>
          <a className="text-link" href="#work">
            Selected work <Arrow direction="down" />
          </a>
        </div>
      </section>

      <section className="work section" id="work" aria-labelledby="work-title">
        <div className="section-label">
          <span>01</span>
          <h2 id="work-title">Selected work &amp; ongoing practice</h2>
          <p>Clarity first. Craft all the way through.</p>
        </div>

        <div className="projects">
          {projectDetails.map((project) => (
            <article className={`project project-${project.variant}`} key={project.number}>
              <div className="project-head">
                <span>{project.number} / 02</span>
                <span>{project.eyebrow}</span>
              </div>

              {project.variant === "feature" ? (
                <div className="portfolio-window" aria-hidden="true">
                  <div className="window-bar">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="window-body">
                    <p>ERICK SUAREZ</p>
                    <strong>USEFUL THINGS.</strong>
                    <i>DETAILS.</i>
                    <div className="window-rule" />
                  </div>
                </div>
              ) : (
                <div className="lab-visual" aria-hidden="true">
                  <span className="lab-ring ring-one" />
                  <span className="lab-ring ring-two" />
                  <span className="lab-ring ring-three" />
                  <i>HUMAN</i>
                  <b>+</b>
                  <em>AI</em>
                </div>
              )}

              <div className="project-copy">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul aria-label="Project disciplines">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <aside className="work-note">
          <p>
            More case studies are being shaped for public release. In the
            meantime, LinkedIn has the full professional timeline.
          </p>
          <a
            className="text-link"
            href="https://www.linkedin.com/in/erick-suarez"
            target="_blank"
            rel="noreferrer"
          >
            Full experience <Arrow />
          </a>
        </aside>
      </section>

      <section className="approach section" aria-labelledby="approach-title">
        <div className="section-label">
          <span>02</span>
          <h2 id="approach-title">How I work</h2>
          <p>Good work is a team sport.</p>
        </div>

        <div className="approach-intro">
          <h3>
            The best work feels obvious
            <span>after the hard thinking.</span>
          </h3>
          <p>
            I like the part where a fuzzy problem becomes a clear system. I
            move between product questions, interface details, and
            implementation—keeping the whole experience in view.
          </p>
        </div>

        <ol className="principles">
          <li>
            <span>01</span>
            <h4>Start with the why</h4>
            <p>Understand the real problem before getting attached to a solution.</p>
          </li>
          <li>
            <span>02</span>
            <h4>Make it legible</h4>
            <p>Clear thinking, clear communication, and interfaces that explain themselves.</p>
          </li>
          <li>
            <span>03</span>
            <h4>Care past “done”</h4>
            <p>Details are part of the function. Polish is how trust becomes visible.</p>
          </li>
        </ol>
      </section>

      <section className="about section" id="about" aria-labelledby="about-title">
        <div className="section-label light-label">
          <span>03</span>
          <h2 id="about-title">A little about me</h2>
          <p>Builder by default. Curious by nature.</p>
        </div>

        <div className="about-grid">
          <div className="about-statement">
            <p>
              I&apos;m most at home where engineering, product, and craft overlap.
            </p>
            <div className="about-stamp" aria-hidden="true">
              <span>ES</span>
            </div>
          </div>
          <div className="about-copy">
            <p>
              I care about building the right thing, building it well, and
              making the process feel calm for the people around me. The tools
              can change. The standard doesn&apos;t.
            </p>

            <dl>
              <div>
                <dt>Current focus</dt>
                <dd>Product engineering</dd>
              </div>
              <div>
                <dt>Working style</dt>
                <dd>Calm, collaborative, direct</dd>
              </div>
              <div>
                <dt>Optimizes for</dt>
                <dd>Clarity, momentum, craft</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="contact" aria-labelledby="contact-title">
        <p className="eyebrow">Let&apos;s make something useful</p>
        <h2 id="contact-title">
          Have a hard problem
          <span>worth making simple?</span>
        </h2>
        <a
          className="contact-link"
          href="https://www.linkedin.com/in/erick-suarez"
          target="_blank"
          rel="noreferrer"
        >
          Start a conversation <Arrow />
        </a>
      </section>

      <footer>
        <p>© 2026 Erick Suarez</p>
        <p>Designed with intention. Built with care.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
