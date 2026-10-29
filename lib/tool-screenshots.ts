import fs from 'node:fs';
import path from 'node:path';

export interface ToolScreenshot {
  slug: string;
  file: string;
  url: string;
  captured: string;
}

const MANIFEST = path.join(process.cwd(), 'public', 'tool-screenshots', 'manifest.json');

let cache: Record<string, { url: string; captured: string; file: string }> | null = null;

function loadManifest() {
  if (cache) return cache;
  let loaded: Record<string, { url: string; captured: string; file: string }> = {};
  try {
    loaded = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  } catch {
    loaded = {};
  }
  cache = loaded;
  return loaded;
}

/**
 * Returns the real, dated vendor screenshot captured for a tool, if one exists.
 * Screenshots are taken from the vendor's own homepage; nothing is generated.
 */
export function getToolScreenshot(slug: string): ToolScreenshot | null {
  const entry = loadManifest()[slug];
  if (!entry?.file) return null;

  let captured = entry.captured;
  if (!captured) return null;

  try {
    const date = new Date(captured);
    if (Number.isNaN(date.getTime())) return null;
    captured = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return null;
  }

  return { slug, file: entry.file, url: entry.url, captured };
}
