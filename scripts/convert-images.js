import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const assetsDir = path.join(__dirname, '..', 'src', 'assets')

const files = fs.readdirSync(assetsDir)

let converted = 0
let skipped = 0

for (const file of files) {
  const ext = path.extname(file).toLowerCase()
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) { skipped++; continue }

  const input = path.join(assetsDir, file)
  const base = path.basename(file, ext)
  const output = path.join(assetsDir, base + '.webp')

  if (fs.existsSync(output)) {
    console.log(`SKIP (exists): ${file}`)
    skipped++
    continue
  }

  const isPng = ext === '.png'

  await sharp(input)
    .webp(isPng
      ? { lossless: true }          // PNG → lossless WebP (zero quality loss)
      : { quality: 92, effort: 6 }  // JPG → near-lossless WebP
    )
    .toFile(output)

  const inSize  = (fs.statSync(input).size  / 1024).toFixed(1)
  const outSize = (fs.statSync(output).size / 1024).toFixed(1)
  const saving  = (100 - (outSize / inSize) * 100).toFixed(0)
  console.log(`✓ ${file} → ${base}.webp  (${inSize}KB → ${outSize}KB, -${saving}%)`)
  converted++
}

console.log(`\nDone: ${converted} converted, ${skipped} skipped.`)
