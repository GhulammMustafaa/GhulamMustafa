import { useState } from "react"

const TAGS = ["Shopify", "Prototype Design", "E-commerce Development", "Liquid", "English & Arabic", "RTL Support"]

const OBJECTIVES = [
  "Establish a modern and professional e-commerce identity.",
  "Design a complete storefront prototype before implementation.",
  "Translate the approved prototype into a functional Shopify store.",
  "Create a seamless English and Arabic experience.",
  "Implement proper RTL and LTR layout support.",
  "Improve product discovery and category navigation.",
  "Highlight promotional products and featured collections.",
  "Deliver a consistent responsive experience across devices.",
]

const FEATURES = [
  { title: "Prototype-Driven Design", body: "A dedicated website prototype establishing the visual direction, layout structure, and overall shopping experience before development." },
  { title: "Bilingual Experience", body: "Complete English and Arabic language support with a seamless language-switching experience." },
  { title: "RTL & LTR Support", body: "Proper directional layouts for both Arabic and English, ensuring consistent alignment, navigation, and content presentation." },
  { title: "Enhanced Product Discovery", body: "Organized product categories and intuitive navigation to make browsing easier." },
  { title: "Deals & Best Sellers", body: "Dedicated shopping shortcuts and promotional sections highlighting featured products and special offers." },
  { title: "Refined Product Experience", body: "Improved product cards with clear imagery, original pricing, discounted pricing, and organized product information." },
  { title: "Responsive Storefront", body: "A responsive shopping experience optimized for desktop, tablet, and mobile screens." },
]

const TECH_STACK = [
  { name: "Shopify", desc: "E-commerce platform powering the storefront, products, collections, and shopping functionality." },
  { name: "Liquid", desc: "Shopify templating language used to develop and customize dynamic storefront sections." },
  { name: "HTML5", desc: "Structured markup for storefront components and content layouts." },
  { name: "CSS3", desc: "Custom styling for responsive layouts, visual consistency, and bilingual direction handling." },
  { name: "JavaScript", desc: "Interactive functionality, navigation behavior, and frontend enhancements." },
  { name: "Shopify Theme Architecture", desc: "Custom implementation using theme templates, JSON sections, Liquid files, and reusable assets." },
]

const RESPONSIBILITIES = [
  "Designed the initial storefront prototype.",
  "Established the website's visual direction and page structure.",
  "Translated the approved prototype into Shopify.",
  "Customized Shopify theme files and templates.",
  "Developed custom Liquid sections and components.",
  "Implemented English and Arabic language support.",
  "Configured RTL and LTR layout behavior.",
  "Developed homepage and promotional sections.",
  "Implemented Deals and Best Sellers shortcuts.",
  "Refined product cards, pricing, and imagery.",
  "Organized product categories and collection layouts.",
  "Developed responsive layouts and mobile navigation.",
  "Refined the overall shopping experience across devices.",
]

const SCREENSHOTS = [
  { label: "01 — Homepage & Hero", img: "/projects/world-trade/home.png", desc: "A redesigned homepage introducing the brand identity, promotional messaging, and primary shopping destinations." },
  { label: "02 — Navigation & Categories", img: "/projects/world-trade/header.png", desc: "An organized navigation experience with improved product categorization and accessible shopping shortcuts." },
  { label: "03 — Deals & Best Sellers", img: "/projects/world-trade/deals.png", desc: "Dedicated promotional sections highlighting discounted products and popular technology essentials." },
  { label: "04 — Product Cards", img: "/projects/world-trade/cards.png", desc: "Refined product presentation featuring improved imagery, pricing hierarchy, and shopping actions." },
  { label: "05 — Product Detail Pages", img: "/projects/world-trade/details.png", desc: "A clean product experience focused on product information, pricing, imagery, and purchasing functionality." },
  { label: "06 — Arabic Experience", img: "/projects/world-trade/arabic.png", desc: "A complete Arabic storefront with right-to-left layouts, adapted navigation, typography, and content alignment." },
]

