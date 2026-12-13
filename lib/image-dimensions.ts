import fs from 'node:fs';
import path from 'node:path';

const cache = new Map<string, { width: number; height: number } | null>();

function readJpegSize(buf: Buffer): { width: number; height: number } | null {
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker >= 0xc0 && marker <= 0xc3) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
    }
    offset += 2 + buf.readUInt16BE(offset + 2);
  }
  return null;
}

/**
 * Intrinsic size for a file under public/, used to emit width/height on content
 * images so the browser can reserve layout space before the image loads.
 * Returns null for remote URLs or unreadable files.
 */
export function getLocalImageSize(url: string): { width: number; height: number } | null {
  if (!url || !url.startsWith('/')) return null;
  if (cache.has(url)) return cache.get(url)!;

  let size: { width: number; height: number } | null = null;
  try {
    const file = path.join(process.cwd(), 'public', url.replace(/^\//, ''));
    const buf = fs.readFileSync(file);

    if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
      size = { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    } else if (buf.length > 10 && buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) {
      size = { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
    } else if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      size = readJpegSize(buf);
    } else if (buf.length > 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const format = buf.toString('ascii', 12, 16);
      if (format === 'VP8X') {
        size = {
          width: 1 + buf.readUIntLE(24, 3),
          height: 1 + buf.readUIntLE(27, 3),
        };
      } else if (format === 'VP8 ') {
        size = { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
      } else if (format === 'VP8L') {
        const bits = buf.readUInt32LE(21);
        size = { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      }
    }
  } catch {
    size = null;
  }

  cache.set(url, size);
  return size;
}
