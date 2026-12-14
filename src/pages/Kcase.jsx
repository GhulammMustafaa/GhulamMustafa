import { useState } from "react"

const LIVE_URL = "" // Add the deployed site URL to show View Live Website.
const PROJECTS_URL = "#projects" // Or use the live portfolio URL.

const TAGS = ["Independent Project", "UI/UX Design", "Web Development", "React.js", "Arabic & English", "RTL Support", "Responsive Design"]

const OBJECTIVES = [
  "Establish a professional digital presence for Kayan.",
  "Present architectural and contracting services clearly.",
  "Showcase completed projects through an organized portfolio.",
  "Provide a seamless Arabic and English experience.",
  "Support both RTL and LTR layouts.",
  "Make company information and contact options easily accessible.",
]

const FEATURES = [
  { title: "Bilingual Experience", body: "English and Arabic language support with dedicated LTR and RTL layouts for a consistent experience." },
  { title: "Architectural Portfolio", body: "An organized projects section presenting Kayan’s work through visual galleries and dedicated project details." },
  { title: "Service Showcase", body: "Dedicated service pages with structured information and relevant project imagery." },
  { title: "Premium Visual Design", body: "A clean architectural aesthetic with carefully balanced typography, imagery, spacing, and layouts." },
  { title: "Responsive Experience", body: "Layouts adapted for desktop, tablet, and mobile devices without compromising usability." },
  { title: "Interactive Galleries", body: "Visual project and service galleries with image enlargement for a closer look at the work." },
  { title: "Accessible Contact", body: "Convenient contact options, social media links, and a dedicated contact form to help potential clients connect." },
]

const TECH_STACK = [
  { name: "React.js", desc: "Component-based frontend architecture for building a structured and scalable website." },
  { name: "Vite", desc: "A modern development and build tool for an efficient frontend workflow." },
  { name: "Tailwind CSS", desc: "Utility-first styling for consistent layouts, spacing, and responsive design." },
  { name: "JavaScript", desc: "Interactive functionality, UI behavior, and dynamic website elements." },
  { name: "HTML5 & CSS3", desc: "Semantic structure and custom styling for the complete interface." },
  { name: "Git & GitHub", desc: "Version control and source code management throughout development." },
]

const RESPONSIBILITIES = [
  "Managed the project independently from planning to delivery.",
  "Mapped the page hierarchy and visitor journeys.",
  "Designed the website’s visual identity, user interface, and user experience.",
  "Built the entire site with React.js, Vite, and Tailwind CSS.",
  "Organized the codebase around reusable components.",
  "Implemented English and Arabic language support.",
  "Adapted navigation, spacing, and alignment for RTL and LTR layouts.",
  "Created dynamic pages for individual services and projects.",
  "Built interactive galleries with image enlargement and navigation.",
  "Adapted layouts for desktop, tablet, and mobile screens.",
  "Integrated the inquiry form, company contact information, and social links.",
  "Optimized website performance and refined the browsing experience.",
  "Tested the site across devices and resolved interface issues.",
  "Managed version control, deployment, and final delivery.",
]

const SCREENSHOTS = [
  { label: "01 — Homepage", img: "/projects/kayan/home.png", desc: "Introduces Kayan through a strong visual identity, company introduction, featured services, and selected projects." },
  { label: "02 — About Us", img: "/projects/kayan/about.png", desc: "Communicates the company’s background, identity, and professional approach through a structured corporate layout." },
  { label: "03 — Services", img: "/projects/kayan/services.png", desc: "Presents the company’s service offerings with dedicated information and relevant visual content." },
  { label: "04 — Projects & Portfolio", img: "/projects/kayan/projects.png", desc: "A dedicated portfolio experience showcasing completed projects through organized imagery and project information." },
  { label: "05 — Project Details", img: "/projects/kayan/details.png", desc: "Individual project presentations with visual galleries and supporting project content." },
  { label: "06 — Contact", img: "/projects/kayan/contact.png", desc: "A dedicated contact experience featuring essential company information, social links, and an inquiry form." },
]

