// Generates Windows-tile style launcher icons as PNG (no dependencies).
const zlib = require('zlib');
const fs = require('fs');

function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(width, height, pixelFn) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  let p = 0;
  for (let y = 0; y < height; y++) {
    raw[p++] = 0;
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = pixelFn(x, y);
      raw[p++] = r; raw[p++] = g; raw[p++] = b; raw[p++] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function lerp(a, b, t) { return Math.round(a + (b - a) * t); }

function icon(size) {
  return png(size, size, (x, y) => {
    const t = (x + y) / (2 * size);
    const r = lerp(0x0a, 0x1c, t), g = lerp(0x5a, 0x9e, t), b = lerp(0xc4, 0xdc, t);
    const u = size / 48;
    const gap = 1.4 * u;
    const half = 2 * u;
    const cell = 18 * u;
    const cx = size / 2, cy = size / 2;
    const inX = Math.abs(x - cx) <= cell / 2 + half;
    const inY = Math.abs(y - cy) <= cell / 2 + half;
    const inGapX = Math.abs(x - cx) < half + gap / 2;
    const inGapY = Math.abs(y - cy) < half + gap / 2;
    const inCellX = Math.abs(x - cx) <= cell / 2;
    const inCellY = Math.abs(y - cy) <= cell / 2;
    if (inX && inY && !(inGapX && inGapY) && inCellX && inCellY) return [255, 255, 255, 255];
    if (inX && inY && inGapX && inGapY) {
      const edge = Math.abs(x - cx) > cell / 2 - half || Math.abs(y - cy) > cell / 2 - half;
      if (edge) return [255, 255, 255, 255];
    }
    return [r, g, b, 255];
  });
}

fs.mkdirSync('icons', { recursive: true });
fs.writeFileSync('icons/icon-192.png', icon(192));
fs.writeFileSync('icons/icon-512.png', icon(512));
console.log('icons written');
