import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import GlassButton from './GlassButton.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header>
      
      <div className="wrap nav">
        <NavLink to="/" className="logo" onClick={() => setOpen(false)}>
           <img src="/icon.png" alt="Ghulam Mustafa Logo" className="logo-img" />

            {/* <span className="logo-text">
    Ghulam Mustafa
  </span> */}

        </NavLink>

        <nav className={`nav-links ${open ? 'mobile-open' : ''}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `link-glow ${isActive ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-cta">
          <GlassButton to="/resume" variant="ghost" size="small">Hire me</GlassButton>
          {/* <GlassButton to="/contact" size="small">Hire Me</GlassButton> */}
        </div>

        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}
