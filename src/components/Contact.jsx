import { useState } from 'react'
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { site } from '../data/site.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const canSend = Boolean(site.formspreeId || site.email)

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data._gotcha) return // honeypot: bots fill this hidden field

    if (site.formspreeId) {
      setStatus('sending')
      try {
        const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: data.name, email: data.email, message: data.message }),
        })
        if (!res.ok) throw new Error('bad response')
        setStatus('sent'); form.reset()
      } catch { setStatus('error') }
    } else if (site.email) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`)
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`)
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    }
  }

  const links = [
    site.email && { icon: FiMail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: FiLinkedin, label: 'LinkedIn', value: 'itumeleng-sekoma', href: site.linkedin },
    { icon: FiGithub, label: 'GitHub', value: 'e2skm', href: site.github },
    site.whatsapp && { icon: FaWhatsapp, label: 'WhatsApp', value: 'Send a message', href: `https://wa.me/${site.whatsapp}` },
    { icon: FiDownload, label: 'Résumé', value: 'Download PDF', href: site.resume, download: true },
  ].filter(Boolean)

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" eyebrow="Contact" title="Let’s work together">
          I&apos;m actively looking for a full-time data, analytics or business-analysis role.
          Send me a message and I&apos;ll reply as soon as I can.
        </SectionHeading>

        <div className="contact-grid">
          <Reveal as="ul" className="contact-links">
            {links.map((l) => (
              <li key={l.label}>
                <a className="card contact-link" href={l.href}
                   {...(l.download ? { download: 'Itumeleng_Sekoma_Resume.pdf' } : l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <l.icon aria-hidden="true" />
                  <span><strong>{l.label}</strong><small>{l.value}</small></span>
                </a>
              </li>
            ))}
          </Reveal>

          <Reveal as="form" className="card form" onSubmit={onSubmit} aria-describedby="form-status">
            <label>Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>Message
              <textarea name="message" rows="5" required />
            </label>
            <input name="_gotcha" type="text" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
            <button className="btn btn-primary" type="submit" disabled={status === 'sending' || !canSend}>
              <FiSend aria-hidden="true" /> {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p id="form-status" role="status" className={`form-status ${status}`}>
              {status === 'sent' && 'Thank you! Your message has been sent.'}
              {status === 'error' && 'Something went wrong. Please try LinkedIn or email instead.'}
              {!canSend && 'The form is not configured yet. Please use LinkedIn or GitHub for now.'}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
