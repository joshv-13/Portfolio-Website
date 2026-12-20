'use client'

import { useState } from 'react'
import Picture from './Picture'

const scenes = [
  { id: 'fall', label: 'A fall', photo: 'A person lying on a bathroom floor, face covered', note: 'One compact bright spot where the person is lying.' },
  { id: 'walking', label: 'Walking', photo: 'A person walking across a bathroom, face covered', note: 'Several returns spread over the length of the room.' },
  { id: 'washing', label: 'Washing hands', photo: 'A person standing at a bathroom sink, face covered', note: 'A cluster of returns around the sink.' },
  { id: 'mirror', label: 'Cleaning', photo: 'A person wiping a bathroom mirror, face covered', note: 'A strong nearby return, with a fainter one behind it.' },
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

      <div className="rv-stage">
        <figure className="rv-photo">
          <Picture src={`radar-view/${id}-photo.png`} alt={scene.photo} />
          <figcaption>What a camera sees</figcaption>
        </figure>
        <figure className="rv-maps">
          <div className="rv-maps-pair">
            <Picture src={`radar-view/${id}-side.png`} alt={`Radar map of distance against left-right angle. ${scene.note}`} />
            <Picture src={`radar-view/${id}-height.png`} alt="Radar map of distance against up-down angle for the same moment." />
          </div>
          <figcaption aria-live="polite">What the radar sees. {scene.note}</figcaption>
        </figure>
      </div>
    </div>
  )
}
