import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const assetsDir = path.join(root, 'src', 'assets')

// Build set of available .webp filenames (without extension, lowercased for lookup)
const webpFiles = new Set(
  fs.readdirSync(assetsDir)
    .filter(f => f.endsWith('.webp'))
    .map(f => f.slice(0, -5)) // strip .webp
)

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8')
  let changed = false

  // Match import statements referencing image files
  const updated = content.replace(
    /(from\s+['"])((?:[^'"]*\/)?([^'"]+?))\.(jpg|jpeg|png)(['"'])/g,
    (match, prefix, fullPath, name, ext, quote) => {
      // Check if a .webp version exists for this file
      if (webpFiles.has(name)) {
        changed = true
        return `${prefix}${fullPath}.webp${quote}`
      }
      return match
    }
  )

  if (changed) {
    fs.writeFileSync(filePath, updated, 'utf8')
    console.log('✓ Updated:', path.relative(root, filePath))
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue
      walk(full)
    } else if (entry.name.endsWith('.jsx') || entry.name.endsWith('.js') || entry.name.endsWith('.css')) {
      processFile(full)
    }
  }
}

walk(path.join(root, 'src'))
console.log('\nDone.')
