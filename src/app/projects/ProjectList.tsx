'use client'

import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import type { ProjectSummary } from '@/lib/projects'

export default function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  const [tag, setTag] = useState<string | null>(null)
  const tags = [...new Set(projects.flatMap((p) => (p.tag ? [p.tag] : [])))]
  const shown = tag ? projects.filter((p) => p.tag === tag) : projects

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by topic">
        {[null, ...tags].map((t) => (
          <button key={t ?? 'all'} type="button" aria-pressed={t === tag} onClick={() => setTag(t)}>
            {t ?? 'All'}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">{shown.length} projects shown</p>
      <div className="project-grid is-wide">
        {shown.map((p) => <ProjectCard key={p.slug} project={p} heading="h2" />)}
      </div>
    </>
  )
}
