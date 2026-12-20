import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const PROJECTS_DIR = path.join(process.cwd(), 'src', 'data', 'projects')

export type ProjectFrontmatter = {
  title: string
  excerpt: string
  image?: string
  date?: string
  /** Optional category displayed on cards and used by the project filter. */
  tag?: string
  tech?: string[]
  featured?: boolean
}

/** The light version passed to cards, without the article text. */
export type ProjectSummary = ProjectFrontmatter & { slug: string }

export type Project = {
  slug: string
  frontmatter: ProjectFrontmatter
  content: string
}

export function getProjectSlugs(): string[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
}

export function getProjectBySlug(slug: string): Project {
  const fullPath = path.join(PROJECTS_DIR, `${slug}.mdx`)
  const file = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(file)

  const frontmatter = data as ProjectFrontmatter

  // required fields (prevents the TS error and catches bad MDX)
  if (!frontmatter.title || !frontmatter.excerpt) {
    throw new Error(
      `Missing required frontmatter in ${slug}.mdx. Required: title, excerpt`
    )
  }

  return {
    slug,
    frontmatter,
    content,
  }
}

export function getAllProjects(): Project[] {
  return getProjectSlugs()
    .map((slug) => getProjectBySlug(slug))
    .sort((a, b) => {
      // newest -> oldest
      const timeA = a.frontmatter.date
        ? new Date(a.frontmatter.date).getTime()
        : 0
      const timeB = b.frontmatter.date
        ? new Date(b.frontmatter.date).getTime()
        : 0
      return timeB - timeA
    })
}

export function getProjectSummaries(): ProjectSummary[] {
  return getAllProjects().map(({ slug, frontmatter }) => ({ slug, ...frontmatter }))
}

/** Projects with `featured: true` in their frontmatter, newest first. The first one gets the large slot. */
export function getFeaturedProjects(): ProjectSummary[] {
  const all = getProjectSummaries()
  const featured = all.filter((p) => p.featured)
  return (featured.length ? featured : all).slice(0, 4)
}
