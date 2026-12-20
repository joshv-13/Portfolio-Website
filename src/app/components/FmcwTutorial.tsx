'use client'

import { useId, useState } from 'react'

/*
 * Interactive FMCW radar explainer. Numbers follow the 60 GHz Infineon BGT60TR13C
 * settings used in my papers: a 5.5 GHz sweep, a ~59.8 MHz/µs slope and a
 * 591 µs chirp repetition time.
 */
const C = 3e8
const F0 = 58e9 // sweep start, Hz
const B = 5.5e9 // sweep bandwidth, Hz
const SLOPE = 59.78e12 // Hz/s
const LAMBDA = C / 60.75e9 // wavelength at the sweep centre, m
const TC = 591e-6 // chirp repetition time, s
const V_MAX = LAMBDA / (4 * TC) // unambiguous speed, m/s
const R_MAX = 5

const steps = [
  { key: 'chirp', label: 'Send a chirp' },
  { key: 'range', label: 'Distance' },
  { key: 'speed', label: 'Speed' },
  { key: 'angle', label: 'Direction' },
] as const
type Step = (typeof steps)[number]['key']

const W = 480
const H = 300
const PAD = { l: 52, r: 16, t: 18, b: 44 }
const PW = W - PAD.l - PAD.r
const PH = H - PAD.t - PAD.b

const fmt = (x: number, d = 1) => x.toLocaleString('en-CA', { maximumFractionDigits: d, minimumFractionDigits: d })

