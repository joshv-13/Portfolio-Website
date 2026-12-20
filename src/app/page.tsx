import Link from 'next/link'
import Picture from './components/Picture'
import ProjectCard from './components/ProjectCard'
import RadarField from './components/RadarField'
import RadarView from './components/RadarView'
import { getFeaturedProjects } from '@/lib/projects'
import { EMAIL, PORTFOLIO_PDF, RESUME } from '@/lib/site'

const strip = [
  { file: 'Khao_Lak.jpeg', slug: 'monsoon-light', alt: 'Still lake seen from a wooden boat, Thailand' },
  { file: 'Japan.jpeg', slug: 'quiet-morning', alt: 'Narrow street of wooden houses with lit lanterns, Japan' },
  { file: 'whistler.jpeg', slug: 'alpine-winter', alt: 'Snow-covered dock on a frozen lake, Whistler' },
  { file: 'giraffe.jpeg', slug: 'last-light', alt: 'Giraffe silhouetted against a low sun, East Africa' },
]

export default function Home() {
  const [lead, ...rest] = getFeaturedProjects()

  return (
    <>
      <section className="hero">
        <RadarField />
        <div className="wrap hero-text">
          <h1>Josh Visser</h1>
          <p>
            I’m a master’s student in Electrical and Computer Engineering at the University of
            Waterloo. I work on small radars that can tell when someone has fallen, recognize a
            wave of the hand or see around a blind corner, and on the antennas that make them
            work. Here are my projects, papers and photos.
          </p>
          <div className="button-row">
            <Link className="button" href="/projects">See my projects</Link>
            <a className="button is-quiet" href={RESUME} target="_blank" rel="noopener">Read my résumé</a>
            <a className="button is-quiet" href={PORTFOLIO_PDF} target="_blank" rel="noopener">Portfolio (PDF)</a>
          </div>
        </div>
      </section>

      <section className="radar-band">
        <div className="wrap radar-band-grid">
          <div className="radar-band-text">
            <h2>What a camera sees, and what the radar sees</h2>
            <p>
              My first research project used a small radar to detect falls and recognize everyday
              activity for people in long-term care, without a camera. The radar can’t see a face;
              it only senses where someone is and how they are positioned.
            </p>
            <p>
              The maps are real measurements from that study. Tested in three rooms, and adapted to
              each one, the system recognized activities with about 95 to 98% accuracy.
            </p>
            <p className="radar-band-links">
              <Link href="/projects/Activity-Monitoring">Read about the study</Link>
              <Link href="/how-radar-works">See how FMCW radar works</Link>
            </p>
          </div>
          <RadarView />
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Selected projects</h2>
          <Link href="/projects">All projects</Link>
        </div>
        <ProjectCard project={lead} lead />
        <div className="project-grid">
          {rest.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>

      <section className="section">
        <div className="wrap section-head">
          <h2>Away from the lab, I take photos</h2>
          <Link href="/photography">All photos</Link>
        </div>
        <div className="photo-strip">
          {strip.map((p) => (
            <Link key={p.slug} href={`/photography/${p.slug}`}>
              <Picture src={`photography/${p.file}`} alt={p.alt} sizes="(min-width: 700px) 35vw, 50vw" />
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section closing">
        <h2>Working on something in sensing, or want to?</h2>
        <p>I’m happy to talk about research, collaborations and engineering roles.</p>
        <a className="closing-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </section>
    </>
  )
}
