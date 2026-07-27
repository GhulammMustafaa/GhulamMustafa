/**
 * Case study page for the Creovate project.
 * Built from the same global design-system classes used across the site
 * (page-hero, badge, glass-btn, bento, journey-row, exp-card,
 * project-card, timeline, cta-block) — no new CSS dependency beyond the
 * small inline placeholder frame used for screenshots below.
 *
 * Drop this in as e.g. src/pages/CaseStudyCreovate.jsx and route to it
 * the same way as your other case-study pages.
 *
 * Replace the `img: null` placeholders in SCREENSHOTS with real paths
 * once you have the actual screenshots — the placeholder frame swaps
 * automatically for a real <img> once `img` is set.
 */

const TECH_STACK = [

  {
    name: "JavaScript",
    desc: "Interactive functionality and dynamic behavior throughout the site.",
  },
  {
    name: "HTML5 & CSS3",
    desc: "Structure and responsive visual styling across the site.",
  },
  {
    name: "Git & GitHub",
    desc: "Version control and project management during development.",
  },
];

const FEATURES = [
  {
    title: "Modern agency design",
    body: "A clear visual hierarchy and structured sections give the agency a professional, memorable identity.",
  },
  {
    title: "Responsive design",
    body: "A consistent browsing experience across desktop, tablet, and mobile.",
  },
  {
    title: "Services showcase",
    body: "A dedicated section communicates the agency's capabilities clearly.",
  },
  {
    title: "Project portfolio",
    body: "Selected projects are presented to demonstrate work and technical capability.",
  },
  {
    title: "Conversion-focused structure",
    body: "The site is built around the visitor journey, with CTAs that move people toward a conversation.",
  },
  {
    title: "Interactive interface",
    body: "Subtle animation and interactive elements add engagement without sacrificing a clean, professional feel.",
  },
  {
    title: "Clear navigation",
    body: "A simple structure gets visitors to services, projects, about, and contact quickly.",
  },
];

const RESPONSIBILITIES = [
  "Planned the website structure and user experience.",
  "Developed responsive website layouts.",
  "Built reusable React.js components.",
  "Implemented modern UI elements and interactions.",
  "Created responsive designs using Tailwind CSS.",
  "Structured the services and portfolio sections.",
  "Implemented clear calls-to-action.",
  "Managed the project's source code using Git and GitHub.",
  "Tested the website across different screen sizes.",
  "Optimized the overall user experience and visual presentation.",
];

const SCREENSHOTS = [
  {
    label: "Homepage",
    desc: "Introduces Creovate and establishes the agency's visual identity while guiding visitors toward services and portfolio.",
    img: "../public/projects/creovate/hero.png",
  },
  {
    label: "Services",
    desc: "Presents the agency's capabilities in a structured, easy-to-understand format.",
    img: "../public/projects/creovate/services.png",
  },
  {
    label: "Chatbot",
    desc: "Integrated ai chatbot which tells services,pricing.",
    img: "../public/projects/creovate/chatbot.png",
  },
  {
    label: "Contact",
    desc: "A clear path to start a conversation and discuss potential projects.",
    img: "../public/projects/creovate/contact.png",
  },
];

const CHALLENGES = [
  {
    date: "01",
    title: "Establishing a new agency's digital identity",
    body: "A modern visual direction, consistent design language, and structured content hierarchy shaped a cohesive, professional presence from the ground up.",
  },
  {
    date: "02",
    title: "Communicating multiple services clearly",
    body: "Services were grouped into clear sections with concise descriptions, so visitors can quickly find what's relevant.",
  },
  {
    date: "03",
    title: "Balancing visual design with usability",
    body: "Clear hierarchy, consistent spacing, intuitive navigation, and purposeful animation keep the site modern without sacrificing usability.",
  },
  {
    date: "04",
    title: "Creating a responsive experience",
    body: "Responsive design principles were applied throughout, so layouts and components adapt across desktop, tablet, and mobile.",
  },
  {
    date: "05",
    title: "Building a scalable structure",
    body: "A reusable component-based structure in React.js makes it easier to add future portfolio projects and service updates.",
  },
];

function ShotFrame({ label }) {
  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "16/9",
        borderRadius: "18px",
        marginBottom: "1rem",
        border: "1px dashed var(--line-strong)",
        background: "rgba(255,255,255,0.02)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
        color: "var(--text-faint)",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
      }}
    >
      {label} — image pending
    </div>
  );
}

