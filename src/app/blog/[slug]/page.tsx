import type { Metadata } from 'next'
import Link from 'next/link'
import Article from '../../components/Article'
import { getPostBySlug, getPostSlugs } from '@/lib/posts'
import { formatMonth } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, excerpt } = getPostBySlug((await params).slug).frontmatter
  return { title, description: excerpt }
}

export default async function BlogPostPage({ params }: Props) {
  const { frontmatter, content } = getPostBySlug((await params).slug)
  return (
    <div className="wrap page">
      <header className="project-head">
        <Link href="/blog">All writing</Link>
        <h1>{frontmatter.title}</h1>
        <p className="muted">{formatMonth(frontmatter.date)}</p>
      </header>
      <Article source={content} />
    </div>
  )
}
