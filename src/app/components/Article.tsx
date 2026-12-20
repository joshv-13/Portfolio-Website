import { Children, isValidElement, type ComponentProps, type ReactNode } from 'react'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import Picture, { imageUrl } from './Picture'

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((n) => (isValidElement<{ children?: ReactNode }>(n) ? textOf(n.props.children) : String(n)))
    .join('')

/** The h2 headings of an MDX file, for the "On this page" list. */
export function getHeadings(source: string) {
  return [...source.matchAll(/^## (.+)$/gm)].map(([, raw]) => {
    const text = raw.replace(/[*_`]/g, '').trim()
    return { text, id: slugify(text) }
  })
}

const makeComponents = (eager = false) => ({
  h2: ({ children }: ComponentProps<'h2'>) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  // Figures open full size, because the small print in plots is unreadable on a phone.
  img: ({ src, alt = '' }: ComponentProps<'img'>) => (
    <a className="figure-link" href={imageUrl(String(src))} target="_blank" rel="noopener">
      <Picture src={String(src)} alt={alt} sizes="(min-width: 800px) 720px, 100vw" priority={eager} />
    </a>
  ),
  table: (props: ComponentProps<'table'>) => (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
})

/** Renders MDX. `eager` loads every figure up front, for printing. */
export default function Article({ source, eager, className = 'prose' }: { source: string; eager?: boolean; className?: string }) {
  return (
    <article className={className}>
      <MDXRemote source={source} components={makeComponents(eager)} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
    </article>
  )
}