export default function FmcwTutorial() {
  const [step, setStep] = useState<Step>('chirp')
  const [range, setRange] = useState(2)
  const [speed, setSpeed] = useState(-0.8)
  const [angle, setAngle] = useState(25)
  const id = useId()

  const tau = (2 * range) / C // s
  const beat = SLOPE * tau // Hz
  const phasePerChirp = (4 * Math.PI * speed * TC) / LAMBDA // rad
  const rxPhase = Math.PI * Math.sin((angle * Math.PI) / 180) // rad, λ/2 spacing

  const index = steps.findIndex((s) => s.key === step)

  return (
    <section className="fmcw" aria-labelledby={`${id}-title`}>
      <div className="fmcw-intro">
        <p className="eyebrow">Interactive</p>
        <h2 id={`${id}-title`}>How FMCW radar works</h2>
        <p>
          Most of my projects use a small 60 GHz FMCW radar. One chip measures how far away
          something is, how fast it is moving and which direction it is in, without a camera.
          Here’s how, in four steps. Drag the sliders to move the target.
        </p>
      </div>

      <div className="fmcw-tabs" role="tablist" aria-label="Steps">
        {steps.map((s, i) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            id={`${id}-tab-${s.key}`}
            aria-selected={step === s.key}
            aria-controls={`${id}-panel`}
            tabIndex={step === s.key ? 0 : -1}
            onClick={() => setStep(s.key)}
            onKeyDown={(e) => {
              const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
              if (!d) return
              e.preventDefault()
              const next = steps[(i + d + steps.length) % steps.length].key
              setStep(next)
              document.getElementById(`${id}-tab-${next}`)?.focus()
            }}
          >
            <span className="fmcw-num">{i + 1}</span> {s.label}
          </button>
        ))}
      </div>

      <div className="fmcw-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${step}`}>
        <div className="fmcw-text">
          {step === 'chirp' && (
            <>
              <h3>A chirp, and its echo</h3>
              <p>
                The radar sends a <strong>chirp</strong>: a signal whose frequency sweeps steadily
                upward, here from 58 to 63.5 GHz in about 92 µs. It bounces off whatever is in front
                and comes back slightly later.
              </p>
              <p>
                Because the frequency keeps rising, the echo is always a little <em>lower</em> than
                what is being sent at that moment. Mixing the two leaves just that difference, the{' '}
                <strong>beat frequency</strong>. The farther the target, the longer the delay and the
                bigger the gap.
              </p>
            </>
          )}
          {step === 'range' && (
            <>
              <h3>Beat frequency becomes distance</h3>
              <p>
                A Fourier transform of each chirp splits the beat signal into its frequencies. Each
                one maps directly to a distance, so every object shows up as a peak at its range.
              </p>
              <p>
                How close two peaks can be and still be told apart depends only on the bandwidth:
                5.5 GHz gives about <strong>2.7 cm</strong>.
              </p>
            </>
          )}
          {step === 'speed' && (
            <>
              <h3>Phase from chirp to chirp becomes speed</h3>
              <p>
                A moving target changes distance by a fraction of a millimetre between chirps. That
                barely moves the range peak, but it rotates the echo’s <strong>phase</strong>, since
                the wavelength is only 5 mm.
              </p>
              <p>
                A second Fourier transform across chirps turns that steady rotation into a speed,
                giving a <strong>range–Doppler map</strong>. Still objects, like walls, stay on the
                zero-speed line, which is how moving people stand out.
              </p>
            </>
          )}
          {step === 'angle' && (
            <>
              <h3>Two receivers give the direction</h3>
              <p>
                The radar has receive antennas half a wavelength apart. An echo arriving from the side
                reaches one slightly before the other, so the two see a <strong>phase difference</strong>.
              </p>
              <p>
                Measuring that difference gives the angle. With one horizontal and one vertical pair,
                the radar can tell left from right and up from down, which is what separates a swipe
                from a push in my gesture work.
              </p>
            </>
          )}
        </div>

        <figure className="fmcw-figure">
          {step === 'chirp' && <ChirpPlot range={range} beat={beat} />}
          {step === 'range' && <RangePlot range={range} />}
          {step === 'speed' && <SpeedPlot range={range} speed={speed} phase={phasePerChirp} />}
          {step === 'angle' && <AnglePlot angle={angle} phase={rxPhase} />}

          <div className="fmcw-controls">
            {step !== 'angle' && (
              <Slider
                label="Distance"
                value={range}
                min={0.3}
                max={R_MAX - 0.3}
                step={0.05}
                onChange={setRange}
                display={`${fmt(range, 2)} m`}
              />
            )}
            {step === 'speed' && (
              <Slider
                label="Speed"
                value={speed}
                min={-1.8}
                max={1.8}
                step={0.05}
                onChange={setSpeed}
                display={`${fmt(speed, 2)} m/s ${speed < -0.02 ? 'toward' : speed > 0.02 ? 'away' : ''}`.trim()}
              />
            )}
            {step === 'angle' && (
              <Slider label="Angle" value={angle} min={-70} max={70} step={1} onChange={setAngle} display={`${angle}°`} />
            )}
          </div>

          <figcaption aria-live="polite">
            {step === 'chirp' && (
              <>Round-trip delay {fmt(tau * 1e9, 1)} ns, beat frequency <strong>{fmt(beat / 1e3, 0)} kHz</strong>. The delay is drawn much larger than it really is.</>
            )}
            {step === 'range' && (
              <>Beat frequency {fmt(beat / 1e3, 0)} kHz → range <strong>{fmt(range, 2)} m</strong>.</>
            )}
            {step === 'speed' && (
              <>Phase turns <strong>{fmt((phasePerChirp * 180) / Math.PI, 0)}°</strong> per chirp → speed {fmt(Math.abs(speed), 2)} m/s. Up to ±{fmt(V_MAX, 1)} m/s can be measured before it wraps.</>
            )}
            {step === 'angle' && (
              <>Phase difference <strong>{fmt((rxPhase * 180) / Math.PI, 0)}°</strong> between the receivers → angle {angle}°.</>
            )}
          </figcaption>
        </figure>
      </div>

      <div className="fmcw-pager">
        <button type="button" className="button is-quiet" disabled={index === 0} onClick={() => setStep(steps[index - 1].key)}>
          Previous
        </button>
        <button type="button" className="button is-quiet" disabled={index === steps.length - 1} onClick={() => setStep(steps[index + 1].key)}>
          Next step
        </button>
      </div>
    </section>
  )
}

function Slider(props: {
  label: string
  value: number
  min: number
  max: number
  step: number
  display: string
  onChange: (v: number) => void
}) {
  const id = useId()
  return (
    <div className="fmcw-slider">
      <label htmlFor={id}>{props.label}</label>
      <input
        id={id}
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        aria-valuetext={props.display}
        onChange={(e) => props.onChange(Number(e.target.value))}
      />
      <output htmlFor={id}>{props.display}</output>
    </div>
  )
}

/* ---------- plots ---------- */

