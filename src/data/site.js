// Single place for personal details. Email / WhatsApp come from the .env file.
export const site = {
  name: 'Itumeleng Sekoma',
  firstName: 'Itumeleng',
  title: 'Data Analyst & Business Analyst',
  location: 'South Africa',
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  // Contact form endpoint: https://formspree.io/f/xpprkdwl (can be overridden in .env)
  formspreeId: import.meta.env.VITE_FORMSPREE_ID || 'xpprkdwl',
  github: 'https://github.com/e2skm',
  linkedin: 'https://www.linkedin.com/in/itumeleng-sekoma-633a1a243',
  kaggle: 'https://www.kaggle.com/itumelengsekoma',
  tableau: 'https://public.tableau.com/app/profile/itumeleng.sekoma/vizzes',
  resume: 'documents/Itumeleng_Sekoma_Resume.pdf',
  tools: ['Excel', 'Google Sheets', 'SQL', 'Python', 'R', 'Power BI', 'Tableau', 'AWS'],
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]
