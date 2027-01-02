import { Buffer } from 'node:buffer';
import { copyFile, mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { YAML } from 'bun';

const output = '.amplify-hosting';
const compute = `${output}/compute/default`;
const { version } = JSON.parse(await readFile('node_modules/nuxt/package.json', 'utf8'));

// Nuxt Content's Amplify preset skips these files, but static search needs them in the browser.
for (const collection of ['docs', 'credits', 'donate']) {
  const dump = await readFile(`.output/public/__nuxt_content/${collection}/sql_dump.txt`, 'utf8');
  const sql = JSON.parse(gunzipSync(Buffer.from(dump, 'base64')).toString());
  if (!sql.some((statement) => statement.startsWith(`INSERT INTO _content_${collection} `))) {
    throw new Error(`Missing records in the ${collection} search database`);
  }
}

const sitemap = await readFile('.output/public/sitemap.xml', 'utf8');
for (const file of await readdir('content/updates')) {
  if (!file.endsWith('.md')) continue;
  const markdown = await readFile(`content/updates/${file}`, 'utf8');
  const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?$/m);
  if (!frontmatter) throw new Error(`Missing front matter in ${file}`);
  const { path, publishedAt } = YAML.parse(frontmatter[1]);
  if (!publishedAt) continue;
  const html = await readFile(`.output/public${path}.html`, 'utf8');
  if (!html.includes('<article')) throw new Error(`Missing article at ${path}`);
  if (!sitemap.includes(`<loc>https://www.reaparr.rocks${path}</loc>`)) {
    throw new Error(`Missing published update in sitemap: ${path}`);
  }
}

await rm(output, { recursive: true, force: true });
await mkdir(compute, { recursive: true });
await rename('.output/public', `${output}/static`);
await copyFile(`${output}/static/404.html`, `${compute}/404.html`);
await copyFile('scripts/amplify-404.mjs', `${compute}/server.mjs`);
await writeFile(`${output}/deploy-manifest.json`, JSON.stringify({
  version: 1,
  framework: { name: 'nuxt', version },
  routes: [
    { path: '/*', target: { kind: 'Static' }, fallback: { kind: 'Compute', src: 'default' } },
  ],
  computeResources: [
    { name: 'default', runtime: 'nodejs22.x', entrypoint: 'server.mjs' },
  ],
}, null, 2));
