import details from './projectDetails.json'
import technical from '../assets/projects/technical-services.webp'
import kalafong from '../assets/projects/kalafong-hospital.webp'
import telco from '../assets/projects/telco-churn.webp'
import retail from '../assets/projects/online-retail.webp'
import superstore from '../assets/projects/super-store.webp'

const doc = (f) => `documents/${f}`

// `details` holds your original full write-ups; `summary` + `highlights` are the
// scannable version recruiters read first. Edit freely.
export const projects = [
  {
    id: 'telco-churn',
    title: 'Telco Customer Churn',
    subtitle: 'EDA & predictive model',
    category: 'Data Science',
    image: telco,
    summary:
      'End-to-end churn prediction in R: cleaned telecom data, found the highest-risk customer segments and tuned a Random Forest to catch more churners.',
    highlights: [
      '+46% churn-detection sensitivity by optimising the classification threshold',
      'High-risk segments: month-to-month contracts and fibre-optic users',
      'Delivered a targeted retention list instead of generic marketing',
    ],
    tags: ['R', 'Random Forest', 'EDA', 'Google Data Analytics framework'],
    details: details['telco-churn'],
    links: [
      { label: 'Live report', href: 'https://e2skm.github.io/Data-Analytics-with-R/telco_customer_churn_case_study/', primary: true },
      { label: 'Code', href: 'https://github.com/e2skm/Data-Analytics-with-R/tree/main/telco_customer_churn_case_study' },
    ],
  },
  {
    id: 'online-retail',
    title: 'Online Retail',
    subtitle: 'Growth & inventory analysis',
    category: 'Data Analytics',
    image: retail,
    summary:
      'Python analysis of 540,000+ UK e-commerce transactions to find growth drivers, seasonality and the best international markets.',
    highlights: [
      'Built a cleaning pipeline: removed 135,000+ records with no customer ID and ~9,000 returns/adjustments',
      'Q4 revenue nearly double the yearly average; Netherlands and EIRE top export markets',
      '3 recommendations: holiday inventory scaling, international marketing, RFM loyalty programme',
    ],
    tags: ['Python', 'Data cleaning', 'Aggregation & analysis', 'RFM'],
    details: details['online-retail'],
    links: [
      { label: 'Live report', href: 'https://e2skm.github.io/Data-Analytics-in-Python/online_retail_ii_case_study/', primary: true },
      { label: 'Code', href: 'https://github.com/e2skm/Data-Analytics-in-Python/tree/main/online_retail_ii_case_study' },
    ],
  },
  {
    id: 'super-store',
    title: 'Super Store',
    subtitle: 'Revenue analysis & dashboards',
    category: 'BI & SQL',
    image: superstore,
    summary:
      'SQL Server + Power BI sales analytics solution: cleaned raw CSV data in SQL, then built Executive, Sales and Profitability dashboards.',
    highlights: [
      'Followed the full Ask → Prepare → Process → Analyse → Share → Act lifecycle',
      'Tracked sales, profit, margin, seasonality and top products',
      'Showed how discounting compresses margin and recommended pricing changes',
    ],
    tags: ['SQL Server', 'Power BI', 'Data modelling', 'Storytelling'],
    details: details['super-store'],
    links: [
      { label: 'View dashboards', href: 'https://app.powerbi.com/links/CcUg8fv1oG?ctid=3df74539-9453-4d03-bb9d-b9102cb9ce9c&pbi_source=linkShare&bookmarkGuid=ec478b57-c4d2-464e-88d5-105cb11d556a', primary: true },
      { label: 'Documentation', href: doc('Super_Store_Project_Documentation.pdf') },
    ],
  },
  {
    id: 'technical-services',
    title: 'Technical Services System',
    subtitle: 'Issue-reporting platform',
    category: 'Business Analysis',
    image: technical,
    summary:
      'Business Analyst and Scrum Master intern on a service-management system that streamlines technical support requests and workflows.',
    highlights: [
      'Elicited requirements and wrote user stories with acceptance criteria',
      'Mapped processes, ran gap analysis and maintained the product backlog',
      'Facilitated sprint planning, stand-ups, reviews and retrospectives',
    ],
    tags: ['Requirements', 'User stories', 'Scrum', 'Trello'],
    details: details['technical-services'],
    links: [
      { label: 'AI presentation', href: 'https://youtu.be/iFHALqNPTI4', primary: true },
      { label: 'Documentation', href: doc('Technical_Services_Project_Documentation.pdf') },
    ],
  },
  {
    id: 'kalafong-hospital',
    title: 'Kalafong Provincial Tertiary Hospital',
    subtitle: 'Database system for a public hospital',
    category: 'Business Analysis',
    image: kalafong,
    summary:
      'Business Analyst on a project to replace a paper-based patient system with online registration and booking.',
    highlights: [
      'Problem: lost files and two-hour consultation queues from handwritten records',
      'Evaluated alternative solutions with the system analyst and database designer',
      'Supported change management and prioritised technical requirements',
    ],
    tags: ['Business analysis', 'Change management', 'Database design'],
    details: details['kalafong-hospital'],
    links: [
      { label: 'AI presentation', href: 'https://youtu.be/UIKb34aiH1c', primary: true },
      { label: 'Documentation', href: doc('Kalafong_Hospital_Project_Documentation.pdf') },
    ],
  },
]
