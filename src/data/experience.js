import capaciti from '../assets/orgs/capaciti.webp'
import icep from '../assets/orgs/icep.webp'
import tut from '../assets/orgs/tut.webp'

const m = (code, name, credits) => ({ code, name, credits })

// Chronological: oldest first, current last.
export const timeline = [
  {
    id: 'diploma',
    type: 'education',
    logo: tut,
    logoAlt: 'Tshwane University of Technology logo',
    title: 'Diploma in Informatics (DPIF20)',
    org: 'Tshwane University of Technology (TUT)',
    url: 'https://www.tut.ac.za/',
    period: 'Completed 2023',
    meta: '360 credits · NQF Level 6',
    modulesTitle: 'View all modules',
    modules: [
      {
        title: 'First year · 120 credits · NQF Level 5',
        items: [
          m('16E105X', 'Communication for Academic Purpose', 10),
          m('INF125D', 'Information Literacy', 3),
          m('LFS125X', 'Life Skills', 2),
          m('CGA115D', 'Computing Fundamentals A', 15),
          m('COH115D', 'Computational Mathematics', 15),
          m('PPA115D', 'Principles of Programming A', 15),
          m('BCM115D', 'Business Cost Management', 15),
          m('BFS115D', 'Business Fundamentals', 15),
          m('CGB115D', 'Computing Fundamentals B', 15),
          m('PPB115D', 'Principles of Programming B', 15),
        ],
      },
      {
        title: 'Second year · First semester · 120 credits (full year) · NQF Level 6',
        items: [
          m('BUA216D', 'Business Analysis A', 15),
          m('DBA216D', 'Database Management Systems A', 15),
          m('SIS216D', 'Introduction to Strategic Information Systems', 15),
          m('SYA216D', 'System Analysis A', 15),
        ],
      },
      {
        title: 'Second year · Second semester',
        items: [
          m('BUB216D', 'Business Analysis B', 15),
          m('DBB216D', 'Database Management Systems B', 15),
          m('ITP216D', 'IT Project Management A', 15),
          m('SYB216D', 'System Analysis B', 15),
        ],
      },
      {
        title: 'Third year · First semester · 120 credits (full year) · NQF Level 6',
        items: [
          m('IEA316D', 'Introduction to Enterprise Architecture', 15),
          m('ISD316D', 'Information System Deployment', 15),
          m('ITP316D', 'IT Project Management B', 15),
          m('PCT316D', 'Process Testing', 15),
        ],
      },
      {
        title: 'Third year · Second semester',
        items: [m('WII316D', 'Work-Integrated Learning', 60)],
      },
    ],
  },
  {
    id: 'icep',
    type: 'work',
    logo: icep,
    logoAlt: 'ICEP logo',
    title: 'Business Analyst | Scrum Master Intern',
    org: 'Informatics Community Engagement Programme (ICEP)',
    url: 'https://www.icep.co.za/',
    location: 'Soshanguve',
    period: 'Feb 2023 – Jul 2023',
    meta: '6 months',
    bullets: [
      'Documented business requirements, ran gap analyses and wrote user stories, workflows and process diagrams.',
      'Facilitated Agile ceremonies, removed blockers and tracked sprint progress in Trello.',
      'Kept stakeholders informed so the development team stayed focused on delivery.',
    ],
  },
  {
    id: 'capaciti',
    type: 'work',
    logo: capaciti,
    logoAlt: 'CAPACITI (UVU Africa) logo',
    title: 'Data Analytics Intern',
    org: 'CAPACITI (UVU Africa)',
    url: 'https://uvuafrica.com/capaciti/',
    location: 'Johannesburg',
    period: 'Mar 2024 – Nov 2024',
    meta: '9 months',
    bullets: [
      'Collected, cleaned and analysed data from multiple sources to produce actionable insights.',
      'Wrote SQL queries and built interactive dashboards for real-time performance reporting.',
      'Built predictive models and visualisations with Python and statistical techniques.',
      'Presented findings to stakeholders to support data-driven decisions.',
    ],
  },
  {
    id: 'advanced-diploma',
    type: 'education',
    current: true,
    logo: tut,
    logoAlt: 'Tshwane University of Technology logo',
    title: 'Advanced Diploma in Informatics (ADIF20)',
    org: 'Tshwane University of Technology (TUT)',
    url: 'https://www.tut.ac.za/',
    period: 'Currently studying',
    meta: '120 credits · NQF Level 7',
    note: 'Modules are offered in either the first or second year, as determined by the Head of Department.',
    modulesTitle: 'View all modules',
    modules: [
      {
        title: 'First semester',
        items: [
          m('BAA117V', 'Business Analysis and Application', 15),
          m('ITM117V', 'Information and Technology Management', 15),
          m('KWM117V', 'Knowledge Management', 15),
          m('PIF117V', 'Principles of Research', 15),
        ],
      },
      {
        title: 'Second semester',
        items: [
          m('IAR117V', 'Information Systems Architecture', 15),
          m('ISR117V', 'Information System Research', 15),
          m('ITP117V', 'Information Technology Project Management', 15),
          m('SIS117V', 'Strategic Information Systems', 15),
        ],
      },
    ],
  },
]