const x = (t: number) => PAD.l + t * PW // t in 0..1
const y = (u: number) => PAD.t + (1 - u) * PH // u in 0..1

function Axes({ xLabel, yLabel, xTicks, yTicks }: {
  xLabel: string
  yLabel: string
  xTicks: [number, string][]
  yTicks: [number, string][]
}) {
  return (
    <g className="fmcw-axes">
      {yTicks.map(([u]) => <line key={`g${u}`} className="fmcw-grid" x1={x(0)} x2={x(1)} y1={y(u)} y2={y(u)} />)}
      <line x1={x(0)} x2={x(1)} y1={y(0)} y2={y(0)} />
      <line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(1)} />
      {xTicks.map(([t, s]) => <text key={`x${t}`} x={x(t)} y={y(0) + 18} textAnchor="middle">{s}</text>)}
      {yTicks.map(([u, s]) => <text key={`y${u}`} x={x(0) - 8} y={y(u) + 4} textAnchor="end">{s}</text>)}
      <text x={x(0.5)} y={H - 6} textAnchor="middle" className="fmcw-label">{xLabel}</text>
      <text transform={`translate(13 ${y(0.5)}) rotate(-90)`} textAnchor="middle" className="fmcw-label">{yLabel}</text>
    </g>
  )
}

function ChirpPlot({ range, beat }: { range: number; beat: number }) {
  // Time axis spans 1.3 chirps; the echo delay is exaggerated for visibility.
  const span = 1.3
  const d = (range / R_MAX) * 0.32 // displayed delay, in chirp lengths
  const tx = (t: number) => x(t / span)
  const probe = 0.62
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Transmitted chirp and its echo, delayed by the round trip to a target ${range.toFixed(2)} metres away`}>
      <Axes
        xLabel="Time"
        yLabel="Frequency (GHz)"
        xTicks={[[0, '0'], [1 / span, '92 µs']]}
        yTicks={[[0, '58'], [0.5, '60.75'], [1, '63.5']]}
      />
      <line className="fmcw-tx" x1={tx(0)} y1={y(0)} x2={tx(1)} y2={y(1)} />
      <line className="fmcw-rx" x1={tx(d)} y1={y(0)} x2={tx(Math.min(1 + d, span))} y2={y(Math.min(1, (span - d)))} />
      <line className="fmcw-beat" x1={tx(probe)} x2={tx(probe)} y1={y(probe)} y2={y(probe - d)} />
      <text className="fmcw-note" x={tx(probe) - 8} y={(y(probe) + y(probe - d)) / 2 + 4} textAnchor="end">beat {Math.round(beat / 1e3)} kHz</text>
      <line className="fmcw-beat" x1={tx(0)} x2={tx(d)} y1={y(0.06)} y2={y(0.06)} />
      <text className="fmcw-note" x={tx(0) + 6} y={y(0.06) - 8}>delay</text>
      <g className="fmcw-legend" transform={`translate(${x(0) + 12} ${PAD.t + 8})`}>
        <line className="fmcw-tx" x1="0" x2="22" y1="0" y2="0" /><text x="28" y="4">Sent</text>
        <line className="fmcw-rx" x1="72" x2="94" y1="0" y2="0" /><text x="100" y="4">Echo</text>
      </g>
      <desc>{`Frequency sweeps from ${F0 / 1e9} to ${(F0 + B) / 1e9} GHz.`}</desc>
    </svg>
  )
}

function RangePlot({ range }: { range: number }) {
  const pts: string[] = []
  const wall = 4.4
  for (let i = 0; i <= 240; i++) {
    const r = (i / 240) * R_MAX
    const a = Math.exp(-(((r - range) / 0.07) ** 2)) + 0.45 * Math.exp(-(((r - wall) / 0.07) ** 2)) + 0.03 * Math.abs(Math.sin(r * 13))
    pts.push(`${x(r / R_MAX).toFixed(1)},${y(Math.min(a, 1) * 0.9).toFixed(1)}`)
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Range spectrum with a peak at ${range.toFixed(2)} metres and a weaker wall return at 4.4 metres`}>
      <Axes
        xLabel="Range (m)"
        yLabel="Strength"
        xTicks={[0, 1, 2, 3, 4, 5].map((r) => [r / R_MAX, String(r)])}
        yTicks={[[0, '0'], [0.9, 'max']]}
      />
      <polyline className="fmcw-tx" fill="none" points={pts.join(' ')} />
      <text className="fmcw-note" x={x(range / R_MAX)} y={y(0.9) - 6} textAnchor="middle">target</text>
      <text className="fmcw-note" x={x(wall / R_MAX)} y={y(0.45 * 0.9) - 8} textAnchor="middle">wall</text>
    </svg>
  )
}

