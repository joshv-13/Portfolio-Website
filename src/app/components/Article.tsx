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

const components = {
  h2: ({ children }: ComponentProps<'h2'>) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  // Figures open full size, because the small print in plots is unreadable on a phone.
  img: ({ src, alt = '' }: ComponentProps<'img'>) => (
    <a className="figure-link" href={imageUrl(String(src))} target="_blank" rel="noopener">
      <Picture src={String(src)} alt={alt} sizes="(min-width: 800px) 720px, 100vw" />
    </a>
  ),
  table: (props: ComponentProps<'table'>) => (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
}

export default function Article({ source }: { source: string }) {
  return (
    <article className="prose">
      <MDXRemote source={source} components={components} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
    </article>
  )
}
