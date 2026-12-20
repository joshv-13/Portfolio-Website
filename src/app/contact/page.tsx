import type { Metadata } from 'next'
import { EMAIL, GITHUB, LINKEDIN, RESUME } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Josh Visser about research, projects or engineering roles.',
}

export default function ContactPage() {
  return (
    <div className="wrap page contact">
      <h1>Get in touch</h1>
      <p className="lead">For research, project inquiries or anything else, send a note and I’ll reply when I can.</p>
      <a className="closing-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <ul className="contact-links">
        <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a><span>Work history and messages</span></li>
        <li><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a><span>Code, including this site</span></li>
        <li><a href={RESUME} target="_blank" rel="noopener">Résumé</a><span>PDF, two pages</span></li>
      </ul>
      <p className="muted">Based in Toronto, Canada</p>
    </div>
  )
}
