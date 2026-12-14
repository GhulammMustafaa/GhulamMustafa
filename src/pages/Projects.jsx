import Badge from '../components/Badge.jsx'
import GlassButton from '../components/GlassButton.jsx'

import ionstackCover from '/ionstack-cover.png'
import resumeCrafterCover from '/resume-cover.jpeg'
import CreovateCover from '/Creovate-cover.png'
import KayanCover from '/Kayan-cover.png'
import WorldTradeCover from '/World-trade-cover.png'

const projects = [
  {
    name: 'IonStack Systems',
    cover: ionstackCover,
    overview: 'Corporate techcompany website built using React, Vite and Tailwind CSS.',
    features: [
      'Responsive Design',
      'Reusable Components',
      'Modern UI',
      'Performance Optimization',
      'GitHub Deployment',
      'Vercel Deployment',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS'],
    live: 'https://github.com/GhulammMustafaa/ionStackDigital.git',
    case: '/ionstack-case',
  },
  {
    name: 'Building Kayan',
    cover: KayanCover,
    overview: 'Bilingual architectural design and contracting website built using React and Vite.',
    features: [
      'Arabic & English',
      'RTL & LTR Support',
      'Interactive Galleries',
      'Project Detail Pages',
      'Responsive Design',
      'Contact Form Integration',
    ],
    tech: ['React.js', 'Vite', 'Tailwind CSS'],
    live: 'https://github.com/GhulammMustafaa/Building-Kayan.git',
    case: '/Kayan-case',
  },
  {
    name: 'World Trade for Computers',
    cover: WorldTradeCover,
    overview: 'Shopify e-commerce store redesign for computer products and technology accessories.',
    features: [
      'Custom Shopify Theme',
      'Product Catalog Management',
      'Deals & Best Sellers',
      'Advanced Navigation',
      'Responsive Design',
      'Custom Liquid Components',
    ],
    tech: ['Shopify', 'Liquid', 'CSS', 'JavaScript'],
    case: '/WorldTrade-case',
  },
  {
    name: 'Resume Crafter',
    cover: resumeCrafterCover,
    overview: 'Dynamic resume builder with PDF export functionality.',
    features: [
      'Multi-step Form',
      'PDF Export',
      'MySQL Integration',
      'Validation',
      'Dynamic Resume Generation',
      'Selected for Final Project Exhibition',
    ],
    tech: ['PHP', 'MySQL', 'JavaScript'],
    live: 'https://github.com/GhulammMustafaa/Resume-Crafter.git',
    case: '/Resume-case',
  },
   {
    name: 'Creovate Marketing Agency',
    cover: CreovateCover,
    overview: 'Website developed for a digital marketing agency.',
    features: [
      'Contact form integration',
      'Seo Optimization',
      'Responsive UI',
      'Modern Layout',
      'Fast Loading',
      'Cross Device Compatibility',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://github.com/GhulammMustafaa/Creovate.git',
    case: '/Creovate-case',
  },
]

export default function Projects() {
  return (
    <>
      <div className="wrap page-hero">
        <div className="eyebrow">Projects</div>
        <h1>Featured Work</h1>
        <p>A closer look at what I've built, deployed and shipped.</p>
      </div>

      <section className="section tight">
        <div className="wrap">
          <div className="project-grid">
            {projects.map((p) => (
              <div className="project-card" key={p.name}>
                <div className="project-thumb project-mockup">
                  <img src={p.cover} alt={p.name} loading="lazy" />
                </div>
                <div className="project-body">
                  <h3>{p.name}</h3>
                  <p>{p.overview}</p>
                  <ul className="feature-list">
                    {p.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <div className="chip-group">
                    {p.tech.map((t) => <Badge key={t}>{t}</Badge>)}
                  </div>
                  <div className="project-actions">
                    <GlassButton
                      href={p.live}
                      size="small"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Github
                    </GlassButton>

                    <GlassButton
                      href={p.case}
                      variant="ghost"
                      size="small"
                    >
                      View Case Study
                    </GlassButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
