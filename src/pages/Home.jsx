import GlassButton from '../components/GlassButton.jsx'
import Badge from '../components/Badge.jsx'

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <div>
          <div className="eyebrow">Ghulam Mustafa</div>
          <h1><em>Full-Stack</em><br />Developer</h1>
          <p className="lead">
            <b>Full Stack Front-end Developer</b> specializing in React, JavaScript, Node.js, PHP, and modern web technologies to build responsive, high-performance, and user-focused web applications.
          </p>
          <div className="hero-actions">
            <GlassButton to="/projects">View Projects</GlassButton>
            <GlassButton to="/resume" variant="ghost">Download Resume</GlassButton>
            <GlassButton to="/contact" variant="ghost">Contact Me</GlassButton>
          </div>
        </div>
        <div className="hero-visual">
          <img src="/mustafa.png" alt="Ghulam Mustafa" className="hero-portrait" />
        </div>
      </div>

      <div className="logo-row wrap">
        <div className="logo-row-label">Experience &amp; Learning</div>
        <div className="logo-strip">
          <Badge>Vconn Private Limited</Badge>
          <Badge>IonStack Systems</Badge>
          <Badge>Aptech Learning Centre</Badge>
          <Badge>Cambridge International</Badge>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Quick Intro</div>
            <h2>From HTML basics to production MVC apps</h2>
          </div>
          <div className="intro-grid">
            <div>
              <p>
                I'm a <b> Full-Stack Developer</b> with hands-on internship experience across
                the stack — from building <b>responsive interfaces in React</b> to shipping{' '}
                <b>ASP.NET MVC</b> applications backed by SQL Server.
              </p>
              <p>
                My work spans <b>database design</b>, <b>CRUD operations</b>, and{' '}
                <b>modern frontend tooling</b>, with a habit of writing clean, maintainable code and
                staying curious about new technologies.
              </p>
            </div>
            <ul className="intro-list">
              <li><span className="dot"></span> Internship experience at Vconn Private Limited </li>
              <li><span className="dot"></span> React development with Tailwind CSS &amp; Vite</li>
              <li><span className="dot"></span> ASP.NET MVC + Entity Framework backend development</li>
              <li><span className="dot"></span> Responsive, mobile-first development practices</li>
              <li><span className="dot"></span> Database experience across MySQL &amp; SQL Server</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Skills Highlight</div>
            <h2>Technology I build with</h2>
            <p>A practical toolkit spanning frontend, backend, database and deployment.</p>
          </div>
          <div className="bento">
            <div className="bento-card">
              <h3><span className="idx">01</span> Frontend</h3>
              <div className="chip-group">
                <Badge>HTML5</Badge><Badge>CSS3</Badge><Badge>JS ES6+</Badge>
                <Badge>React</Badge><Badge>Tailwind</Badge><Badge>Bootstrap</Badge>
              </div>
            </div>
            <div className="bento-card">
              <h3><span className="idx">02</span> Backend</h3>
              <div className="chip-group">
                <Badge>PHP</Badge><Badge>ASP.NET MVC</Badge><Badge>C#</Badge><Badge>Laravel</Badge>
              </div>
            </div>
            <div className="bento-card">
              <h3><span className="idx">03</span> Database</h3>
              <div className="chip-group">
                <Badge>MySQL</Badge><Badge>SQL Server</Badge><Badge>PostgreSQL</Badge>
              </div>
            </div>
            <div className="bento-card">
              <h3><span className="idx">04</span> Tools</h3>
              <div className="chip-group">
                <Badge>Git</Badge><Badge>GitHub</Badge><Badge>Vercel</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Experience Highlights</div>
            <h2>Where I've put the stack to work</h2>
          </div>
          <div className="exp-grid">
            <div className="exp-card">
              <h3>Vconn Private Limited</h3>
              <div className="exp-role">.NET Programmer Intern</div>
              <p style={{ color: 'var(--text-dim)', fontSize: '14.5px' }}>
                Developed ASP.NET MVC applications, implemented CRUD operations with Entity Framework
                Code First, and handled database migrations and business logic in SQL Server.
              </p>
              <div className="chip-group">
                <Badge>ASP.NET MVC</Badge><Badge>C#</Badge><Badge>Entity Framework</Badge>
                <Badge>SQL Server</Badge><Badge>CRUD</Badge>
              </div>
            </div>
            <div className="exp-card">
              <h3>IonStack Systems</h3>
              <div className="exp-role">Web Developer</div>
              <p style={{ color: 'var(--text-dim)', fontSize: '14.5px' }}>
                Built a responsive agency website with reusable React components, optimized
                performance, and deployed via GitHub and Vercel.
              </p>
              <div className="chip-group">
                <Badge>React</Badge><Badge>Tailwind</Badge><Badge>Vite</Badge>
                <Badge>Responsive UI</Badge><Badge>Deployment</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Featured Projects</div>
            <h2>Real work, shipped and deployed</h2>
          </div>
          <div className="project-grid">
            <div className="project-card">
              <div className="project-thumb">
                <img
                  src="/ionstack-cover.png" // Replace with your image path
                  alt="IonStack Digital Project Cover"
                  className="project-cover"
                />
              </div>

              <div className="project-body">
                <h3>IonStack Systems</h3>
                <p>
                  Professional agency website built with React, Vite and Tailwind CSS —
                  responsive, component-driven and performance-optimized.
                </p>

                <div className="chip-group">
                  <Badge>React</Badge>
                  <Badge>Vite</Badge>
                  <Badge>Tailwind</Badge>
                </div>

                <div className="project-actions">
                  <GlassButton
                    href="/ionstack-case"
                    size="small"
                  >
                    View Case Study
                  </GlassButton>
                  <GlassButton href="https://github.com/GhulammMustafaa/ionStackDigital.git" variant="ghost" size="small">GitHub</GlassButton>


                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-thumb">
                <img
                  src="/resume-cover.jpeg" // Replace with your image path
                  alt="Resume Crafter Project Cover"
                  className="project-cover"
                />
              </div>
              <div className="project-body">
                <h3>Resume Crafter</h3>
                <p>Dynamic resume builder with multi-step form, validation and PDF export. Selected for the final project exhibition.</p>
                <div className="chip-group"><Badge>PHP</Badge><Badge>MySQL</Badge><Badge>JavaScript</Badge></div>
                <div className="project-actions">
                  <GlassButton
                    href="/Resume-case"
                    size="small"
                  >
                    View Case Study
                  </GlassButton>
                  <GlassButton href="https://github.com/GhulammMustafaa/Resume-Crafter.git" variant="ghost" size="small">GitHub</GlassButton>

                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-thumb">
                <img
                  src="/Creovate-cover.png" // Replace with your image path
                  alt="Creovate Cover"
                  className="project-cover"
                />
              </div>
              <div className="project-body">
                <h3>Creovate Marketing agency</h3>
                <p>Website for a marketing agency with a responsive, modern layout, fast loading times and cross-device compatibility.</p>
                <div className="chip-group"><Badge>React</Badge><Badge>Vite</Badge><Badge>Tailwind</Badge></div>
                <div className="project-actions">
                  <GlassButton
                    href="/Creovate-case"
                    size="small"
                  >
                    View Case Study
                  </GlassButton>
                  <GlassButton href="https://github.com/GhulammMustafaa/Creovate.git" variant="ghost" size="small">GitHub</GlassButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Why Hire Me</div>
            <h2>What I bring to a team</h2>
          </div>
          <div className="why-grid">
            <div className="why-card"><div className="num">01</div><h3>Clean Code</h3><p>Readable, maintainable code written with consistent structure and naming.</p></div>
            <div className="why-card"><div className="num">02</div><h3>Responsive Design</h3><p>Interfaces that hold up cleanly across phones, tablets and desktops.</p></div>
            <div className="why-card"><div className="num">03</div><h3>Modern UI Development</h3><p>Comfortable with current frontend tooling and component-based patterns.</p></div>
            <div className="why-card"><div className="num">04</div><h3>Problem Solving</h3><p>Breaking down real requirements into working, testable solutions.</p></div>
            <div className="why-card"><div className="num">05</div><h3>Continuous Learning</h3><p>Actively expanding the stack — most recently ASP.NET MVC and Entity Framework.</p></div>
            <div className="why-card"><div className="num">06</div><h3>Team Collaboration</h3><p>Internship experience working alongside senior developers on shared codebases.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta-block">
            <h2>Interested in working together?</h2>
            <p>Let's build something amazing.</p>
            <div className="cta-actions">
              <GlassButton to="/contact">Contact Me</GlassButton>
              <GlassButton to="/resume" variant="ghost">Download Resume</GlassButton>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
