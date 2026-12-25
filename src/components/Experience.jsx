import { timeline } from '../data/experience.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section alt" aria-labelledby="exp-title">
      <div className="container">
        <SectionHeading id="exp-title" eyebrow="Experience" title="Work experience & education">
          My path so far, from first qualification to the present.
        </SectionHeading>
        <ol className="timeline">
          {timeline.map((e) => (
            <Reveal as="li" className={`timeline-item ${e.current ? 'current' : ''}`} key={e.id}>
              <div className="card exp-card">
                <img className="logo" src={e.logo} alt={e.logoAlt} width="64" height="64" loading="lazy" />
                <div className="exp-main">
                  <div className="exp-head">
                    <span className={`chip ${e.type === 'education' ? 'chip-accent' : ''}`}>
                      {e.type === 'education' ? 'Education' : 'Work experience'}
                    </span>
                    {e.current && <span className="chip chip-current">In progress</span>}
                  </div>
                  <h3>{e.title}</h3>
                  <p className="exp-org">
                    <a href={e.url} target="_blank" rel="noopener noreferrer">{e.org}</a>
                    {e.location && (<><span className="sep"> · </span>{e.location}</>)}
                  </p>
                  <p className="exp-period">
                    {e.period} <span>({e.meta})</span>
                  </p>

                  {e.bullets && (
                    <ul className="ticks">
                      {e.bullets.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                  )}

                  {e.modules && (
                    <details className="more modules">
                      <summary>{e.modulesTitle}</summary>
                      {e.note && <p className="module-note">{e.note}</p>}
                      {e.modules.map((g) => (
                        <div className="module-group" key={g.title}>
                          <h4>{g.title}</h4>
                          <ul className="module-list">
                            {g.items.map((it) => (
                              <li key={it.code}>
                                <span className="module-code">{it.code}</span>
                                <span className="module-name">{it.name}</span>
                                <span className="module-credits">{it.credits} cr</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </details>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
