import { Link } from 'react-router-dom'

/**
 * Volumetric glass CTA button.
 * variant: "primary" | "ghost"
 * size: "default" | "small"
 * to: internal route (uses react-router Link) — otherwise pass href for external/anchor links
 */
export default function GlassButton({ children, to, href, variant = 'primary', size = 'default', onClick, type = 'button' }) {
  const className = `glass-btn ${variant === 'ghost' ? 'ghost' : ''} ${size === 'small' ? 'small' : ''}`.trim()

  const handlePointerMove = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--gx', ((e.clientX - r.left) / r.width) * 100 + '%')
    el.style.setProperty('--gy', ((e.clientY - r.top) / r.height) * 100 + '%')
  }

  if (to) {
    return (
      <Link to={to} className={className} onPointerMove={handlePointerMove} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={className} onPointerMove={handlePointerMove} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={className} onPointerMove={handlePointerMove} onClick={onClick}>
      {children}
    </button>
  )
}
