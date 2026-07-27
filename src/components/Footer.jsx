import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer id="contact-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
  <Link to="/" className="logo-link">
    <img src="/icon.png" alt="Ghulam Mustafa Logo" className="footer-logo-img" />
  </Link>
  <p>Junior Full-Stack Developer focused on building responsive websites and modern web applications.</p>
</div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/"><span className="chevron">›</span>Home</Link></li>
              <li><Link to="/about"><span className="chevron">›</span>About</Link></li>
              <li><Link to="/experience"><span className="chevron">›</span>Experience</Link></li>
              <li><Link to="/projects"><span className="chevron">›</span>Projects</Link></li>
              <li><Link to="/skills"><span className="chevron">›</span>Skills</Link></li>
              <li><Link to="/contact"><span className="chevron">›</span>Contact</Link></li>
            </ul>
          </div>

         <div className="footer-col">
  <h4>Socials</h4>
  <ul className="social-list">
    <li>
  <a href="https://www.instagram.com/_.mustafaakhann" target="_blank" rel="noreferrer">
    <span className="social-icon">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.05-.41-2.22-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.13 1.39-.67.67-1.08 1.34-1.39 2.13-.3.76-.5 1.64-.56 2.91C0 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.39 2.13.67.67 1.34 1.08 2.13 1.39.76.3 1.64.5 2.91.56C8.33 24 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.31 1.46-.72 2.13-1.39.67-.67 1.08-1.34 1.39-2.13.3-.76.5-1.64.56-2.91.06-1.27.07-1.68.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.79-.72-1.46-1.39-2.13-.67-.67-1.34-1.08-2.13-1.39-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0z"/>
        <path d="M12 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4z"/>
        <circle cx="18.41" cy="5.59" r="1.44"/>
      </svg>
    </span>
    Instagram
  </a>
</li>
    <li>
      <a href="https://www.linkedin.com/in/ghulam-mustafa-071773389" target="_blank" rel="noreferrer">
        <span className="social-icon">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-0.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h0.05c0.48-0.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/>
          </svg>
        </span>
        LinkedIn
      </a>
    </li>
    <li>
      <a href="mailto:mustafaghulam9970@gmail.com">
        <span className="social-icon">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M2 6l10 7 10-7" />
          </svg>
        </span>
        Gmail
      </a>
    </li>
    <li>
      <a href="https://github.com/GhulammMustafaa" target="_blank" rel="noreferrer">
  <span className="social-icon">
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.068.069-.068 1.005.07 1.533 1.032 1.533 1.032.892 1.53 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  </span>
  GitHub
</a>
    </li>
  </ul>
</div>

          <div className="footer-contact-card">
            <h4>Contact</h4>
            <div className="card-divider" />
            <div className="contact-row">
              <span className="icon-box">✉</span>
              <a href="mailto:mustafaghulam9970@gmail.com">mustafaghulam9970@gmail.com</a>
            </div>
            <div className="contact-row">
              <span className="icon-box">☎</span>
              <a href="/contact">+92 316 1384516</a>
            </div>
            <div className="contact-row">
              <span className="icon-box">📍</span>
              <span>Karachi,Pakistan</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Ghulam Mustafa. All rights reserved.</span>
         
        </div>
      </div>
    </footer>
  )
}