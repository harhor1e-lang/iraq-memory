import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const HOURS = 48;
const marker = 'maintenance/last-run.txt';
const now = Date.now();
const forceAudit = process.env.GITHUB_EVENT_NAME === 'push';
if (!forceAudit && existsSync(marker)) {
  const previous = Date.parse(readFileSync(marker, 'utf8').trim());
  if (Number.isFinite(previous) && now - previous < HOURS * 60 * 60 * 1000) {
    console.log('Maintenance interval not reached; skipping.');
    process.exit(0);
  }
}
if (forceAudit) console.log('Running a forced audit after maintenance code changes.');

const history = await readFile('src/data/history.ts', 'utf8');
const app = await readFile('src/App.tsx', 'utf8');
const imageUrls = [...history.matchAll(/image:\s*\{\s*["']?url["']?\s*:\s*["']([^"']+)["']/g)].map(m => m[1]);
const sourceUrls = [...history.matchAll(/source:\s*["'](https?:\/\/[^"']+)["']/g)].map(m => m[1]);
const modelUrls = [...app.matchAll(/https:\/\/sketchfab\.com\/models\/[^"'\s]+/g)].map(m => m[0]);
const unique = (items) => [...new Set(items)];
const images = unique(imageUrls);
const sources = unique(sourceUrls);
const models = unique(modelUrls);

async function check(url, kind) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        headers: kind === 'image' ? { Range: 'bytes=0-0', 'User-Agent': 'IRAQ-Memory-Maintenance/1.0' } : { 'User-Agent': 'IRAQ-Memory-Maintenance/1.0' },
        signal: AbortSignal.timeout(15000)
      });
      const type = response.headers.get('content-type') || '';
      const okStatus = response.status >= 200 && response.status < 400;
      const okType = kind !== 'image' || type.toLowerCase().startsWith('image/');
      await response.body?.cancel().catch(() => {});
      if ((response.status === 429 || response.status === 503) && attempt < 2) {
        await new Promise(resolve => setTimeout(resolve, 1200 * (attempt + 1)));
        continue;
      }
      return { url, ok: okStatus && okType, status: response.status, contentType: type, finalUrl: response.url };
    } catch (error) {
      lastError = error;
      if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 1200 * (attempt + 1)));
    }
  }
  return { url, ok: false, error: String(lastError?.message || lastError || 'Unknown fetch error') };
}

async function pool(items, kind, limit = 5) {
  const results = [];
  let index = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (index < items.length) {
      const current = items[index++];
      results.push(await check(current, kind));
    }
  }));
  return results;
}

const [imageResults, sourceResults, modelResults] = await Promise.all([
  pool(images, 'image', 3),
  pool(sources, 'source', 3),
  pool(models, 'model', 3)
]);
const broken = [...imageResults, ...sourceResults, ...modelResults].filter(item => !item.ok);
const status = {
  checkedAt: new Date(now).toISOString(),
  intervalHours: HOURS,
  summary: {
    images: { checked: imageResults.length, healthy: imageResults.length - imageResults.filter(x => !x.ok).length, broken: imageResults.filter(x => !x.ok).length },
    sources: { checked: sourceResults.length, healthy: sourceResults.length - sourceResults.filter(x => !x.ok).length, broken: sourceResults.filter(x => !x.ok).length },
    models: { checked: modelResults.length, healthy: modelResults.length - modelResults.filter(x => !x.ok).length, broken: modelResults.filter(x => !x.ok).length }
  },
  broken
};
await mkdir('public', { recursive: true });
await mkdir('maintenance', { recursive: true });
await writeFile('public/maintenance-status.json', JSON.stringify(status, null, 2) + '\n');
await writeFile(marker, status.checkedAt + '\n');
console.log(JSON.stringify(status.summary, null, 2));
if (broken.length) console.log("Some external resources are unavailable; missing photographs are shown as unavailable rather than replaced with invented imagery.");
