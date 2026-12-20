import type { Metadata } from 'next'
import Link from 'next/link'
import FmcwTutorial from '../components/FmcwTutorial'

export const metadata: Metadata = {
  title: 'How FMCW radar works',
  description: 'An interactive explainer of the 60 GHz FMCW radar behind most of Josh Visser’s projects: chirps, distance, speed and direction.',
}

export default function HowRadarWorksPage() {
  return (
    <div className="wrap page fmcw-page">
      <header className="fmcw-head">
        <Link href="/projects" className="back-link">All projects</Link>
        <h1>How FMCW radar works</h1>
        <p>
          Most of my projects use a 60 GHz FMCW radar: one chip that measures distance, speed and
          direction. Drag the sliders to move the target.
        </p>
      </header>
      <FmcwTutorial />
    </div>
  )
}
