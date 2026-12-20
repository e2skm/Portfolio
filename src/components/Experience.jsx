import { experience, education } from '../data/experience.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section alt" aria-labelledby="exp-title">
      <div className="container">
        <SectionHeading id="exp-title" eyebrow="Experience" title="Work experience & education" />
        <ol className="timeline">
          {experience.map((e) => (
            <Reveal as="li" className="timeline-item" key={e.org}>
              <div className="card exp-card">
                <img className="logo" src={e.logo} alt={`${e.org} logo`} width="64" height="64" loading="lazy" />
                <div>
                  <h3>{e.role}</h3>
                  <p className="exp-org">
                    <a href={e.url} target="_blank" rel="noopener noreferrer">{e.org}</a>
                    <span className="sep"> · </span>{e.location}
                  </p>
                  <p className="exp-period">{e.period} <span>({e.duration})</span></p>
                  <ul className="ticks">
                    {e.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" className="timeline-item">
            <div className="card exp-card">
              <img className="logo" src={education.logo} alt={`${education.school} logo`} width="64" height="64" loading="lazy" />
              <div>
                <h3>{education.qualification}</h3>
                <p className="exp-org">{education.school}</p>
                <p className="exp-period">{education.completed}</p>
                <ul className="tags" aria-label="Focus areas">
                  {education.focus.map((f) => <li key={f} className="chip">{f}</li>)}
                </ul>
              </div>
            </div>
          </Reveal>
        </ol>
      </div>
    </section>
  )
}
