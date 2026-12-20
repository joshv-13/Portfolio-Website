import manifest from '@/data/images.json'
import { BASE_PATH } from '@/lib/site'

type Entry = { src: string; w: number; h: number; small?: string }
const images = manifest as Record<string, Entry>

type Props = {
  /** Path inside media/images, e.g. "photography/canal.jpeg". A full /images/... URL works too. */
  src: string
  alt: string
  /** How wide the image is on screen, so phones can pick the small file. */
  sizes?: string
  className?: string
  priority?: boolean
}

export function findImage(src: string) {
  return images[src.replace(/^.*\/images\//, '')]
}

export function imageUrl(src: string) {
  const found = findImage(src)
  return found ? `${BASE_PATH}/images/${found.src}` : src
}

export default function Picture({ src, alt, sizes = '100vw', className, priority }: Props) {
  const found = findImage(src)
  const url = (file: string) => `${BASE_PATH}/images/${file}`
  return (
    // next/image does nothing useful in a static export, so the sizes are prepared by scripts/optimize-images.mjs
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={found ? url(found.src) : src}
      srcSet={found?.small ? `${url(found.small)} 800w, ${url(found.src)} ${found.w}w` : undefined}
      sizes={found?.small ? sizes : undefined}
      width={found?.w}
      height={found?.h}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}
