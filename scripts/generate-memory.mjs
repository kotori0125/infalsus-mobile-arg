import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Reproducible, lossless background. The clue is rasterized, transformed, then
// encoded one intensity level above the constant blue/red channel difference.
const width = 1600, height = 1200
const pixels = Buffer.alloc(width * height * 3)
const mask = new Uint8Array(width * height)
let seed = 771305
const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 }
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const haze = Math.exp(-(((x - 850) / 670) ** 2 + ((y - 560) / 690) ** 2))
    const level = Math.round(6 + haze * 7 + random() * 3)
    const p = (y * width + x) * 3
    pixels[p] = level; pixels[p + 1] = level + 1; pixels[p + 2] = level + 3
  }
}
function star(x, y, brightness) {
  if (x < 0 || x >= width || y < 0 || y >= height) return
  const p = (y * width + x) * 3
  const level = Math.min(220, pixels[p] + brightness)
  pixels[p] = level; pixels[p + 1] = level + 1; pixels[p + 2] = level + 3
}
for (let n = 0; n < 1900; n++) {
  const x = Math.floor(random() * width), y = Math.floor(random() * height)
  const light = Math.round(10 + random() ** 4 * 145)
  star(x, y, light)
  if (light > 100) {
    star(x - 1, y, 12); star(x + 1, y, 12)
    star(x, y - 1, 12); star(x, y + 1, 12)
  }
}

const glyphs = {
  i: ['00100', '00000', '01100', '00100', '00100', '00100', '01110'],
  n: ['00000', '00000', '11110', '10001', '10001', '10001', '10001'],
  t: ['00100', '00100', '11111', '00100', '00100', '00100', '00011'],
}
const text = 'init', scale = 12, textWidth = 23 * scale
const angle = -12 * Math.PI / 180
for (let y = 650; y < 1000; y++) {
  for (let x = 560; x < 1040; x++) {
    const dx = x - 800, dy = y - 840
    const ry = -Math.sin(angle) * dx + Math.cos(angle) * dy
    const rx = Math.cos(angle) * dx + Math.sin(angle) * dy - .16 * ry
    const gx = Math.floor((rx + textWidth / 2) / scale)
    const gy = Math.floor((ry + 7 * scale / 2) / scale)
    const index = Math.floor(gx / 6), column = gx % 6
    if (gy >= 0 && gy < 7 && index >= 0 && index < 4 && column >= 0 && column < 5
      && glyphs[text[index]][gy][column] === '1') {
      mask[y * width + x] = 1
      pixels[(y * width + x) * 3 + 2] += 1
    }
  }
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1
  return n >>> 0
})
function chunk(type, data) {
  const name = Buffer.from(type), length = Buffer.alloc(4), crc = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  let c = 0xffffffff
  for (const byte of Buffer.concat([name, data])) c = crcTable[(c ^ byte) & 255] ^ (c >>> 8)
  crc.writeUInt32BE((c ^ 0xffffffff) >>> 0)
  return Buffer.concat([length, name, data, crc])
}
function png(rgb) {
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0); header.writeUInt32BE(height, 4)
  header[8] = 8; header[9] = 2
  const rows = Buffer.alloc(height * (width * 3 + 1))
  for (let y = 0; y < height; y++) rgb.copy(rows, y * (width * 3 + 1) + 1, y * width * 3, (y + 1) * width * 3)
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header), chunk('IDAT', deflateSync(rows)), chunk('IEND', Buffer.alloc(0))])
}
const destination = fileURLToPath(new URL('../src/assets/memory.png', import.meta.url))
mkdirSync(fileURLToPath(new URL('../src/assets/', import.meta.url)), { recursive: true })
writeFileSync(destination, png(pixels))

// Verify extraction from actual RGB data, rather than the original letter mask.
let cluePixels = 0
const extracted = Buffer.alloc(pixels.length)
for (let i = 0; i < mask.length; i++) {
  const value = pixels[i * 3 + 2] - pixels[i * 3] - 3
  if (value !== mask[i]) throw new Error('Clue extraction failed')
  cluePixels += value
  extracted.fill(value * 255, i * 3, i * 3 + 3)
}
if (process.argv[2]) writeFileSync(process.argv[2], png(extracted))
console.log(`Generated ${width}×${height} starfield; verified ${cluePixels} clue pixels.`)
