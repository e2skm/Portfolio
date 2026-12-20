import { FiAward, FiBookOpen, FiBriefcase, FiCode } from 'react-icons/fi'
import { certificates } from '../data/certificates.js'
import { projects } from '../data/projects.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function About() {
  const stats = [
    { icon: FiAward, value: '2', label: 'AWS certifications' },
    { icon: FiBriefcase, value: '2', label: 'Industry internships' },
    { icon: FiCode, value: String(projects.length), label: 'Case-study projects' },
    { icon: FiBookOpen, value: `${certificates.length}+`, label: 'Certificates & badges' },
  ]
  return (
    <section id="about" className="section alt" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" eyebrow="About" title="Turning information into decisions" />
        <div className="about-grid">
          <Reveal className="about-text">
            <p>
              My journey into data began with a simple question: <em>how can we make better decisions
              with the information we already have?</em> I explored it through a Diploma in Informatics
              at TUT and two internships, where I cleaned and modelled data, built SQL-driven
              dashboards and worked in Agile teams as both a business analyst and a Scrum Master.
            </p>
            <p>
              I&apos;m patient with messy datasets, persistent when troubleshooting, and comfortable
              explaining findings to technical and non-technical audiences. Alongside SQL, Python, R
              and Power BI, I&apos;ve earned AWS Certified Solutions Architect – Associate and Cloud
              Practitioner credentials and I build my own tools with React.
            </p>
            <p>
              I&apos;m now looking for a full-time role where I can apply analytical thinking,
              dashboarding and cloud fundamentals to support organisational goals while growing into
              a more strategic contributor.
            </p>
          </Reveal>
          <ul className="stats">
            {stats.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 80} className="stat">
                <s.icon aria-hidden="true" />
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