export default function CreovateCaseStudy() {
  return (
    <main>
      {/* ---------- Hero ---------- */}
      <section className="wrap page-hero">
        <div className="eyebrow">Case Study</div>
        <h1>Creovate — Digital Agency Website</h1>
        <p>
          A modern digital agency website concept built to give a growing
          digital services brand a professional online presence, one that
          presents services, portfolio, and identity in a single cohesive
          experience.
        </p>
        <div className="hero-actions" style={{ marginTop: "28px" }}>
          <a href="#contact" className="glass-btn">Start a project</a>
          <a href="#projects" className="glass-btn ghost">See more work</a>
          <a href="/projects" className="glass-btn ghost">Go back</a>
        </div>
        <div className="chip-group" style={{ marginTop: "8px" }}>
          {TECH_STACK.map((t) => (
            <span className="badge" key={t.name}>{t.name}</span>
          ))}
        </div>
      </section>

      {/* ---------- Overview ---------- */}
      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Overview</div>
            <h2>A first impression built to last</h2>
          </div>
          <div className="intro-grid">
            <div>
              <p>
                Creovate needed a digital presence that could establish
                credibility for a new agency from the ground up. The site
                combines a modern visual identity with a structured user
                experience, so potential clients can learn about the agency,
                explore its services, view selected projects, and reach out,
                all without friction.
              </p>
              <p>
                The build balances <b>visual design</b>,{" "}
                <b>usability</b>, and <b>clear communication</b>, aimed at
                making a strong first impression for a growing brand.
              </p>
            </div>
            <ul className="intro-list">
              <li><span className="dot" />Present the agency in a professional, trustworthy way</li>
              <li><span className="dot" />Clearly communicate the services on offer</li>
              <li><span className="dot" />Showcase prior projects and development capability</li>
              <li><span className="dot" />Deliver a modern, responsive experience</li>
              <li><span className="dot" />Make it easy to explore the agency and get in touch</li>
              <li><span className="dot" />Build a scalable foundation for future content and portfolio work</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Key Features ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Key Features</div>
            <h2>What the site does</h2>
            <p>Seven areas the build focused on, from first impression to final click.</p>
          </div>
          <div className="bento">
            {FEATURES.map((f, i) => (
              <div className="bento-card" key={f.title}>
                <h3>
                  <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                  {f.title}
                </h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Tech Stack ---------- */}
      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Stack</div>
            <h2>Built with</h2>
          </div>
          <div className="journey-row">
            {TECH_STACK.map((t) => (
              <div className="journey-step" key={t.name}>
                <div className="stage">{t.name}</div>
                <p style={{ fontSize: "13.5px", color: "var(--text-dim)" }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- My Role ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">My Role</div>
            <h2>Design &amp; development</h2>
          </div>
          <div className="exp-card" style={{ maxWidth: "760px" }}>
            <h3>Creovate</h3>
            <div className="exp-role">Front-end Developer &amp; Designer — Full build</div>
            <ul className="responsibilities">
              {RESPONSIBILITIES.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="exp-outcomes">
              <div className="label">Scope</div>
              <p style={{ fontSize: "14px", color: "var(--text-dim)" }}>
                Covered design and front-end development end to end — from
                structure and UI to responsive implementation and
                conversion-focused calls-to-action.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Screenshots ---------- */}
      <section className="section tight" id="projects">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Screenshots</div>
            <h2>Section by section</h2>
          </div>
          <div className="project-grid">
            {SCREENSHOTS.map((s) => (
              <div className="project-card" key={s.label}>
                <div className="project-thumb">
                  {s.img ? (
                    <img
                      src={s.img}
                      alt={s.label}
                      style={{ objectPosition: "top center" }}
                    />
                  ) : (
                    <ShotFrame label={s.label} />
                  )}
                </div>
                <div className="project-body">
                  <h3>{s.label}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Challenges & Solutions ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Challenges &amp; Solutions</div>
            <h2>Where the build got hard</h2>
          </div>
          <div className="timeline">
            {CHALLENGES.map((c, i) => (
              <div className="timeline-item" key={c.title}>
                <div className="timeline-date">{c.date}</div>
                <div className="timeline-rail">
                  <div className="timeline-dot" />
                  {i < CHALLENGES.length - 1 && <div className="timeline-line" />}
                </div>
                <div className="timeline-content">
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Outcome ---------- */}
      <section className="section tight">
        <div className="wrap">
          <div className="section-head" style={{ maxWidth: "700px" }}>
            <div className="section-tag">Outcome</div>
            <h2>A modern, cohesive agency presence</h2>
            <p>
              The finished site gives Creovate a modern, responsive presence
              that communicates its services effectively, built on
              component-based React.js architecture, Tailwind-driven
              responsive design, and a conversion-focused structure. It
              stands as practical proof of front-end development, UI/UX
              design, and agency-focused website structure.
            </p>
            <p style={{ marginTop: "14px" }}>
              Creovate was an earlier agency concept that later evolved into
              Ionstack Digital, with this project serving as an early
              foundation for exploring agency branding, digital services,
              and modern web development.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="section" id="contact">
        <div className="wrap">
          <div className="cta-block">
            <h2>Want a site like this for your business?</h2>
            <p>Let's talk about what a modern, conversion-focused website could do for you.</p>
            <div className="cta-actions">
              <a href="/contact" className="glass-btn">Start the conversation</a>
              <a href="/projects" className="glass-btn ghost">View more projects</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}