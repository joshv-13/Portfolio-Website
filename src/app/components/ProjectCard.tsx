import Link from 'next/link'
import Picture from './Picture'
import { formatMonth } from '@/lib/site'
import type { ProjectSummary } from '@/lib/projects'

export default function ProjectCard({
  project,
  lead = false,
  heading: Heading = 'h3',
}: {
  project: ProjectSummary
  lead?: boolean
  heading?: 'h2' | 'h3'
}) {
  return (
    <Link href={`/projects/${project.slug}`} className={lead ? 'project-card is-lead' : 'project-card'}>
      <Picture
        src={`covers/${project.slug}.png`}
        alt=""
        sizes={lead ? '(min-width: 900px) 60vw, 100vw' : '(min-width: 900px) 33vw, (min-width: 620px) 50vw, 100vw'}
      />
      <div>
        <Heading>{project.title}</Heading>
        <p>{project.excerpt}</p>
        <p className="project-card-meta">
          {project.tag}, {formatMonth(project.date)}
        </p>
      </div>
    </Link>
  )
}
