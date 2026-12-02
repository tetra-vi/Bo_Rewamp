// Creates logo-light.png: recolours the grey parts of the BonTech logo to a light grey
// for use on dark backgrounds, keeping the sky-blue dot unchanged.
// Usage: node tools/make-light-logo.js assets/img/logo.png assets/img/logo-light.png
const fs = require('fs'), zlib = require('zlib');
const [src, out] = process.argv.slice(2);
const buf = fs.readFileSync(src);
let pos = 8, ihdr, idat = [];
while (pos < buf.length) {
  const len = buf.readUInt32BE(pos), type = buf.toString('ascii', pos + 4, pos + 8);
  const data = buf.subarray(pos + 8, pos + 8 + len);
  if (type === 'IHDR') ihdr = data; else if (type === 'IDAT') idat.push(data);
  pos += 12 + len;
}
const w = ihdr.readUInt32BE(0), h = ihdr.readUInt32BE(4);
if (ihdr[8] !== 8 || ihdr[9] !== 6 || ihdr[12] !== 0) throw new Error('expects 8-bit RGBA non-interlaced');
const raw = zlib.inflateSync(Buffer.concat(idat)), bpp = 4, stride = w * bpp;
const px = Buffer.alloc(h * stride);
for (let y = 0; y < h; y++) {
  const f = raw[y * (stride + 1)], line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
  for (let x = 0; x < stride; x++) {
    const a = x >= bpp ? px[y * stride + x - bpp] : 0, b = y ? px[(y - 1) * stride + x] : 0,
      c = x >= bpp && y ? px[(y - 1) * stride + x - bpp] : 0;
    let v = line[x];
    if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
    else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
    px[y * stride + x] = v & 255;
  }
}
// The source logo sits on opaque white. Turn white into transparency, grey wordmark/dots into
// light grey (opacity from how dark the pixel is, so anti-aliased edges stay smooth), and keep the
// blue dot blue while also removing its white fringe.
const LIGHT = [233, 231, 231], GREY_LUM = 113, BLUE = [56, 174, 232];
for (let i = 0; i < px.length; i += 4) {
  const r = px[i], g = px[i + 1], b = px[i + 2], a0 = px[i + 3] / 255;
  const sat = Math.max(r, g, b) - Math.min(r, g, b);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  if (sat < 40) {
    const k = Math.min(1, Math.max(0, (255 - lum) / (255 - GREY_LUM)));
    px[i] = LIGHT[0]; px[i + 1] = LIGHT[1]; px[i + 2] = LIGHT[2]; px[i + 3] = Math.round(255 * k * a0);
  } else {
    // blue blended with white: estimate coverage from the red channel (white 255 -> blue 56)
    const k = Math.min(1, Math.max(0, (255 - r) / (255 - BLUE[0])));
    px[i] = BLUE[0]; px[i + 1] = BLUE[1]; px[i + 2] = BLUE[2]; px[i + 3] = Math.round(255 * k * a0);
  }
}
const rows = Buffer.alloc(h * (stride + 1));
for (let y = 0; y < h; y++) { rows[y * (stride + 1)] = 0; px.copy(rows, y * (stride + 1) + 1, y * stride, (y + 1) * stride); }
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = b => { let c = 0xffffffff; for (const x of b) c = crcTable[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
fs.writeFileSync(out, Buffer.concat([buf.subarray(0, 8), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0))]));
console.log('wrote', out, w + 'x' + h);
