import { readdir, readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const mode = process.argv[2];
const root = process.argv[3] ?? '.output/public';
const site = 'https://www.reaparr.rocks';
const failures = new Set();

function parsePage(html) {
  const anchors = new Set();
  const links = new Set();
  new globalThis.HTMLRewriter().on('*', {
    element(el) {
      const id = el.getAttribute('id');
      if (id) anchors.add(id);
      for (const attr of ['href', 'src', 'poster', 'srcset']) {
        const value = el.getAttribute(attr)?.replaceAll('&amp;', '&');
        if (!value || value.startsWith('data:')) continue;
        if (attr === 'srcset') {
          for (const candidate of value.split(',')) links.add(candidate.trim().split(/\s+/, 1)[0]);
        } else {
          links.add(value);
        }
      }
    },
  }).transform(html);
  return { anchors, links };
}

async function checkPages() {
  const files = new Set(await readdir(root, { recursive: true }));
  const pages = new Map();
  const external = new Map();
  for (const file of files) {
    if (file.endsWith('.html')) pages.set(file, parsePage(await readFile(path.join(root, file), 'utf8')));
  }
  if (!pages.size) throw new Error(`No generated pages found in ${root}`);

  for (const [file, { links }] of pages) {
    const base = new URL(file.replace(/(?:^|\/)index\.html$/, '/').replace(/\.html$/, ''), `${site}/`);
    for (const link of links) {
      const url = new URL(link, base);
      if (!['http:', 'https:'].includes(url.protocol)) continue;
      if (url.origin !== site) {
        if (['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) continue;
        if (url.hostname === 'github.com' && url.pathname.includes('/releases/download/')) continue;
        if (url.hostname === 'github.com' && url.pathname.includes('/releases/latest/download/')) continue;
        url.hash = '';
        external.set(url.href, file);
        continue;
      }
      if (mode !== 'local') continue;
      const name = decodeURIComponent(url.pathname.slice(1)).replace(/\/$/, '');
      const target = [name, `${name}.html`, name ? `${name}/index.html` : 'index.html'].find((p) => pages.has(p));
      if (!target && !files.has(name)) failures.add(`${file}: missing ${link}`);
      if (target && url.hash && !pages.get(target).anchors.has(decodeURIComponent(url.hash.slice(1)))) {
        failures.add(`${file}: missing fragment ${link}`);
      }
    }
  }
  if (mode === 'local') {
    console.log(`Checked local links and fragments in ${pages.size} generated pages.`);
    return;
  }

  const queue = external.entries();
  async function checkNext() {
    for (const [url, file] of queue) {
      try {
        let response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(10000) });
        if ([405, 501].includes(response.status)) {
          response = await fetch(url, { headers: { Range: 'bytes=0-0' }, signal: AbortSignal.timeout(10000) });
          await response.body?.cancel();
        }
        if (!response.ok) failures.add(`${file}: ${url}: HTTP ${response.status}`);
      } catch (error) {
        failures.add(`${file}: ${url}: ${error.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(8, external.size) }, checkNext));
  console.log(`Checked ${external.size} external URLs.`);
}

function releases(...args) {
  const result = spawnSync('gh', ['release', ...args, '--repo', 'Reaparr/Reaparr'], { encoding: 'utf8' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr.trim());
  return JSON.parse(result.stdout);
}

async function checkInstallers() {
  const component = await readFile('app/components/General/DesktopDownloads.vue', 'utf8');
  const expected = [...component.matchAll(/(stable|dev)Asset:\s*'([^']+)'/g)];
  if (!expected.length) throw new Error('No desktop installer filenames found.');
  const dev = releases('list', '--exclude-drafts', '--limit', '100', '--json', 'tagName,isPrerelease')
    .find((release) => release.isPrerelease && /^v\d+\.\d+\.\d+-dev\.\d+$/.test(release.tagName));
  if (!dev) throw new Error('No Dev release in the last 100 releases.');
  const channels = {
    stable: releases('view', '--json', 'assets,tagName'),
    dev: releases('view', dev.tagName, '--json', 'assets,tagName'),
  };
  for (const [, channel, filename] of expected) {
    const release = channels[channel];
    if (!release.assets.some((asset) => asset.name === filename && asset.state === 'uploaded' && asset.size > 0)) {
      failures.add(`${release.tagName}: missing or incomplete installer ${filename}`);
    }
  }
  console.log(`Checked ${expected.length} installers for ${channels.stable.tagName} and ${dev.tagName}.`);
}

if (mode === 'installers') await checkInstallers();
else if (mode === 'local' || mode === 'external') await checkPages();
else throw new Error('Usage: bun scripts/check-links.mjs <local|external|installers> [generated-site-root]');

if (failures.size) {
  for (const failure of failures) console.error(failure);
  process.exitCode = 1;
}
