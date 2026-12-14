import { useState } from "react";

/**
 * Case study page for the Ionstack Digital project.
 * Built entirely from the design-system classes already defined in your
 * global stylesheet (page-hero, badge, glass-btn, bento, exp-card,
 * project-card, timeline, journey-row, cta-block, etc.) — no new CSS
 * dependency beyond the small ".shot-frame" placeholder rule added at the
 * bottom of this file's companion styles (see note at the very end).
 *
 * Drop this in as e.g. src/pages/CaseStudyIonstack.jsx and route to it
 * the same way your other case-study / project pages are routed.
 *
 * Replace the `img: null` placeholders in SCREENSHOTS with real paths
 * (e.g. "/images/projects/ionstack/homepage.png") as soon as you have
 * the actual screenshots — the placeholder frame will automatically be
 * swapped for a real <img> once `img` is set.
 */

const TECH_STACK = [
  {
    name: "React.js",
    desc: "Component-based UI, built for a scalable, reusable front-end architecture.",
  },
  {
    name: "Vite",
    desc: "Development and build tooling for a fast dev environment and lean production builds.",
  },
  {
    name: "Tailwind CSS",
    desc: "Utility-driven design system for responsive layouts, spacing, and typography.",
  },
  {
    name: "JavaScript",
    desc: "Interactive functionality and dynamic UI behavior across the site.",
  },
  {
    name: "HTML5 & CSS3",
    desc: "Semantic structure and responsive styling across breakpoints.",
  },
  {
    name: "Git & GitHub",
    desc: "Version control and project organization throughout development.",
  },
];

const FEATURES = [
  {
    title: "Modern & responsive design",
    body: "A clean, consistent layout that adapts across desktop, tablet, and mobile.",
  },
  {
    title: "Conversion-focused UX",
    body: "The structure follows the visitor's journey, with CTAs placed to move visitors toward contact.",
  },
  {
    title: "Service showcase",
    body: "Business sites, landing pages, redesigns, Shopify builds, and ongoing maintenance, clearly presented.",
  },
  {
    title: "Project portfolio",
    body: "A dedicated showcase of prior work, so visitors can quickly gauge capability and style.",
  },
  {
    title: "Smooth animation",
    body: "Subtle, purposeful motion that supports the experience rather than competing with it.",
  },
  {
    title: "Mobile-first build",
    body: "Navigation, layout, and interaction were designed for small screens first, not adapted after.",
  },
  {
    title: "Clear navigation",
    body: "A simple structure gets visitors to services, projects, about, and contact with no friction.",
  },
];

const RESPONSIBILITIES = [
  "Planned the overall site structure and user experience.",
  "Designed and implemented responsive layouts.",
  "Built reusable React.js components.",
  "Developed interactive UI elements and animations.",
  "Implemented responsive design with Tailwind CSS.",
  "Structured the site for usability and clear navigation.",
  "Integrated the project and service sections.",
  "Optimized the front end across screen sizes.",
  "Managed the codebase with Git and GitHub.",
  "Deployed and maintained the production environment.",
];

const SCREENSHOTS = [
  {
    label: "Homepage",
    desc: "Introduces Ionstack Digital, states the value proposition, and guides visitors toward services and contact.",
    img: "../public/projects/ionstack/home.png",
  },
  {
    label: "Services",
    desc: "Presents the agency's web development offerings in a clear, structured format.",
    img: "../public/projects/ionstack/services.png",
  },
  {
    label: "Why choose Us",
    desc: "Highlights the reason that why choosing ionstack be a good initiative.",
    img: "../public/projects/ionstack/advantage.png",
  },
  {
    label: "Loader",
    desc: "A smooth loader to keep user engaged while reloading.",
    img: "../public/projects/ionstack/loader.png",
  },
  {
    label: "Contact",
    desc: "A clear path for potential clients to get in touch and discuss requirements.",
    img: "../public/projects/ionstack/contact.png",
  },
];

const CHALLENGES = [
  {
    date: "01",
    title: "Building a professional agency presence",
    body: "A clean visual hierarchy, modern UI components, and structured service sections were used to establish credibility and communicate value clearly.",
  },
  {
    date: "02",
    title: "Balancing visual design with usability",
    body: "Interactive elements and animation were applied selectively, keeping navigation clear and content readable rather than overloading the page.",
  },
  {
    date: "03",
    title: "Responsive design across devices",
    body: "Tailwind CSS handled layout and component behavior across desktop, tablet, and mobile with consistent results.",
  },
  {
    date: "04",
    title: "A scalable front-end structure",
    body: "A component-based React.js architecture keeps new services and portfolio entries easy to add without reworking the base.",
  },
  {
    date: "05",
    title: "A conversion-focused user journey",
    body: "Structured content, service-first messaging, and strategically placed CTAs move visitors from browsing to reaching out.",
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

export default function IonstackCaseStudy() {
  const [activeShot, setActiveShot] = useState(0);

  return (
    <main>
      {/* ---------- Hero ---------- */}
      <section className="wrap page-hero">
        <div className="eyebrow">Case Study</div>
        <h1>
          Ionstack System — Corporate Software Company Website
        </h1>
        <p>
          A modern, responsive, conversion-focused website built to give a
          web development agency serving businesses in Pakistan a credible
          digital presence, one that turns visitors into client
          conversations.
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
            <h2>Establishing a real digital presence</h2>
          </div>
          <div className="intro-grid">
            <div>
              <p>
                Ionstack Digital needed a website that could represent the
                brand and communicate its web development services clearly
                to potential clients. The build combines a modern interface,
                responsive layouts, and a structured user experience, aimed
                squarely at building trust and prompting action.
              </p>
              <p>
                The result showcases the agency's <b>core services</b>,{" "}
                <b>development capabilities</b>, and{" "}
                <b>selected projects</b>, while keeping a consistent, modern
                visual identity throughout.
              </p>
            </div>
            <ul className="intro-list">
              <li><span className="dot" />Establish credibility and trust with potential clients</li>
              <li><span className="dot" />Clearly communicate web development services</li>
              <li><span className="dot" />Present prior work in a professional portfolio format</li>
              <li><span className="dot" />Deliver a smooth, engaging experience across devices</li>
              <li><span className="dot" />Use clear CTAs to encourage inquiries</li>
              <li><span className="dot" />Build a scalable foundation for future services and content</li>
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
            <h2>End-to-end development</h2>
          </div>
          <div className="exp-card" style={{ maxWidth: "760px" }}>
            <h3>Ionstack Digital</h3>
            <div className="exp-role">Front-end Developer — Full build &amp; deployment</div>
            <ul className="responsibilities">
              {RESPONSIBILITIES.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="exp-outcomes">
              <div className="label">Scope</div>
              <p style={{ fontSize: "14px", color: "var(--text-dim)" }}>
                Covered both the technical build and the strategic calls
                around structure, content presentation, UX, and
                conversion-focused design.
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
            {SCREENSHOTS.map((s, i) => (
              <div
                className="project-card"
                key={s.label}
                onMouseEnter={() => setActiveShot(i)}
              >
                <div className="project-thumb">
                  {s.img ? (
                    <img src={s.img} alt={s.label} />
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
            <h2>A modern, professional presence</h2>
            <p>
              The finished site gives Ionstack Digital a modern, responsive,
              conversion-focused presence, combining reusable React.js
              components, Tailwind-driven responsive design, and a
              user-focused structure to communicate services and
              capability clearly. It also stands as practical proof of
              front-end development, responsive UI design, and
              conversion-focused site structure.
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