import type { Metadata } from 'next'
import Article from '../components/Article'
import Picture from '../components/Picture'
import { getAllProjects } from '@/lib/projects'
import { awards, publications, skills } from '@/data/about'
import { EMAIL, GITHUB, LINKEDIN, SITE_URL, formatMonth } from '@/lib/site'

/*
 * Print layout used to generate the PDF portfolio (npm run pdf). Not linked from the
 * site; visitors get the PDF instead.
 */
export const metadata: Metadata = {
  title: 'Portfolio (print)',
  robots: { index: false, follow: false },
}

const OWN = /^## (What I Built|What We Built|My Contributions|What I Did|What I Personally Worked On|Design)\b/
const RESULT = /^## (Results?|Demonstrated Results|Experimental Validation|Engineering Validation|Functional Testing|Results Snapshot|Key Outcomes|Outcome)\b/

/** Keeps the overview, my part and the results of a project page, in that order. */
function summarize(content: string, cover?: string) {
  // The cover is already shown above the text, so drop the same figure and its caption.
  if (cover) content = content.replace(new RegExp(`!\\[[^\\]]*\\]\\(${cover.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)\\n(\\*[^\\n]*\\*\\n)?`, 'g'), '')
  const parts = content.split(/\n(?=## )/).map((p) => p.replace(/\n---\s*$/gm, '').trim())
  const pick = (re: RegExp) => parts.find((p) => re.test(p))
  return [pick(/^## Overview\b/), pick(OWN), pick(RESULT)].filter(Boolean).join('\n\n')
}

const strip = (u: string) => u.replace(/^https?:\/\//, '')

export default function PortfolioPrint() {
  const projects = getAllProjects()
  return (
    <div className="print-doc">
      <section className="print-cover">
        <p className="eyebrow">Portfolio</p>
        <h1>Josh Visser</h1>
        <p className="print-lead">
          Master’s student in Electrical and Computer Engineering at the University of Waterloo,
          working on radar sensing and electromagnetics with Professor George Shaker.
        </p>
        <ul className="print-contact">
          <li>{EMAIL}</li>
          <li>{strip(LINKEDIN)}</li>
          <li>{strip(GITHUB)}</li>
          <li>{strip(SITE_URL)}</li>
        </ul>
        <h2>Projects</h2>
        <ol className="print-toc">
          {projects.map((p) => (
            <li key={p.slug}>
              <span>{p.frontmatter.title}</span>
              <span className="muted">{p.frontmatter.tag}</span>
            </li>
          ))}
        </ol>
        <p className="muted print-note">
          Each project is summarized here. Full write-ups, with every figure, are at {strip(SITE_URL)}/projects.
        </p>
      </section>

      {projects.map((p) => (
        <section key={p.slug} className="print-project">
          <p className="print-meta">
            {[p.frontmatter.tag, p.frontmatter.date && formatMonth(p.frontmatter.date)].filter(Boolean).join(' · ')}
          </p>
          <h2>{p.frontmatter.title}</h2>
          <p className="print-lead">{p.frontmatter.excerpt}</p>
          <Picture src={`covers/${p.slug}.png`} alt="" className="print-cover-img" priority />
          {p.frontmatter.tech && <p className="print-tech">{p.frontmatter.tech.join(' · ')}</p>}
          <Article source={summarize(p.content, p.frontmatter.image)} eager className="prose print-prose" />
          <p className="print-link muted">Full write-up: {strip(SITE_URL)}/projects/{p.slug}</p>
        </section>
      ))}

      <section className="print-project">
        <h2>Publications</h2>
        <ul className="print-list">
          {publications.map((pub) => (
            <li key={pub.title}>
              <strong>{pub.title}</strong>
              {pub.authors && <span>{pub.authors}</span>}
              <span className="muted">{pub.venue}</span>
            </li>
          ))}
        </ul>
        <h2>Awards and scholarships</h2>
        <ul className="print-list">
          {awards.map((a) => (
            <li key={a.title}><strong>{a.title}</strong> <span className="muted">{a.year}</span></li>
          ))}
        </ul>
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
        </dl>
      </section>
    </div>
  )
}
