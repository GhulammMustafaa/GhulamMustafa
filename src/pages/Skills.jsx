import Badge from '../components/Badge.jsx'

const categories = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'Backend', items: ['PHP', 'ASP.NET MVC', 'C#'] },
  { title: 'Database', items: ['MySQL', 'SQL Server'] },
  { title: 'Version Control', items: ['Git', 'GitHub'] },
  { title: 'Deployment', items: ['Vercel'] },
]

export default function Skills() {
  return (
    <>
      <div className="wrap page-hero">
        <div className="eyebrow">Skills</div>
        <h1>Technical Expertise</h1>
        <p>The languages, frameworks and tools I use to build responsive, full-stack applications.</p>
      </div>

      <section className="section tight">
        <div className="wrap">
          <div className="bento" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {categories.map((c, i) => (
              <div className="bento-card" key={c.title}>
                <h3><span className="idx">{String(i + 1).padStart(2, '0')}</span> {c.title}</h3>
                <div className="chip-group">
                  {c.items.map((it) => <Badge key={it}>{it}</Badge>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
