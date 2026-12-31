/* Records the pixel size of every picture in public/assets/images, so the pages
   can state it (src/utils/imageSize.js). A browser that knows a picture's size
   leaves room for it, and the text does not jump when it arrives.

   Run with the sitemap on every build. Reads only the first bytes of each file;
   no image library needed. */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const PUBLIC = fileURLToPath(new URL('../public/', import.meta.url));
const OUT = fileURLToPath(new URL('../src/data/imageSizes.json', import.meta.url));

function sizeOf(buf) {
  if (buf.readUInt32BE(0) === 0x89504e47) return [buf.readUInt32BE(16), buf.readUInt32BE(20)];   // PNG

  if (buf.toString('latin1', 0, 4) === 'RIFF' && buf.toString('latin1', 8, 12) === 'WEBP') {
    const kind = buf.toString('latin1', 12, 16);
    if (kind === 'VP8X') return [buf.readUIntLE(24, 3) + 1, buf.readUIntLE(27, 3) + 1];
    if (kind === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
    if (kind === 'VP8L') {
      const bits = buf.readUInt32LE(21);
      return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
    }
  }

  if (buf.readUInt16BE(0) === 0xffd8) {   // JPEG: walk the segments to the frame header
    let at = 2;
    let turned = false;
    while (at < buf.length - 9) {
      if (buf[at] !== 0xff) { at += 1; continue; }
      const marker = buf[at + 1];
      if (marker === 0xff) { at += 1; continue; }
      if (marker === 0xe1 && buf.toString('latin1', at + 4, at + 8) === 'Exif') turned = isTurned(buf.subarray(at + 10));
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        const size = [buf.readUInt16BE(at + 7), buf.readUInt16BE(at + 5)];
        return turned ? size.reverse() : size;
      }
      at += 2 + buf.readUInt16BE(at + 2);
    }
  }
  return null;
}

/* A drawing has no pixels; its proportions are what matters. */
function svgSize(text) {
  const tag = text.match(/<svg\b[^>]*>/i)?.[0] || '';
  const box = tag.match(/\bviewBox=["']([^"']+)/i)?.[1].trim().split(/[\s,]+/).map(Number);
  const attr = (name) => Number(tag.match(new RegExp(`\\s${name}=["']([\\d.]+)(?:px)?["']`, 'i'))?.[1]);
  const [w, h] = [attr('width') || box?.[2], attr('height') || box?.[3]];
  return w && h ? [Math.round(w), Math.round(h)] : null;
}

/* A phone photo may be stored sideways with a note to turn it. */
function isTurned(tiff) {
  const little = tiff.toString('latin1', 0, 2) === 'II';
  const u16 = (o) => (little ? tiff.readUInt16LE(o) : tiff.readUInt16BE(o));
  const u32 = (o) => (little ? tiff.readUInt32LE(o) : tiff.readUInt32BE(o));
  const start = u32(4);
  for (let i = 0; i < u16(start); i += 1) {
    const entry = start + 2 + i * 12;
    if (u16(entry) === 0x0112) return u16(entry + 8) >= 5;
  }
  return false;
}

const sizes = {};
for (const entry of readdirSync(join(PUBLIC, 'assets/images'), { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(png|jpe?g|webp|svg)$/i.test(entry.name)) continue;
  const file = join(entry.parentPath ?? entry.path, entry.name);
  const bytes = readFileSync(file);
  const size = /\.svg$/i.test(entry.name) ? svgSize(bytes.toString('utf8')) : sizeOf(bytes);
  if (size) sizes[`/${relative(PUBLIC, file).replace(/\\/g, '/')}`] = size;
  else console.warn(`  ! could not read the size of ${entry.name}`);
}

const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => (a < b ? -1 : 1)));
writeFileSync(OUT, `{\n${Object.entries(sorted).map(([k, v]) => `  ${JSON.stringify(k)}: [${v}]`).join(',\n')}\n}\n`, 'utf8');
console.log(`imageSizes.json: ${Object.keys(sizes).length} pictures`);
