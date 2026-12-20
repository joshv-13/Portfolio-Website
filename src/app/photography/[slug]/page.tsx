import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Picture, { findImage } from '../../components/Picture'
import { photos } from '@/data/photography'
import { SITE_URL } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return photos.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const photo = photos.find((p) => p.slug === slug)
  if (!photo) return {}
  const image = findImage(photo.src)
  return {
    title: `${photo.title}, ${photo.location}`,
    description: photo.blurb,
    openGraph: { images: image ? [{ url: `${SITE_URL}/images/${image.src}`, width: image.w, height: image.h }] : [] },
  }
}

export default async function PhotoPage({ params }: Props) {
  const { slug } = await params
  const index = photos.findIndex((p) => p.slug === slug)
  if (index < 0) notFound()
  const photo = photos[index]
  const previous = photos[(index - 1 + photos.length) % photos.length]
  const next = photos[(index + 1) % photos.length]

  return (
    <div className="wrap single-photo">
      <Picture src={photo.src} alt={`${photo.title}, ${photo.location}`} sizes="(min-width: 1200px) 1160px, 100vw" priority />
      <div className="single-photo-text">
        <div>
          <h1>{photo.title}</h1>
          <p className="muted">{photo.location}, {photo.year}</p>
        </div>
        <p>{photo.blurb}</p>
      </div>
      <nav className="photo-nav" aria-label="Photos">
        <Link href={`/photography/${previous.slug}`}>Previous</Link>
        <Link href="/photography">All photos</Link>
        <Link href={`/photography/${next.slug}`}>Next</Link>
      </nav>
    </div>
  )
}
