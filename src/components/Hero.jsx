import { FiArrowRight, FiDownload, FiMapPin } from 'react-icons/fi'
import { FaAws } from 'react-icons/fa'
import profile from '../assets/profile.webp'
import { site } from '../data/site.js'
import useTyped from '../hooks/useTyped.js'

export default function Hero() {
  const typed = useTyped(site.tools)
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="availability">
            <span className="pulse" aria-hidden="true" />
            Open to full-time opportunities
            <span className="sep" aria-hidden="true">·</span>
            <FiMapPin aria-hidden="true" /> {site.location}
          </p>
          <h1 id="hero-title">
            Hi, I&apos;m <span className="grad">{site.name}</span>
          </h1>
          <p className="hero-role">{site.title}</p>
          <p className="hero-lead">
            Informatics graduate and <strong>AWS Certified Solutions Architect – Associate</strong>.
            I turn messy data and unclear requirements into dashboards, models and decisions that
            teams can act on.
          </p>
          <p className="typed" aria-live="off">
            <span className="typed-label">I work with</span>
            <span className="typed-text">{typed}</span>
            <span className="caret" aria-hidden="true" />
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#projects">
              View my work <FiArrowRight aria-hidden="true" />
            </a>
            <a className="btn btn-outline" href={site.resume} download="Itumeleng_Sekoma_Resume.pdf">
              <FiDownload aria-hidden="true" /> Download résumé
            </a>
            <a className="btn btn-ghost" href="#contact">Contact me</a>
          </div>
        </div>

        <div className="hero-photo">
          <div className="photo-frame">
            <img src={profile} alt={`Portrait of ${site.name}`} width="900" height="1125" fetchPriority="high" />
          </div>
          <div className="photo-badge">
            <FaAws aria-hidden="true" />
            <span>
              <strong>AWS Certified</strong>
              Solutions Architect
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
