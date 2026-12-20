'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import Picture from './Picture'
import { photos } from '@/data/photography'

/*
 * Landing-page photo row. It scrolls sideways (swipe, trackpad or the arrows), and the
 * arrows on each side move it by one screenful, like the title rows on Netflix.
 */
export default function PhotoCarousel() {
  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = () => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const move = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className="carousel">
      <button type="button" className="carousel-arrow is-prev" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous photos">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <div className="carousel-track" ref={track} onScroll={update}>
        {photos.map((p) => (
          <Link key={p.slug} href={`/photography/${p.slug}`} className="carousel-item" style={{ aspectRatio: `${p.width} / ${p.height}` }}>
            <Picture src={p.src} alt={`${p.title}, ${p.location}`} sizes="(min-width: 700px) 30vw, 60vw" />
            <span>{p.title}<small>{p.location}</small></span>
          </Link>
        ))}
      </div>
      <button type="button" className="carousel-arrow is-next" onClick={() => move(1)} disabled={edge.end} aria-label="Next photos">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
  )
}