const CHALLENGES = [
  { date: "01", title: "Implementing a bilingual architecture", body: "English and Arabic needed their own reading directions. I built both interfaces around reusable components and structured layouts." },
  { date: "02", title: "Managing RTL and LTR layouts", body: "Switching direction affected spacing, alignment, and navigation. I adapted these elements to follow the reading direction of each language." },
  { date: "03", title: "Organizing a large project portfolio", body: "To keep extensive imagery easy to browse, I organized the work into visual galleries with dedicated detail pages for individual projects." },
  { date: "04", title: "Maintaining visual consistency", body: "Service and project pages needed to accommodate different content. I reused components and kept typography and spacing consistent across pages." },
  { date: "05", title: "Responsive implementation", body: "Architectural imagery needed room on smaller screens. I adapted galleries, navigation, and content layouts for desktop, tablet, and mobile." },
]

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

export default function KayanCaseStudy() {
  const [missing, setMissing] = useState({})
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="wrap page-hero">
        <div className="eyebrow">Case Study</div>
        <h1>Kayan — Architectural Design &amp; Contracting Website</h1>
        <p>I independently designed and built Kayan’s bilingual website to bring its architectural services, contracting expertise, and completed projects together in one place.</p>
        <div className="hero-actions" style={{ marginTop: "28px" }}>
          {LIVE_URL && (
            <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="glass-btn">View Live Website</a>
          )}
          <a href="#contact" className="glass-btn">Start a project</a>
          <a href={PROJECTS_URL} className="glass-btn ghost">Explore Projects</a>
          <a href="/projects" className="glass-btn ghost">Go Back</a>
        </div>
        <div className="chip-group" style={{ marginTop: "8px" }}>
          {TAGS.map((tag) => (
            <span className="badge" key={tag}>{tag}</span>
          ))}
        </div>
      </section>

      {/* ---------- Overview ---------- */}
      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Overview</div>
            <h2>Building a stronger digital presence for Kayan</h2>
          </div>
          <div className="intro-grid">
            <div>
              <p>Kayan needed a professional digital platform that could communicate its architectural and contracting capabilities while presenting its services and completed projects in a clear, structured way.</p>
              <p>The goal was to connect the company’s identity, services, and portfolio with potential clients through a complete corporate website.</p>
              <p>The design focused on <b>visual presentation</b>, <b>bilingual accessibility</b>, and <b>seamless browsing across devices</b>.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: 14 }}>Key Objectives</h3>
              <ul className="intro-list">
                {OBJECTIVES.map(item => <li key={item}><span className="dot" />{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Key Features ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Key Features</div>
            <h2>What the website delivers</h2>
            <p>A complete corporate website designed to communicate expertise, showcase work, and make information accessible.</p>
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
            <p>A modern frontend stack focused on maintainability, reusable components, and responsive performance.</p>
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
            <h2>End-to-End Website Design &amp; Development</h2>
          </div>
          <div className="exp-card" style={{ maxWidth: "760px" }}>
            <h3>Kayan — Independent Web Developer</h3>
            <div className="exp-role">I independently designed and developed the entire Building Kayan website, from planning and UI/UX design through development, testing, and final delivery.</div>
            <h4>Responsibilities</h4>
            <ul className="responsibilities">
              {RESPONSIBILITIES.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="exp-outcomes">
              <div className="label">Focus</div>
              <p style={{ fontSize: 14, color: "var(--text-dim)" }}>My focus was to make Kayan’s architectural work easy to explore in both Arabic and English, with consistent navigation, responsive galleries, and maintainable code.</p>
            </div>
          </div>
        </div>
      </section>



      {/* ---------- Challenges & Solutions ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Challenges &amp; Solutions</div>
            <h2>Where the build got challenging</h2>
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
            <h2>A unified digital presence for Kayan</h2>
            <p>The result is a bilingual corporate website that brings Kayan’s architectural services, company information, and project portfolio into one cohesive digital experience.</p>
            <p style={{ marginTop: 14 }}>With dedicated service and project pages, responsive layouts, and Arabic and English support, visitors can explore the company’s work and understand its capabilities.</p>
            <p style={{ marginTop: 14 }}>The project brings together visual presentation, functional navigation, and bilingual accessibility in a single corporate platform.</p>
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="section" id="contact">
        <div className="wrap">
          <div className="cta-block">
            <h2>Have a project that deserves a better digital presence?</h2>
            <p>Let’s build a website that communicates your business, showcases your work, and creates a lasting impression.</p>
            <div className="cta-actions">
              <a href="/contact" className="glass-btn">Start a Conversation</a>
              <a href="/projects" className="glass-btn ghost">View More Projects</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}