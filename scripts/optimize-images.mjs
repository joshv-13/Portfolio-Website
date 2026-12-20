// Turns the full-size originals in media/images into small WebP files in public/images,
// and records their dimensions in src/data/images.json. Run with: npm run images
// Metadata (including GPS location) is dropped on the way through.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const SRC = 'media/images'
const OUT = 'public/images'
const SMALL = 800
const LARGE = 2000
const manifest = {}

async function emit(key, input) {
  const base = key.replace(/\.\w+$/, '')
  const file = path.join(OUT, base)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const buf = await input.toBuffer()
  const { width } = await sharp(buf).metadata()
  const big = await sharp(buf)
    .resize({ width: Math.min(width, LARGE) })
    .webp({ quality: 82 })
    .toFile(`${file}.webp`)
  const entry = { src: `${base}.webp`, w: big.width, h: big.height }
  if (big.width > SMALL * 1.2) {
    await sharp(buf).resize({ width: SMALL }).webp({ quality: 78 }).toFile(`${file}-${SMALL}.webp`)
    entry.small = `${base}-${SMALL}.webp`
  }
  manifest[key] = entry
}

const jobs = fs
  .readdirSync(SRC, { recursive: true })
  .filter((f) => /\.(png|jpe?g)$/i.test(f) && !f.startsWith('icons/') && !/^portrait-home/.test(f))
  .map((f) => () => emit(f, sharp(path.join(SRC, f)).rotate()))

// 16:9 covers for project cards, cropped to the useful part of each picture.
// [source, left, top, width, height]
const covers = {
  'Activity-Monitoring': ['ltc-bathroom-radar/hero.jpg', 0, 330, 1024, 576],
  'Multi-Radar': ['multi-radar/multi-radar-hero.jpg', 0, 270, 1024, 576],
  'synthetic-lung': ['synthetic-lung/hero.jpg', 0, 250, 1024, 576],
  'summitsafe-boot': ['summitsafe/prototype.png', 900, 466, 1312, 738],
  'glideguard-retractable-needle': ['glideguard/exploded.png', 0, 12, 1106, 622],
  'medially-smart-pillbox': ['medially/device-render.png', 0, 32, 669, 376],
  'Blind-Corner-Sensing': ['blind-corner-sensing/hero.png', 0, 0, 1672, 941],
  'Radar-Camera-Digital-Twin': ['radar-camera-digital-twin/hero.png', 0, 0, 1672, 941],
  'Touchless-Access-Reflectarray': ['touchless-access-reflectarray/hero.png', 0, 0, 1672, 941],
  'Video-to-Virtual-Radar': ['video-to-virtual-radar/hero.png', 0, 0, 1672, 941],
}
for (const [slug, [f, left, top, width, height]] of Object.entries(covers))
  jobs.push(() =>
    emit(`covers/${slug}.png`, sharp(path.join(SRC, 'projects', f)).extract({ left, top, width, height }))
  )

// Panels for the camera/radar comparison on the home page, cut from figure 2 of the
// long-term-care paper. Photos are cropped to the person, away from the room. Coordinates are in the 1106px wide original.
const FIG = path.join(SRC, 'projects/ltc-bathroom-radar/fig2-activities-heatmaps.png')
const panels = {
  walking: { photo: [164, 522, 118, 222], side: [156, 761, 75, 150], height: [267, 761, 75, 150] },
  fall: { photo: [517, 522, 118, 222], side: [515, 766, 76, 144], height: [628, 766, 76, 144] },
  washing: { photo: [870, 22, 118, 222], side: [877, 268, 79, 147], height: [993, 268, 79, 147] },
  mirror: { photo: [160, 990, 116, 221], side: [162, 1242, 75, 138], height: [271, 1242, 75, 138] },
}
for (const [name, parts] of Object.entries(panels))
  for (const [part, [left, top, width, height]] of Object.entries(parts))
    jobs.push(async () => {
      const cut = await sharp(FIG).extract({ left, top, width, height }).removeAlpha().toBuffer()
      const size = part === 'photo' ? { width: 400, height: 640, fit: 'cover' } : { width: 400, height: 640, fit: 'fill' }
      await emit(`radar-view/${name}-${part}.png`, sharp(cut).resize({ ...size, kernel: 'cubic' }))
    })

fs.rmSync(OUT, { recursive: true, force: true })
const queue = [...jobs]
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await queue.shift()() }))
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
fs.writeFileSync('src/data/images.json', JSON.stringify(sorted, null, 1) + '\n')
console.log(`${Object.keys(manifest).length} images written`)
