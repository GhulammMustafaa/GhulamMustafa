import Badge from '../components/Badge.jsx'
import GlassButton from '../components/GlassButton.jsx'

export default function Experience() {
  return (
    <>
      <div className="wrap page-hero">
        <div className="eyebrow">Experience</div>
        <h1>Professional Experience</h1>
        <p>Detailed look at the internships that shaped my full-stack skill set.</p>
      </div>

      <section className="section tight">
        <div className="wrap">
          <div className="exp-grid">
            <div className="exp-card">
              <h3>Vconn Private Limited</h3>
              <div className="exp-role">.NET Programmer Intern</div>
              <div className="exp-outcomes" style={{ borderTop: 'none', paddingTop: 0, marginTop: 0 }}>
                <div className="label">Responsibilities</div>
                <ul className="responsibilities">
                  <li>Developed ASP.NET MVC applications</li>
                  <li>Implemented CRUD operations</li>
                  <li>Worked with Entity Framework Code First</li>
                  <li>Handled database migration</li>
                  <li>Implemented business logic</li>
                  <li>Managed SQL Server databases</li>
                  <li>Collaborated with senior developers</li>
                </ul>
              </div>
              <div className="exp-outcomes">
                <div className="label">Learning Outcomes</div>
                <ul className="responsibilities">
                  <li>Professional software development workflow</li>
                  <li>MVC architecture</li>
                  <li>Database design</li>
                  <li>Backend development</li>
                </ul>
              </div>
              <div className="chip-group">
                <Badge>ASP.NET MVC</Badge><Badge>C#</Badge><Badge>Entity Framework</Badge>
                <Badge>SQL Server</Badge><Badge>CRUD</Badge>
              </div>
            </div>

            <div className="exp-card">
              <h3>IonStack Digital</h3>
              <div className="exp-role">Web Developer</div>
              <div className="exp-outcomes" style={{ borderTop: 'none', paddingTop: 0, marginTop: 0 }}>
                <div className="label">Responsibilities</div>
                <ul className="responsibilities">
                  <li>Developed agency website with React</li>
                  <li>Styled with Tailwind CSS</li>
                  <li>Built with Vite tooling</li>
                  <li>Built reusable components</li>
                  <li>Implemented responsive layouts</li>
                  <li>Optimized performance</li>
                  <li>Deployed via GitHub and Vercel</li>
                </ul>
              </div>
              <div className="chip-group">
                <Badge>React</Badge><Badge>Tailwind</Badge><Badge>Vite</Badge>
                <Badge>Responsive UI</Badge><Badge>GitHub</Badge><Badge>Vercel</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="cta-block">
            <h2>Want the full picture?</h2>
            <p>See the projects that came out of this experience.</p>
            <div className="cta-actions">
              <GlassButton to="/projects">View Projects</GlassButton>
              <GlassButton to="/Resume.pdf" variant="ghost">Download Resume</GlassButton>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
