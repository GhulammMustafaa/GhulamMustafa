import { useState } from "react";

/**
 * Case study page for the Resume Crafter project.
 * Built from the same global design-system classes used across the site
 * (page-hero, badge, glass-btn, bento, journey-row, exp-card,
 * project-card, timeline, cta-block) — no new CSS dependency beyond the
 * small inline placeholder frame used for screenshots below.
 *
 * Drop this in as e.g. src/pages/CaseStudyResumeCrafter.jsx and route to
 * it the same way as your other case-study pages.
 *
 * Replace the `img: null` placeholders in SCREENSHOTS with real paths
 * once you have the actual screenshots — the placeholder frame swaps
 * automatically for a real <img> once `img` is set.
 */

const TECH_STACK = [
  {
    name: "PHP",
    desc: "Server-side logic — form processing, application flow, and dynamic content.",
  },
  {
    name: "MySQL",
    desc: "Relational database for storing and managing application data.",
  },
  {
    name: "HTML5",
    desc: "Structure for pages, multi-step forms, and resume sections.",
  },
  {
    name: "CSS3",
    desc: "Visual design, layout, spacing, typography, and responsive styling.",
  },
  {
    name: "JavaScript",
    desc: "Client-side interactivity across the resume-building workflow.",
  },
  {
    name: "Bootstrap",
    desc: "Responsive layout and consistent UI components, built fast.",
  },
];

const FEATURES = [
  {
    title: "Multi-step builder",
    body: "Personal details, summary, education, experience, skills, certifications, projects, and extras — one focused step at a time.",
  },
  {
    title: "Professional template",
    body: "User input is organized into a clean, readable layout built for hiring managers, not word processors.",
  },
  {
    title: "PDF generation",
    body: "A finished resume exports straight to a downloadable PDF, ready for applications.",
  },
  {
    title: "User-friendly interface",
    body: "Simple, step-by-step form flow keeps the process approachable rather than overwhelming.",
  },
  {
    title: "Dynamic resume data",
    body: "Content is generated from what each user actually enters, so the output fits their background.",
  },
  {
    title: "MySQL integration",
    body: "A structured database layer stores and manages application data reliably.",
  },
  {
    title: "Responsive design",
    body: "The builder works cleanly across desktop, tablet, and mobile.",
  },
  {
    title: "Resume preview",
    body: "Users can review how their information is structured before generating the final document.",
  },
];

const RESPONSIBILITIES = [
  "Planned the overall application structure.",
  "Developed the multi-step resume creation workflow.",
  "Built responsive user interfaces.",
  "Developed backend functionality using PHP.",
  "Integrated the MySQL database.",
  "Implemented form processing and data management.",
  "Created dynamic resume generation functionality.",
  "Implemented PDF resume generation.",
  "Designed and structured the final resume template.",
  "Tested the application workflow and user experience.",
  "Improved usability across different screen sizes.",
];

const SCREENSHOTS = [
  {
    label: "Homepage",
    desc: "Introduces the platform and gives users a clear starting point for building their resume.",
    img: "../public/projects/geeko/home.png",
  },
  {
    label: "Personal Information",
    desc: "The first step: basic personal and contact details.",
    img: "../public/projects/geeko/form-personal.png",
  },
  {
    label: "Education & Experience",
    desc: "Dedicated sections for educational background and work history.",
    img: "../public/projects/geeko/form-education.png",
  },
  {
    label: "Skills & Additional Info",
    desc: "Skills, certifications, projects, and anything else that strengthens the profile.",
    img: "../public/projects/geeko/form-skill.png",
  },
  {
    label: "Ai Summary & Suggestions",
    desc: "Based on the information of candidate, Built-in ai provides professional summary and career objective.",
    img: "../public/projects/geeko/form-ai.png",
  },
  {
    label: "Personal Dashboard",
    desc: "A personal dashboard on which user can track their activity, see their history.",
    img: "../public/projects/geeko/admin.png",
  },
];

const CHALLENGES = [
  {
    date: "01",
    title: "A simple resume creation workflow",
    body: "The build was split into a structured multi-step workflow, with each step focused on one type of information, so the process stays easy to follow.",
  },
  {
    date: "02",
    title: "Managing dynamic resume data",
    body: "The application processes whatever amount of education, experience, or skills a user enters and organizes it into the right sections.",
  },
  {
    date: "03",
    title: "A consistent resume layout",
    body: "A structured template with consistent typography, spacing, and hierarchy keeps every generated resume clean, regardless of content length.",
  },
  {
    date: "04",
    title: "Generating a downloadable PDF",
    body: "PDF generation was integrated to convert the dynamically built resume into a document suitable for real job applications.",
  },
  {
    date: "05",
    title: "A responsive experience",
    body: "Responsive layouts and Bootstrap components keep the builder usable across desktop, tablet, and mobile.",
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

export default function ResumeCrafterCaseStudy() {
  const [activeShot, setActiveShot] = useState(0);

  return (
    <main>
      {/* ---------- Hero ---------- */}
      <section className="wrap page-hero">
        <div className="eyebrow">Case Study</div>
        <h1>Resume Crafter — Online Resume &amp; CV Builder</h1>
        <p>
          A web-based resume and CV builder that turns a structured
          multi-step form into a polished, downloadable PDF resume, no
          design or formatting experience required.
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
            <h2>Making resume-building approachable</h2>
          </div>
          <div className="intro-grid">
            <div>
              <p>
                Building a professional resume from scratch means wrestling
                with layout, formatting, and getting the right information
                in the right place, all without design experience. Resume
                Crafter removes that friction: users enter their details
                through a guided multi-step form, and the platform handles
                structure and layout.
              </p>
              <p>
                The result is a <b>streamlined resume-building experience</b>{" "}
                aimed at students, job seekers, and professionals who want a{" "}
                <b>ready-to-use resume</b> without manually designing one.
              </p>
            </div>
            <ul className="intro-list">
              <li><span className="dot" />Simplify the resume creation process</li>
              <li><span className="dot" />Guide users through a structured multi-step form</li>
              <li><span className="dot" />Organize information into clearly defined sections</li>
              <li><span className="dot" />Reduce the time needed to produce a finished resume</li>
              <li><span className="dot" />Provide a clean, professional layout</li>
              <li><span className="dot" />Generate a downloadable PDF of the completed resume</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Key Features ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Key Features</div>
            <h2>What the builder does</h2>
            <p>Eight areas the build focused on, from first form to final PDF.</p>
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
            <h2>Full-stack development</h2>
          </div>
          <div className="exp-card" style={{ maxWidth: "760px" }}>
            <h3>Resume Crafter</h3>
            <div className="exp-role">Full-Stack Developer — Build, backend &amp; deployment</div>
            <ul className="responsibilities">
              {RESPONSIBILITIES.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="exp-outcomes">
              <div className="label">Scope</div>
              <p style={{ fontSize: "14px", color: "var(--text-dim)" }}>
                Covered both front-end and back-end development — from the
                multi-step form and responsive UI to PHP logic, MySQL
                integration, and PDF generation.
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
            <h2>A practical, working resume builder</h2>
            <p>
              The finished platform simplifies professional resume
              creation end to end: structured input, dynamic processing,
              and a clean PDF export. It stands as hands-on proof of
              full-stack development — PHP, MySQL, responsive design,
              dynamic form processing, and PDF generation working
              together in one complete user workflow.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="section" id="contact">
        <div className="wrap">
          <div className="cta-block">
            <h2>Need a tool built around a workflow like this?</h2>
            <p>Let's talk about turning a multi-step process into something your users will actually enjoy using.</p>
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