function SpeedPlot({ range, speed, phase }: { range: number; speed: number; phase: number }) {
  const vx = (v: number) => x((v + 2) / 4)
  const ry = (r: number) => y(r / R_MAX)
  const n = 8
  return (
    <svg viewBox={`0 0 ${W} ${H + 80}`} role="img" aria-label={`Range–Doppler map with the target at ${range.toFixed(2)} metres moving at ${speed.toFixed(2)} metres per second`}>
      <rect className="fmcw-static" x={vx(-0.06)} y={y(1)} width={vx(0.06) - vx(-0.06)} height={PH} />
      <Axes
        xLabel="Speed (m/s), negative = toward the radar"
        yLabel="Range (m)"
        xTicks={[-2, -1, 0, 1, 2].map((v) => [(v + 2) / 4, String(v)])}
        yTicks={[0, 1, 2, 3, 4, 5].map((r) => [r / R_MAX, String(r)])}
      />
      <circle className="fmcw-static-dot" cx={vx(0)} cy={ry(4.4)} r="7" />
      <text className="fmcw-note" x={vx(0) + 12} y={ry(4.4) + 4}>wall</text>
      <ellipse className="fmcw-target" cx={vx(speed)} cy={ry(range)} rx="12" ry="9" />
      <g transform={`translate(${PAD.l} ${H + 22})`}>
        <text className="fmcw-note" x="0" y="0">Echo phase, chirp by chirp</text>
        {Array.from({ length: n }, (_, k) => {
          const cx = 14 + k * ((PW - 28) / (n - 1))
          const a = -k * phase
          return (
            <g key={k} transform={`translate(${cx} 30)`}>
              <circle className="fmcw-phasor-ring" r="14" />
              <line className="fmcw-phasor" x1="0" y1="0" x2={12 * Math.cos(a)} y2={-12 * Math.sin(a)} />
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function AnglePlot({ angle, phase }: { angle: number; phase: number }) {
  const cx = W / 2
  const base = H - 60
  const sp = 46 // antenna spacing on screen
  const th = (angle * Math.PI) / 180
  const dir = { x: Math.sin(th), y: -Math.cos(th) } // toward the source
  const waves = [0, 1, 2, 3, 4].map((k) => 70 + k * 40)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`An echo arriving from ${angle} degrees reaches the two receivers with a phase difference of ${Math.round((phase * 180) / Math.PI)} degrees`}>
      {/* incoming plane wavefronts, perpendicular to the arrival direction */}
      {waves.map((d) => {
        const px = cx + dir.x * d
        const py = base + dir.y * d
        const ux = Math.cos(th) * 130
        const uy = Math.sin(th) * 130
        return <line key={d} className="fmcw-wave" x1={px - ux} y1={py - uy} x2={px + ux} y2={py + uy} />
      })}
      <line className="fmcw-arrow" x1={cx + dir.x * 230} y1={base + dir.y * 230} x2={cx + dir.x * 40} y2={base + dir.y * 40} markerEnd="url(#fmcw-head)" />
      <defs>
        <marker id="fmcw-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="fmcw-head" />
        </marker>
      </defs>
      <line className="fmcw-grid" x1={cx} x2={cx} y1={base} y2={PAD.t} strokeDasharray="4 4" />
      <rect className="fmcw-board" x={cx - 70} y={base} width="140" height="16" rx="3" />
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect className="fmcw-antenna" x={cx + (s * sp) / 2 - 8} y={base - 6} width="16" height="8" rx="1.5" />
          <text className="fmcw-note" x={cx + (s * sp) / 2} y={base + 36} textAnchor="middle">{s < 0 ? 'RX 1' : 'RX 2'}</text>
        </g>
      ))}
      <text className="fmcw-note" x={cx + 6} y={PAD.t + 12}>straight ahead</text>
    </svg>
  )
}