const CHALLENGES = [
  { date: "01", title: "Translating the prototype into Shopify", body: "Turning the approved visual prototype into a functional Shopify storefront required careful implementation of layouts, reusable components, and theme sections." },
  { date: "02", title: "Building a complete bilingual experience", body: "Supporting two languages required more than content translation. Both English and Arabic needed properly adapted layouts and consistent user experiences." },
  { date: "03", title: "Implementing RTL and LTR layouts", body: "Maintaining consistent navigation, alignment, spacing, and component behavior across opposite reading directions required detailed frontend adjustments." },
  { date: "04", title: "Organizing a large product catalog", body: "Creating a structured shopping experience required careful organization of product categories, collections, and promotional sections." },
  { date: "05", title: "Maintaining visual consistency", body: "Product cards, pricing, promotional elements, and page layouts needed to follow a unified design system throughout the storefront." },
  { date: "06", title: "Responsive Shopify development", body: "Adapting the storefront's navigation, product layouts, and bilingual interfaces across different screen sizes required extensive CSS refinement and testing." },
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

export default function WorldTradeCaseStudy() {
  const [missing, setMissing] = useState({})
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="wrap page-hero">
        <div className="eyebrow">Case Study</div>
        <h1>World Trade Computer — Bilingual Shopify Store Redesign</h1>
        <p>Transforming an outdated e-commerce experience into a modern, bilingual online storefront through prototype-driven design and custom Shopify development.</p>
        <p style={{ marginTop: 14 }}>A complete redesign focused on visual consistency, intuitive product discovery, and a seamless English-to-Arabic shopping experience.</p>
        <div className="hero-actions" style={{ marginTop: "28px" }}>
          <a href="#projects" className="glass-btn">Explore the Redesign</a>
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
            <h2>Reimagining the digital shopping experience</h2>
          </div>
          <div className="intro-grid">
            <div>
              <p>World Trade Computer needed a complete transformation of its online storefront to establish a more professional brand presence and deliver a better shopping experience.</p>
              <p>The project started with designing a dedicated website prototype to establish the new visual direction, page structure, and overall user experience before moving into Shopify development.</p>
              <p>Using the prototype as the foundation, the existing storefront was redesigned into a modern e-commerce experience with improved navigation, organized product categories, and a consistent visual identity.</p>
              <p>A key part of the project was implementing full bilingual functionality, allowing customers to seamlessly switch between English and Arabic, with dedicated LTR and RTL layouts.</p>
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
            <h2>What the redesigned store delivers</h2>
            <p>A complete e-commerce experience combining thoughtful design, bilingual accessibility, and functional Shopify development.</p>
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
            <p>A Shopify-based development workflow combining custom design implementation with frontend technologies.</p>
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
            <h2>From prototype to complete Shopify experience</h2>
          </div>
          <div className="exp-card" style={{ maxWidth: "760px" }}>
            <h3>World Trade Computer — UI Design &amp; Shopify Development</h3>
            <div className="exp-role">Handled the project from initial storefront prototyping to Shopify implementation, translating the approved design direction into a complete bilingual e-commerce experience.</div>
            <h4>Responsibilities</h4>
            <ul className="responsibilities">
              {RESPONSIBILITIES.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="exp-outcomes">
              <div className="label">Focus</div>
              <p style={{ fontSize: 14, color: "var(--text-dim)" }}>Bridging the gap between design and development by turning an approved prototype into a functional, polished, and fully bilingual Shopify storefront.</p>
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
            <h2>From concept to a complete bilingual storefront</h2>
            <p>The project transformed an initial design concept into a fully developed Shopify e-commerce experience.</p>
            <p style={{ marginTop: 14 }}>Starting with a dedicated prototype, the new storefront brought together a refined visual identity, structured product discovery, and improved shopping layouts.</p>
            <p style={{ marginTop: 14 }}>With complete English and Arabic support, including RTL and LTR functionality, the platform provides customers with a consistent browsing experience across both languages.</p>
            <p style={{ marginTop: 14 }}>The result is a modern, responsive, and bilingual digital storefront that brings World Trade Computer's brand identity and e-commerce experience together.</p>
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="section" id="contact">
        <div className="wrap">
          <div className="cta-block">
            <h2>Have an e-commerce idea that needs the right execution?</h2>
            <p>From initial prototypes to fully functional Shopify stores, let's turn your vision into a digital shopping experience.</p>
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
