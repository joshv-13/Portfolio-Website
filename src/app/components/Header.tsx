'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/photography', label: 'Photography' },
  { href: '/contact', label: 'Contact' },
]

/** Sections of the About page, in page order, for the About dropdown. */
export const aboutSections = [
  { id: 'biography', label: 'Biography' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'publications', label: 'Publications' },
  { id: 'awards', label: 'Awards' },
]

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const aboutRef = useRef<HTMLDivElement>(null)
  const close = () => { setOpen(false); setAboutOpen(false) }

  // Close the About dropdown on a click anywhere outside it.
  useEffect(() => {
    if (!aboutOpen) return
    const onDown = (e: PointerEvent) => {
      if (!aboutRef.current?.contains(e.target as Node)) setAboutOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [aboutOpen])

  return (
    <header className="site-header" onKeyDown={(e) => e.key === 'Escape' && (aboutOpen ? setAboutOpen(false) : close())}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="wrap site-header-row">
        <Link href="/" className="site-name" onClick={close}>Josh Visser</Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Main">
          {links.map(({ href, label }) => {
            const current = pathname.startsWith(href) ? 'page' : undefined
            if (href !== '/about')
              return <Link key={href} href={href} onClick={close} aria-current={current}>{label}</Link>
            return (
              <div
                key={href}
                ref={aboutRef}
                className={aboutOpen ? 'nav-group is-open' : 'nav-group'}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setAboutOpen(false) }}
              >
                <Link href={href} onClick={close} aria-current={current}>{label}</Link>
                <button
                  type="button"
                  className="nav-toggle"
                  aria-expanded={aboutOpen}
                  aria-controls="about-menu"
                  aria-label="About sections"
                  onClick={() => setAboutOpen(!aboutOpen)}
                >
                  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                </button>
                <ul id="about-menu" className="nav-menu">
                  {aboutSections.map((s) => (
                    <li key={s.id}><Link href={`/about#${s.id}`} onClick={close}>{s.label}</Link></li>
                  ))}
                </ul>
              </div>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
