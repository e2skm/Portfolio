import { FiExternalLink, FiFileText, FiPlay, FiGithub } from 'react-icons/fi'
import { projects } from '../data/projects.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const iconFor = (label) =>
  /code/i.test(label) ? FiGithub : /doc/i.test(label) ? FiFileText : /present/i.test(label) ? FiPlay : FiExternalLink

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading id="projects-title" eyebrow="Projects" title="Selected work">
          Real datasets and real business problems, from raw data to recommendations.
        </SectionHeading>
        <div className="projects">
          {projects.map((p) => (
            <Reveal as="article" className="project card" key={p.id}>
              <div className="project-media">
                <img src={p.image} alt={`${p.title} project illustration`} width="720" height="720" loading="lazy" decoding="async" />
              </div>
              <div className="project-body">
                <span className="chip chip-accent">{p.category}</span>
                <h3>{p.title}</h3>
                <p className="project-sub">{p.subtitle}</p>
                <p>{p.summary}</p>
                <ul className="ticks">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <ul className="tags" aria-label="Technologies used">
                  {p.tags.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
                <details className="more">
                  <summary>Read the full case study</summary>
                  <p>{p.details}</p>
                </details>
                <div className="actions">
                  {p.links.map((l) => {
                    const Icon = iconFor(l.label)
                    return (
                      <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                         className={`btn btn-sm ${l.primary ? 'btn-primary' : 'btn-outline'}`}>
                        <Icon aria-hidden="true" /> {l.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
