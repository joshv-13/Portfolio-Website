import type { Metadata } from 'next'
import Link from 'next/link'
import Article, { getHeadings } from '../../components/Article'
import Picture, { findImage } from '../../components/Picture'
import { getProjectBySlug, getProjectSlugs, getProjectSummaries } from '@/lib/projects'
import { SITE_URL, formatMonth } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { title, excerpt } = getProjectBySlug(slug).frontmatter
  const cover = findImage(`covers/${slug}.png`)
  return {
    title,
    description: excerpt,
    openGraph: {
      title,
      description: excerpt,
      images: cover ? [{ url: `${SITE_URL}/images/${cover.src}`, width: cover.w, height: cover.h }] : [],
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const { frontmatter, content } = getProjectBySlug(slug)
  const headings = getHeadings(content)
  const all = getProjectSummaries()
  const next = all[(all.findIndex((p) => p.slug === slug) + 1) % all.length]
  // Skip the cover when the write-up already opens with the same picture.
  const coverInArticle = frontmatter.image && content.includes(frontmatter.image)

  return (
    <div className="wrap page">
      <header className="project-head">
        <Link href="/projects">All projects</Link>
        <h1>{frontmatter.title}</h1>
        <p className="lead">{frontmatter.excerpt}</p>
        <dl>
          <div><dt>Date</dt><dd>{formatMonth(frontmatter.date)}</dd></div>
          {frontmatter.tech && <div><dt>Tools and methods</dt><dd>{frontmatter.tech.join(', ')}</dd></div>}
        </dl>
      </header>

      {!coverInArticle && (
        <div className="project-cover">
          <Picture src={`covers/${slug}.png`} alt="" sizes="(min-width: 1200px) 1160px, 100vw" priority />
        </div>
      )}

      <div className="project-body">
        <nav className="toc" aria-label="On this page">
          <p>On this page</p>
          <ul>
            {headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
          </ul>
        </nav>
        <Article source={content} />
      </div>

      <nav className="next-project" aria-label="Next project">
        <p>Next project</p>
        <Link href={`/projects/${next.slug}`}>{next.title}</Link>
      </nav>
    </div>
  )
}
