'use client'

import { useEffect, useRef } from 'react'

// Background for the landing screen: pulses spread out from a sensor, and the
// people they reach send a fainter echo back. Drawn once, without motion, when
// the visitor has asked for reduced motion.
const targets = [
  { x: 0.64, y: 0.26 },
  { x: 0.74, y: 0.74 },
  { x: 0.5, y: 0.86 },
]

export default function RadarField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const ox = w * 0.92
      const oy = h * 0.5
      const reach = Math.hypot(w, h)
      const period = 5200
      const spacing = reach / 5

      // grid
      ctx.strokeStyle = 'rgba(157, 180, 204, 0.07)'
      ctx.lineWidth = 1
      for (let r = spacing / 2; r < reach; r += spacing / 2) {
        ctx.beginPath()
        ctx.arc(ox, oy, r, 0, Math.PI * 2)
        ctx.stroke()
      }

      // outgoing pulses
      const phase = still ? 0.55 : (t % period) / period
      for (let i = 0; i < 5; i++) {
        const r = (phase + i) * spacing
        const a = Math.max(0, 1 - r / reach)
        ctx.strokeStyle = `rgba(157, 180, 204, ${0.55 * a})`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(ox, oy, r, Math.PI * 0.5, Math.PI * 1.5)
        ctx.stroke()
      }

      // targets light up as a pulse passes and send an echo back
      for (const p of targets) {
        const px = p.x * w
        const py = p.y * h
        const d = Math.hypot(px - ox, py - oy)
        const since = (((d / spacing - phase) % 1) + 1) % 1
        const glow = Math.max(0, 1 - (1 - since) * 6)
        const echo = (1 - since) * spacing
        ctx.fillStyle = `rgba(223, 231, 239, ${0.35 + 0.65 * glow})`
        ctx.beginPath()
        ctx.arc(px, py, 3.5, 0, Math.PI * 2)
        ctx.fill()
        if (echo < spacing * 0.8) {
          ctx.strokeStyle = `rgba(223, 231, 239, ${0.35 * (1 - echo / (spacing * 0.8))})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(px, py, echo, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
      if (!still) frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="radar-field" aria-hidden="true" />
}
