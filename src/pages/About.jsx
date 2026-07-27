import Badge from '../components/Badge.jsx'

const education = [
  { date: '2014 – 2022', title: 'Happy Palace Group of Schools', desc: 'Primary & Middle Education' },
  { date: '2022 – 2026', title: 'Cambridge International Education', desc: 'O/A Levels' },
  { date: '2024 – 2025', title: 'Aptech Learning Centre', desc: 'Full Stack Development Diploma' },
]

const journey = [
  { stage: 'Started with', items: ['HTML', 'CSS', 'JavaScript'] },
  { stage: 'Then learned', items: ['PHP', 'MySQL'] },
  { stage: 'Later', items: ['React', 'Tailwind', 'Git', 'GitHub'] },
  { stage: 'Then internship', items: ['ASP.NET MVC', 'C#', 'Entity Framework', 'SQL Server'] },
]

const values = [
  'Clean Code', 'Performance', 'Responsive Design',
  'Continuous Improvement', 'Problem Solving', 'Learning New Technologies',
]

export default function About() {
  return (
    <>
      <div className="wrap page-hero">
        <div className="eyebrow">About</div>
        <h1>Who is Ghulam Mustafa</h1>
        <p>
          A Junior Full-Stack Developer passionate about creating responsive websites and web
          applications — from first line of HTML to production ASP.NET MVC systems.
        </p>
      </div>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Professional Summary</div>
            <h2>An internship-built foundation</h2>
          </div>
          <div className="intro-grid">
            <div>
              <p>
                My path into full-stack development started with the fundamentals — HTML, CSS and
                JavaScript — before growing into frontend frameworks and, eventually, backend systems
                through hands-on internships.
              </p>
              <p>
                Each internship added a new layer: <b>frontend focus</b> at IonStack Digital building
                responsive React interfaces, and <b>backend knowledge</b> at Vconn Private Limited
                developing ASP.NET MVC applications with SQL Server behind them.
              </p>
            </div>
            <ul className="intro-list">
              <li><span className="dot"></span> Internship journey across frontend and backend teams</li>
              <li><span className="dot"></span> Hands-on experience shipping real, deployed applications</li>
              <li><span className="dot"></span> A consistent learning attitude toward new tools and frameworks</li>
              <li><span className="dot"></span> Frontend focus with growing backend and database knowledge</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Education Timeline</div>
            <h2>Academic background</h2>
          </div>
          <div className="timeline">
            {education.map((e, i) => (
              <div className="timeline-item" key={e.title}>
                <div className="timeline-date">{e.date}</div>
                <div className="timeline-rail">
                  <div className="timeline-dot"></div>
                  {i !== education.length - 1 && <div className="timeline-line"></div>}
                </div>
                <div className="timeline-content">
                  <h3>{e.title}</h3>
                  <p>{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Technical Journey</div>
            <h2>How the stack came together</h2>
          </div>
          <div className="journey-row">
            {journey.map((j) => (
              <div className="journey-step" key={j.stage}>
                <div className="stage">{j.stage}</div>
                <div className="chip-group">
                  {j.items.map((it) => <Badge key={it}>{it}</Badge>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Core Values</div>
            <h2>What guides how I work</h2>
          </div>
          <div className="why-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {values.map((v, i) => (
              <div className="why-card" key={v}>
                <div className="num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{v}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <div className="section-tag">Technologies</div>
            <h2>The full toolkit</h2>
          </div>
          <div className="bento">
            <div className="bento-card">
              <h3><span className="idx">01</span> Frontend</h3>
              <div className="chip-group">
                <Badge>HTML5</Badge><Badge>CSS3</Badge><Badge>JavaScript ES6+</Badge>
                <Badge>React</Badge><Badge>Tailwind CSS</Badge><Badge>Bootstrap</Badge>
              </div>
            </div>
            <div className="bento-card">
              <h3><span className="idx">02</span> Backend</h3>
              <div className="chip-group">
                <Badge>PHP</Badge><Badge>ASP.NET MVC</Badge><Badge>C#</Badge>
              </div>
            </div>
            <div className="bento-card">
              <h3><span className="idx">03</span> Database</h3>
              <div className="chip-group">
                <Badge>MySQL</Badge><Badge>SQL Server</Badge>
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
    </>
  )
}
