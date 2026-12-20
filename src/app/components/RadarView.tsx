'use client'

import { useState } from 'react'
import Picture from './Picture'

const scenes = [
  { id: 'fall', label: 'A fall', note: 'A fall: one compact spot where the person is lying.' },
  { id: 'walking', label: 'Walking', note: 'Walking: several returns spread along the person’s path.' },
  { id: 'washing', label: 'Standing', note: 'Standing: a cluster of returns where the person stands.' },
  { id: 'mirror', label: 'Cleaning', note: 'Cleaning: a strong nearby return with a fainter one behind it.' },
]

export default function RadarView() {
  const [id, setId] = useState('fall')
  const scene = scenes.find((s) => s.id === id)!

  return (
    <div className="rv">
      <div className="rv-picker" role="group" aria-label="Choose an activity">
        {scenes.map((s) => (
          <button key={s.id} type="button" aria-pressed={s.id === id} onClick={() => setId(s.id)}>
            {s.label}
          </button>
        ))}
      </div>
      <figure className="rv-maps">
        <div className="rv-maps-pair">
          <div>
            <Picture src={`radar-view/${id}-side.png`} alt={`Radar map of distance against side-to-side angle. ${scene.note}`} />
            <span>Distance and side-to-side angle</span>
          </div>
          <div>
            <Picture src={`radar-view/${id}-height.png`} alt="Radar map of distance against up-and-down angle for the same moment." />
            <span>Distance and up-and-down angle</span>
          </div>
        </div>
        <figcaption aria-live="polite">{scene.note}</figcaption>
      </figure>
    </div>
  )
}
