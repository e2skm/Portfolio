import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SiKaggle } from 'react-icons/si'
import { FaWhatsapp, FaChartLine } from 'react-icons/fa'
import { site } from '../data/site.js'

export default function Footer() {
  const socials = [
    { icon: FiGithub, label: 'GitHub', href: site.github },
    { icon: FiLinkedin, label: 'LinkedIn', href: site.linkedin },
    { icon: SiKaggle, label: 'Kaggle', href: site.kaggle },
    { icon: FaChartLine, label: 'Tableau Public', href: site.tableau },
    site.email && { icon: FiMail, label: 'Email', href: `mailto:${site.email}` },
    site.whatsapp && { icon: FaWhatsapp, label: 'WhatsApp', href: `https://wa.me/${site.whatsapp}` },
  ].filter(Boolean)
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <ul className="socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} aria-label={s.label} title={s.label}
                 {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <s.icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p className="built">Designed &amp; built with React and Vite.</p>
      </div>
    </footer>
  )
}
