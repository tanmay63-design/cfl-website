import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const assetsDir = path.join(__dirname, '..', 'src', 'assets')

const files = fs.readdirSync(assetsDir)
const kept = []
const deleted = []

for (const file of files) {
  if (!file.endsWith('.webp')) continue
  const base = file.slice(0, -5)
  const webpPath = path.join(assetsDir, file)

  // Find original
  const original = ['.jpg', '.jpeg', '.png'].map(e => path.join(assetsDir, base + e)).find(fs.existsSync)
  if (!original) continue

  const origSize = fs.statSync(original).size
  const webpSize = fs.statSync(webpPath).size

  if (webpSize >= origSize) {
    fs.unlinkSync(webpPath)
    deleted.push(`${file} (WebP was larger — keeping original)`)
  } else {
    kept.push(`${file} (${(origSize/1024).toFixed(1)}KB → ${(webpSize/1024).toFixed(1)}KB)`)
  }
}

console.log('\nKept WebP:')
kept.forEach(f => console.log(' ✓', f))
console.log('\nDeleted WebP (original is smaller):')
deleted.forEach(f => console.log(' ✗', f))
