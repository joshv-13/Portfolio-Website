import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import { formatMonth } from '@/lib/site'

export const metadata: Metadata = { title: 'Writing', description: 'Short notes by Josh Visser.' }

export default function BlogPage() {
  const posts = getAllPosts().sort((a, b) => String(b.frontmatter.date).localeCompare(String(a.frontmatter.date)))
  return (
    <div className="wrap page">
      <header className="page-head"><h1>Writing</h1></header>
      <ul className="post-list">
        {posts.map(({ slug, frontmatter }) => (
          <li key={slug}>
            <h2><Link href={`/blog/${slug}`}>{frontmatter.title}</Link></h2>
            <p>{frontmatter.excerpt}</p>
            <p className="muted">{formatMonth(frontmatter.date)}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
