import type { Metadata } from 'next'
import ProjectList from './ProjectList'
import Link from 'next/link'
import { getProjectSummaries } from '@/lib/projects'
import { PORTFOLIO_PDF } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Radar sensing research and undergraduate engineering projects by Josh Visser.',
}

export default function ProjectsPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Projects</h1>
        <p>Radar research from the University of Waterloo, and the biomedical devices I built before it.</p>
        <a className="button is-quiet page-head-button" href={PORTFOLIO_PDF} target="_blank" rel="noopener">Download all projects (PDF)</a>
      </header>
      <Link href="/how-radar-works" className="fmcw-banner">
        <span className="eyebrow">Interactive</span>
        <span className="fmcw-banner-text">Most of my research uses FMCW radar. See how it works, step by step.</span>
        <span className="fmcw-banner-arrow" aria-hidden="true">→</span>
      </Link>
      <ProjectList projects={getProjectSummaries()} />
    </div>
  )
}
