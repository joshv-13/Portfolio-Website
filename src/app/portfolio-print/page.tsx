import type { Metadata } from 'next'
import Picture from '../components/Picture'
import { portfolio } from '@/data/portfolio'
import { awards, publications, skills } from '@/data/about'
import { EMAIL, GITHUB, LINKEDIN, SITE_URL } from '@/lib/site'

/*
 * Print layout used to generate the PDF portfolio (npm run pdf). Not linked from the
 * site; visitors get the PDF instead. Content lives in src/data/portfolio.ts.
 */
export const metadata: Metadata = {
  title: 'Portfolio (print)',
  robots: { index: false, follow: false },
}

const strip = (u: string) => u.replace(/^https?:\/\//, '')

export default function PortfolioPrint() {
  return (
    <div className="print-doc">
      <section className="print-cover">
        <p className="eyebrow">Portfolio</p>
        <h1>Josh Visser</h1>
        <p className="print-lead">
          Master’s student in Electrical and Computer Engineering at the University of Waterloo. I
          work on small radars that can tell when someone has fallen, recognize a wave of the hand or
          see around a blind corner, and on the antennas that make them work.
        </p>
        <ul className="print-contact">
          <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li><a href={SITE_URL}>{strip(SITE_URL)}</a></li>
          <li><a href={LINKEDIN}>LinkedIn</a></li>
          <li><a href={GITHUB}>GitHub</a></li>
        </ul>

        <div className="print-explainer">
          <h2>The radar behind most of these projects</h2>
          <p>
            An FMCW radar sends a short signal whose frequency sweeps upward, here from 58 to 63.5 GHz,
            and listens for the echo. The echo’s delay gives distance, the small shift in its phase from
            one sweep to the next gives speed, and comparing what two antennas receive gives direction.
            Together they show where people are and how they move, without a camera.{' '}
            <a href={`${SITE_URL}/how-radar-works`}>Try the interactive version.</a>
          </p>
        </div>

        <h2>Projects</h2>
        <ol className="print-toc">
          {portfolio.map((p) => (
            <li key={p.slug}>
              <a href={`#${p.slug}`}>{p.title}</a>
              <span className="muted">{p.context.split(' · ')[0]}</span>
            </li>
          ))}
        </ol>
      </section>

      {portfolio.map((p) => {
        const url = `${SITE_URL}/projects/${p.slug}`
        return (
          <section key={p.slug} id={p.slug} className="print-project">
            <header className="print-project-head">
              <p className="print-meta">{p.context}</p>
              <a className="print-web" href={url}>Full write-up ↗</a>
            </header>
            <h2><a href={url}>{p.title}</a></h2>
            <p className="print-built"><strong>What I built.</strong> {p.built}</p>
            {p.role && <p className="print-role">{p.role}</p>}

            <div className={p.table ? 'print-grid' : undefined}>
              <div>
                <h3>How I did it</h3>
                <ul className="print-how">{p.how.map((h) => <li key={h}>{h}</li>)}</ul>
              </div>
              {p.table && (
                <div>
                  <h3>Results</h3>
                  <table className="print-table">
                    <thead><tr>{p.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                    <tbody>
                      {p.table.rows.map((r, i) => (
                        <tr key={r[0]} className={i === p.table!.highlight ? 'is-best' : undefined}>
                          {r.map((c, j) => <td key={j}>{c}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {p.table.caption && <p className="print-caption">{p.table.caption}</p>}
                </div>
              )}
            </div>

            <div className={`print-figures n${p.figures.length}`}>
              {p.figures.map((f) => (
                <figure key={f.src} className={f.wide ? 'is-wide' : undefined}>
                  <Picture src={f.src} alt={f.caption} priority />
                  <figcaption>{f.caption}</figcaption>
                </figure>
              ))}
            </div>

            <p className="print-why"><strong>Why it’s interesting.</strong> {p.why}</p>
          </section>
        )
      })}

      <section className="print-project print-back">
        <h2>Publications</h2>
        <ul className="print-list">
          {publications.map((pub) => (
            <li key={pub.title}>
              <strong>{pub.link ? <a href={pub.link}>{pub.title}</a> : pub.title}</strong>
              <span className="muted">{[pub.authors, pub.venue].filter(Boolean).join(' · ')}</span>
            </li>
          ))}
        </ul>
        <div className="print-grid">
          <div>
            <h2>Awards and scholarships</h2>
            <ul className="print-list">
              {awards.map((a) => <li key={a.title}><span>{a.title}</span><span className="muted">{a.year}</span></li>)}
            </ul>
          </div>
          <div>
            <h2>Skills</h2>
            <dl className="skills">
              {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
    </div>
  )
}
