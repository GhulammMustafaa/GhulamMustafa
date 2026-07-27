import GlassButton from '../components/GlassButton.jsx'

export default function Resume() {
  return (
    <>
      <div className="wrap page-hero">
        <div className="eyebrow">Resume</div>
        <h1>Download or View My Resume</h1>
        <p>A one-page summary of my experience, skills and education.</p>
      </div>

      <section className="section tight">
        <div className="wrap">
          <div className="resume-frame-wrap">
            <div className="doc-icon">PDF</div>
            <p style={{ color: 'var(--text-dim)', marginBottom: '30px' }}>
              Add your resume file at <code>/public/resume.pdf</code> to enable these buttons.
            </p>
            <div className="cta-actions">
              <GlassButton href="/Resume.pdf">Download Resume</GlassButton>
              <GlassButton href="/Resume.pdf" variant="ghost">View Resume</GlassButton>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
