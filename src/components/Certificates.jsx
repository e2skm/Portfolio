import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiX, FiZoomIn } from 'react-icons/fi'
import { categories, certificates } from '../data/certificates.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const LIMIT = 12
const catById = Object.fromEntries(categories.map((c) => [c.id, c]))
const featured = certificates.filter((c) => catById[c.categoryId]?.featured)
const rest = certificates.filter((c) => !catById[c.categoryId]?.featured)
const tabs = categories.filter((c) => !c.featured && rest.some((r) => r.categoryId === c.id))

function Card({ cert, onOpen, large }) {
  return (
    <button type="button" className={`cert ${large ? 'cert-large' : ''}`} onClick={onOpen}
            aria-label={`View ${cert.title} certificate`}>
      <span className="cert-img">
        <img src={cert.src} alt="" loading="lazy" decoding="async" />
        <span className="cert-zoom" aria-hidden="true"><FiZoomIn /></span>
      </span>
      <span className="cert-title">{cert.title}</span>
      <span className="cert-issuer">{catById[cert.categoryId]?.issuer}</span>
    </button>
  )
}

function Lightbox({ list, index, setIndex, onClose }) {
  const cert = list[index]
  const closeRef = useRef(null)
  const prev = useCallback(() => setIndex((i) => (i - 1 + list.length) % list.length), [list.length, setIndex])
  const next = useCallback(() => setIndex((i) => (i + 1) % list.length), [list.length, setIndex])

  useEffect(() => {
    const opener = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab') { // keep focus inside the dialog
        const f = document.querySelectorAll('.lightbox button, .lightbox a')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      opener?.focus?.()
    }
  }, [onClose, prev, next])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={cert.title} onClick={onClose}>
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="lb-btn lb-close" onClick={onClose} aria-label="Close"><FiX /></button>
        <button className="lb-btn lb-prev" onClick={prev} aria-label="Previous certificate"><FiChevronLeft /></button>
        <img src={cert.src} alt={`${cert.title} certificate`} />
        <button className="lb-btn lb-next" onClick={next} aria-label="Next certificate"><FiChevronRight /></button>
        <div className="lb-caption">
          <strong>{cert.title}</strong>
          <span>{catById[cert.categoryId]?.issuer} · {index + 1} / {list.length}</span>
          {cert.link && (
            <a href={cert.link.href} target="_blank" rel="noopener noreferrer">
              {cert.link.label} <FiExternalLink aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Certificates() {
  const [tab, setTab] = useState('all')
  const [expanded, setExpanded] = useState(false)
  const [open, setOpen] = useState(null) // { list, index }

  const filtered = useMemo(() => (tab === 'all' ? rest : rest.filter((c) => c.categoryId === tab)), [tab])
  const visible = expanded ? filtered : filtered.slice(0, LIMIT)
  const lightboxList = open?.source === 'featured' ? featured : visible

  return (
    <section id="certificates" className="section alt" aria-labelledby="cert-title">
      <div className="container">
        <SectionHeading id="cert-title" eyebrow="Certifications" title="Certificates & badges">
          {certificates.length} credentials across cloud, data and AI. Click any card to view it full size.
        </SectionHeading>

        <h3 className="subhead">Featured credentials</h3>
        <div className="cert-featured">
          {featured.map((c, i) => (
            <Reveal key={c.id} delay={i * 80}>
              <Card cert={c} large onOpen={() => setOpen({ source: 'featured', index: i })} />
            </Reveal>
          ))}
        </div>

        <h3 className="subhead">All other certificates</h3>
        <div className="tabs" role="tablist" aria-label="Filter certificates by provider">
          {[{ id: 'all', label: 'All' }, ...tabs].map((t) => {
            const count = t.id === 'all' ? rest.length : rest.filter((c) => c.categoryId === t.id).length
            return (
              <button key={t.id} role="tab" aria-selected={tab === t.id}
                      className={`tab ${tab === t.id ? 'on' : ''}`}
                      onClick={() => { setTab(t.id); setExpanded(false) }}>
                {t.label} <span className="count">{count}</span>
              </button>
            )
          })}
        </div>

        <div className="cert-grid" role="tabpanel">
          {visible.map((c, i) => (
            <Card key={c.id} cert={c} onOpen={() => setOpen({ source: 'grid', index: i })} />
          ))}
        </div>

        {filtered.length > LIMIT && (
          <div className="center">
            <button className="btn btn-outline" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
              {expanded ? 'Show fewer' : `Show all ${filtered.length}`}
            </button>
          </div>
        )}
      </div>

      {open && (
        <Lightbox
          list={lightboxList}
          index={open.index}
          setIndex={(fn) => setOpen((o) => ({ ...o, index: typeof fn === 'function' ? fn(o.index) : fn }))}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  )
}
