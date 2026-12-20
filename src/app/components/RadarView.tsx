'use client'

import { useState } from 'react'
import Picture from './Picture'

const scenes = [
  { id: 'fall', label: 'A fall', photo: 'A person lying on the floor, face covered', note: 'A fall: one compact spot where the person is lying.' },
  { id: 'walking', label: 'Walking', photo: 'A person walking across a room, face covered', note: 'Walking: several returns spread along the person’s path.' },
  { id: 'washing', label: 'Standing', photo: 'A person standing at a counter, face covered', note: 'Standing: a cluster of returns where the person stands.' },
  { id: 'mirror', label: 'Cleaning', photo: 'A person wiping a mirror, face covered', note: 'Cleaning: a strong nearby return with a fainter one behind it.' },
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
            <Picture src={`radar-view/${id}-photo.png`} alt={scene.photo} />
            <span>Camera</span>
          </div>
          <div>
            <Picture src={`radar-view/${id}-side.png`} alt={`Radar map of distance against side-to-side angle. ${scene.note}`} />
            <span>Radar, side to side</span>
          </div>
          <div>
            <Picture src={`radar-view/${id}-height.png`} alt="Radar map of distance against up-and-down angle for the same moment." />
            <span>Radar, up and down</span>
          </div>
        </div>
        <figcaption aria-live="polite">{scene.note}</figcaption>
      </figure>
    </div>
  )
}
