import { skillGroups } from '../data/skills.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" eyebrow="Skills" title="Tech stack" />
        <div className="skills">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 70} className="card skill-card">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((s) => (
                  <li
                    key={s.name}
                    className="skill"
                    style={s.color ? { '--ic': s.color, '--ic-dark': s.colorDark || s.color } : undefined}
                  >
                    <s.icon aria-hidden="true" />
                    {s.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
