const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const component = fs.readFileSync(path.join(root, 'components', 'ToolVideoEmbed.tsx'), 'utf8');
const library = JSON.parse(fs.readFileSync(path.join(root, 'content', 'tool-videos.json'), 'utf8'));

const ids = new Set();
for (const match of component.matchAll(/id:\s*'([A-Za-z0-9_-]{11})'/g)) ids.add(match[1]);
for (const entries of Object.values(library)) {
  for (const entry of entries) if (entry && entry.id) ids.add(entry.id);
}

const outPath = path.join(root, 'content', 'tool-video-dates.json');
const existing = fs.existsSync(outPath) ? JSON.parse(fs.readFileSync(outPath, 'utf8')) : {};
const list = [...ids].filter((id) => !existing[id]);
console.log('unique ids:', ids.size, 'to fetch:', list.length);

const CONCURRENCY = Number(process.env.CONCURRENCY || 4);
let index = 0;
let ok = 0;
let failed = 0;

const KEY = 'AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8';

async function fetchDate(id) {
  try {
    const res = await fetch(`https://www.youtube.com/youtubei/v1/player?key=${KEY}&prettyPrint=false`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        context: { client: { clientName: 'WEB', clientVersion: '2.20240101.00.00', hl: 'en', gl: 'US' } },
        videoId: id,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.microformat?.playerMicroformatRenderer?.uploadDate ?? null;
  } catch {
    return null;
  }
}

async function worker() {
  while (index < list.length) {
    const id = list[index++];
    const date = await fetchDate(id);
    if (date) {
      existing[id] = date;
      ok++;
    } else {
      failed++;
    }
    if ((ok + failed) % 50 === 0) {
      fs.writeFileSync(outPath, JSON.stringify(existing, null, 2) + '\n');
      console.log('progress', ok + failed, '/', list.length, 'ok', ok, 'miss', failed);
    }
  }
}

(async () => {
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  fs.writeFileSync(outPath, JSON.stringify(existing, null, 2) + '\n');
  console.log('done. ok', ok, 'miss', failed, 'total saved', Object.keys(existing).length);
})();
