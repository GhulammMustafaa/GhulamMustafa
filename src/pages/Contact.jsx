import { useState } from 'react'
import GlassButton from '../components/GlassButton.jsx'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID = 'service_emuyxo7'
const EMAILJS_TEMPLATE_ID = 'template_29y8wkk'
const EMAILJS_PUBLIC_KEY = 'HRWFIDTT3UFxl4Ilo'

const WHATSAPP_NUMBER = '923161384516' // no plus sign, no spaces
const WHATSAPP_DEFAULT_MESSAGE = "Hi Mustafa, I found your portfolio and I'd like to get in touch."

const contactCards = [
  {
    icon: '✉',
    label: 'Gmail',
    title: 'mustafaghulam9970@gmail.com',
    sub: 'hello@ghulammustafa.dev',
    action: 'Mail Me',
    href: 'mailto:mustafaghulam9970@gmail.com',
  },
  {
    icon: '☎',
    label: 'Phone',
    title: '+92 (316) 1384516',
    sub: 'Karachi, Pakistan',
    action: 'Call Now',
    href: 'tel:+923161384516',
  },
  {
    icon: 'in',
    label: 'LinkedIn',
    title: 'ghulam-mustafa',
    sub: "Let's connect professionally",
    action: 'View Profile',
    href: 'https://www.linkedin.com/in/ghulam-mustafa-071773389?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  },
 {
  icon: '💻', // Or choose '🐙' / '🛠️' depending on your favorite GitHub visual theme
  label: 'Github Profile',
  title: 'Ghulam Mustafa',
  sub: 'Check out my code & repositories',
  action: 'GitHub/GhulammMustafaa', 
  href: 'https://github.com/GhulammMustafaa', // Verify if your exact GitHub handle matches this handle format
}
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

 const handleSubmit = (e) => {
  e.preventDefault()
  setStatus('Sending...')

  emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      name: form.name,
      email: form.email,
      subject: form.subject || 'No subject provided',
      message: form.message,
    },
    EMAILJS_PUBLIC_KEY
  )
    .then(() => {
      setStatus(`Thanks ${form.name || 'there'} — your message has been sent!`)
      setForm({ name: '', email: '', subject: '', message: '' })
    })
    .catch((err) => {
      console.error('EmailJS error:', err)
      setStatus('Something went wrong. Please try again or email me directly.')
    })
}

  return (
    <section className="contact-page">
      <div className="contact-split">
        <div className="contact-left">
          <div className="eyebrow">Contact</div>
          <h1>Let's Build Something Great Together</h1>
          <p>Looking for a passionate Junior Full-Stack Developer? Let's discuss your next project or job opportunity.</p>

          <div className="contact-card-grid">
            {contactCards.map((c) => (
              <a key={c.label} className="contact-mini-card" href={c.href} target="_blank" rel="noreferrer">
                <span className="mini-icon">{c.icon}</span>
                <h4>{c.label}</h4>
                <span className="mini-title">{c.title}</span>
                <span className="mini-sub">{c.sub}</span>
                <span className="mini-action">{c.action}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-right">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Your Message</h3>
            <p className="form-subtitle">Tell me about your project or opportunity</p>

            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
              </div>
            </div>
            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Job opportunity, project, etc." />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Tell me about your project or role..." required></textarea>
            </div>
            <GlassButton type="submit">Send Message</GlassButton>
            {status && <div className="form-status">{status}</div>}
          </form>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        style={{
          position: 'fixed',
          bottom: 24,
          left: 24,
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: '#25D366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)',
          zIndex: 999,
          textDecoration: 'none',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.08)'
          e.currentTarget.style.boxShadow = '0 6px 18px rgba(0, 0, 0, 0.45)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)'
          e.currentTarget.style.boxShadow = '0 4px 14px rgba(0, 0, 0, 0.35)'
        }}
      >
        <svg viewBox="0 0 32 32" width="30" height="30" fill="#ffffff" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.004 3C9.376 3 4 8.373 4 15c0 2.386.7 4.61 1.905 6.484L4 29l7.723-1.86A11.94 11.94 0 0 0 16.004 27C22.632 27 28 21.627 28 15S22.632 3 16.004 3zm0 21.75c-1.965 0-3.79-.55-5.35-1.5l-.383-.227-4.59 1.104 1.13-4.472-.25-.398A9.71 9.71 0 0 1 5.25 15c0-5.93 4.82-10.75 10.754-10.75S26.75 9.07 26.75 15 21.938 24.75 16.004 24.75zm5.86-8.14c-.32-.16-1.89-.933-2.183-1.04-.293-.107-.507-.16-.72.16-.213.32-.827 1.04-1.014 1.253-.187.213-.373.24-.693.08-.32-.16-1.35-.497-2.573-1.587-.95-.847-1.593-1.893-1.78-2.213-.187-.32-.02-.493.14-.653.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.987-2.373-.26-.627-.523-.543-.72-.553-.187-.01-.4-.01-.613-.01a1.18 1.18 0 0 0-.853.4c-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.463 4.827.763.33 1.36.527 1.824.674.766.244 1.463.21 2.014.127.614-.092 1.89-.773 2.157-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z"/>
        </svg>
      </a>
    </section>
  )
}