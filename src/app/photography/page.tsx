import type { Metadata } from 'next'
import Link from 'next/link'
import Picture from '../components/Picture'
import { photos } from '@/data/photography'

export const metadata: Metadata = {
  title: 'Photography',
  description: 'Travel, landscape and wildlife photos by Josh Visser.',
}

export default function PhotographyPage() {
  return (
    <div className="page photo-page">
      <header className="page-head wrap">
        <h1>Photography</h1>
        <p>
          I love to travel, and I’m always trying to capture a little of the beauty of the places I
          get to visit. These are some of my favourite memories from hiking, enjoying nature and
          exploring somewhere new.
        </p>
      </header>
      <div className="photo-wall">
        {photos.map((photo) => (
          <Link key={photo.slug} href={`/photography/${photo.slug}`}>
            <Picture
              src={photo.src}
              alt={`${photo.title}, ${photo.location}`}
              sizes="(min-width: 1000px) 33vw, (min-width: 560px) 50vw, 100vw"
            />
            <span>{photo.title}, {photo.location}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
