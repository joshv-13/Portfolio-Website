import Link from 'next/link'
import Picture from './components/Picture'
import ProjectCard from './components/ProjectCard'
import RadarView from './components/RadarView'
import { getFeaturedProjects } from '@/lib/projects'
import { EMAIL, RESUME } from '@/lib/site'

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
        <div className="hero-text">
          <h1>I build sensors that notice people without watching them.</h1>
          <p>
            I’m Josh Visser, a master’s student in electrical and computer engineering at the
            University of Waterloo. I use radar to detect falls in care homes, see around blind
            corners and read hand gestures, with no camera in the room.
          </p>
          <div className="button-row">
            <Link className="button" href="/projects">See my projects</Link>
            <a className="button is-quiet" href={RESUME}>Read my résumé</a>
          </div>
        </div>
        <div className="hero-photo">
          <Picture
            src="biography-home.png"
            alt="Josh Visser standing beside a canal in Venice"
            sizes="(min-width: 900px) 42vw, 100vw"
            priority
          />
        </div>
      </section>

      <section className="radar-band">
        <div className="wrap radar-band-grid">
          <div className="radar-band-text">
            <h2>Same moment, no picture</h2>
            <p>
              Falls often happen in the bathroom, the last place anyone wants a camera. Radar picks
              up where someone is and how they move, but never records a face.
            </p>
            <p>
              These are real measurements from my research. Tested in three bathrooms, and adapted to
              each one, the system recognized activities with about 95 to 98% accuracy.
            </p>
            <Link href="/projects/Activity-Monitoring">Read how it works</Link>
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
