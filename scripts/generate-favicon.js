// Generate favicon.ico and apple-touch-icon.png from public/favicon.svg
// Usage: npm run generate:favicon

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import pngToIco from 'png-to-ico'

const publicDir = path.resolve('public')
const srcSvg = path.join(publicDir, 'favicon.svg')
const outIco = path.join(publicDir, 'favicon.ico')
const outApple = path.join(publicDir, 'apple-touch-icon.png')

async function main() {
  if (!fs.existsSync(srcSvg)) {
    throw new Error('public/favicon.svg not found. Please ensure it exists.')
  }

  const tmpDir = path.join(publicDir, '.tmp-favicon')
  fs.mkdirSync(tmpDir, { recursive: true })

  // Render multiple PNG sizes from SVG
  const sizes = [16, 32, 48, 64]
  const pngPaths = []
  for (const size of sizes) {
    const outPng = path.join(tmpDir, `favicon-${size}.png`)
    await sharp(srcSvg)
      .resize(size, size, { fit: 'contain' })
      .png()
      .toFile(outPng)
    pngPaths.push(outPng)
  }

  // Create ICO from PNGs
  const icoBuffer = await pngToIco(pngPaths)
  fs.writeFileSync(outIco, icoBuffer)
  console.log('✓ Generated', outIco)

  // Generate Apple touch icon (180x180)
  await sharp(srcSvg)
    .resize(180, 180, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile(outApple)
  console.log('✓ Generated', outApple)

  // Cleanup temp PNGs
  fs.rmSync(tmpDir, { recursive: true, force: true })
}

main().catch((err) => {
  console.error('Failed to generate favicon:', err)
  process.exit(1)
})