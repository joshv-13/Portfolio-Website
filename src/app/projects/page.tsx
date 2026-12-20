import type { Metadata } from 'next'
import ProjectList from './ProjectList'
import FmcwTutorial from '../components/FmcwTutorial'
import { getProjectSummaries } from '@/lib/projects'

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
      </header>
      <div id="how-radar-works">
        <FmcwTutorial />
      </div>
      <ProjectList projects={getProjectSummaries()} />
    </div>
  )
}
