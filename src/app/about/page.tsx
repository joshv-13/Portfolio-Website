import type { Metadata } from 'next'
import Picture from '../components/Picture'
import { awards, experience, publications, skills } from '@/data/about'
import { RESUME } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: 'Background, experience, publications and awards of radar sensing researcher Josh Visser.',
}

/** Bolds Josh's name in an author list. */
function Authors({ names }: { names: string }) {
  const [before, after] = names.split('J. Visser')
  return <p className="muted">{before}<strong>J. Visser</strong>{after}</p>
}

export default function AboutPage() {
  return (
    <div className="wrap page about">
      <section id="biography" className="about-intro">
        <div className="about-intro-text">
          <h1>About me</h1>
          <p>
            I’m a master’s student in Electrical and Computer Engineering at the University of
            Waterloo, where I work with Professor George Shaker on radar sensing and
            electromagnetics. I previously completed my degree in Biomedical Engineering at the
            University of Guelph.
          </p>
          <p>
            My research brings together RF hardware, signal processing, and machine learning to
            explore how wireless systems can sense and understand the world around us. From
            monitoring human activity to developing new sensing capabilities, I enjoy taking ideas
            from simulation and prototypes to experiments that test how they work in practice.
          </p>
          <p>
            Outside of engineering, I love skiing, climbing, golfing, diving, and staying active.
            I’m always looking for opportunities to travel, spend time in nature, and explore
            somewhere new. Photography gives me a way to capture some of the beautiful places I get
            to visit and the moments I want to remember.
          </p>
          <a className="button" href={RESUME} target="_blank" rel="noopener">Read my résumé</a>
        </div>
        <Picture src="biography-home.png" alt="Josh Visser in Venice" sizes="(min-width: 800px) 36vw, 100vw" priority />
      </section>

      <div className="about-grid">
      <section id="skills" className="about-section">
        <h2>Skills</h2>
        <div className="scroll-box" tabIndex={0} role="region" aria-label="Skills">
          <dl className="skills">
            {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="experience" className="about-section">
        <h2>Experience</h2>
        <div className="scroll-box" tabIndex={0} role="region" aria-label="Experience">
          <ol className="entries timeline">
            {experience.map((item) => (
              <li key={item.date + item.title}>
                <p className="timeline-date">{item.date}</p>
                <div>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.org}</p>
                  <ul>{item.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="publications" className="about-section">
        <h2>Publications</h2>
        <div className="scroll-box" tabIndex={0} role="region" aria-label="Publications">
          <ul className="entries">
            {publications.map((p) => (
              <li key={p.title}>
                <h3>{p.link ? <a href={p.link} target="_blank" rel="noopener noreferrer">{p.title}</a> : p.title}</h3>
                {p.authors && <Authors names={p.authors} />}
                <p>{p.venue}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="awards" className="about-section">
        <h2>Awards and scholarships</h2>
        <div className="scroll-box" tabIndex={0} role="region" aria-label="Awards and scholarships">
          <ul className="entries timeline">
            {awards.map((a) => (
              <li key={a.title}>
                <p className="timeline-date">{a.year}</p>
                <div>
                  <h3>{a.title}</h3>
                  <p className="muted">{a.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      </div>
    </div>
  )
}
