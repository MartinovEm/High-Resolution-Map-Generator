// Every local file that index.html, the app manifest and README.md point to must exist.
import { readFileSync, existsSync } from 'node:fs';

const missing = [];
let checked = 0;
function need(from, ref) {
  if (!ref || /^(https?:|data:|mailto:|#|\/\/)/i.test(ref)) return;   // web address, inline data or anchor
  const file = decodeURI(ref.split(/[?#]/)[0]).replace(/^\.\//, '');
  if (!file || file === '.') return;
  checked++;
  if (!existsSync(file)) missing.push(`${from} -> ${ref}`);
}

// index.html: the page's own tags (script contents are skipped, they build HTML strings at run time)
const html = readFileSync('index.html', 'utf8').replace(/<script(\s[^>]*)?>[\s\S]*?<\/script>/gi, '');
for (const m of html.matchAll(/\s(?:src|href)\s*=\s*"([^"]+)"/gi)) need('index.html', m[1]);
// the sharing images point to the live site by full address; they must exist in assets/ too
const SITE = 'https://martinovem.github.io/High-Resolution-Map-Generator/';
for (const m of html.matchAll(/<meta[^>]+content\s*=\s*"([^"]+)"/gi)) {
  if (m[1].startsWith(SITE) && /\.(png|jpe?g|svg|webp)(\?|$)/i.test(m[1])) need('index.html', m[1].slice(SITE.length));
}

// manifest.webmanifest: must be valid JSON, and its icons must exist
const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
for (const icon of [...(manifest.icons || []), ...(manifest.screenshots || [])]) need('manifest.webmanifest', icon.src);

// README.md: images and links to files in the repository
const md = readFileSync('README.md', 'utf8');
for (const m of md.matchAll(/<img[^>]*\ssrc\s*=\s*"([^"]+)"/gi)) need('README.md', m[1]);
for (const m of md.matchAll(/\]\(([^)\s]+)/g)) need('README.md', m[1]);

for (const x of missing) console.log(`::error::missing file: ${x}`);
console.log(`${checked} local file reference(s) checked, ${missing.length} missing`);
process.exit(missing.length ? 1 : 0);
