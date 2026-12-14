import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Loader from './components/Loader.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Experience from './pages/Experience.jsx'
import Projects from './pages/Projects.jsx'
import Skills from './pages/Skills.jsx'
import Contact from './pages/Contact.jsx'
import Resume from './pages/Resume.jsx'
import IonstackCaseStudy from './pages/Icase.jsx'
import ResumeCrafterCaseStudy from './pages/Rcase.jsx'
import CreovateCaseStudy from './pages/Ccase.jsx'
import KayanCaseStudy from './pages/Kcase.jsx'
import WorldTradeCaseStudy from './pages/Wcase.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Minimum time the loader stays visible, so it doesn't just flash on fast
// connections. Bump this up if you want a longer splash moment.
const MIN_LOADER_MS = 1400

export default function App() {
  const [loading, setLoading] = useState(true)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const start = Date.now()

    const finish = () => {
      const elapsed = Date.now() - start
      const remaining = Math.max(MIN_LOADER_MS - elapsed, 0)
      setTimeout(() => {
        setFading(true)
        setTimeout(() => {
          setLoading(false)
          document.body.style.overflow = ''
        }, 500) // matches CSS fade-out duration
      }, remaining)
    }

    if (document.readyState === 'complete') {
      finish()
    } else {
      window.addEventListener('load', finish)
      return () => window.removeEventListener('load', finish)
    }
  }, [])

  return (
    <>
      {loading && <Loader fading={fading} />}
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/ionstack-case" element={<IonstackCaseStudy />} />
          <Route path="/Resume-case" element={<ResumeCrafterCaseStudy />} />
          <Route path="/Creovate-case" element={<CreovateCaseStudy />} />
          <Route path="/Kayan-case" element={<KayanCaseStudy />} />
          <Route path="/WorldTrade-case"element={<WorldTradeCaseStudy />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}