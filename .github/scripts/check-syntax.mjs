// Compiles our own JavaScript in index.html without running it, so a syntax error fails the check: every inline
// <script> and every inline event handler (onclick="..." and the like, which the browser compiles only on first use).
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const lineAt = (text, index) => text.slice(0, index).split('\n').length;
let count = 0, bad = 0;

const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
let m;
while ((m = re.exec(html))) {
  const attrs = m[1] || '';
  if (/\ssrc\s*=/i.test(attrs)) continue;   // external library, not ours
  const type = (attrs.match(/\stype\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
  if (type && !/^(text|application)\/javascript$/i.test(type)) continue;   // data or module blocks are not classic scripts
  count++;
  const line = lineAt(html, m.index);
  try {
    new vm.Script(m[2], { filename: `index.html (script from line ${line})` });
  } catch (e) {
    bad++;
    const rel = Number((String(e.stack || '').split('\n')[0].match(/:(\d+)$/) || [])[1]);   // line inside the script
    const at = rel ? line + rel - 1 : line;
    console.log(`::error file=index.html,line=${at}::${e.name}: ${e.message} (index.html line ${at})`);
  }
}

// Inline handlers in the page's tags (script contents blanked first, keeping the line numbers)
const tags = html.replace(/<script(\s[^>]*)?>[\s\S]*?<\/script>/gi, s => s.replace(/[^\n]/g, ''));
const unescape = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
for (const a of tags.matchAll(/\s(on[a-z]+)\s*=\s*"([^"]*)"/gi)) {
  count++;
  try {
    new vm.Script(`(function (event) {\n${unescape(a[2])}\n})`);   // handlers may "return false"
  } catch (e) {
    bad++;
    const at = lineAt(tags, a.index + 1);
    console.log(`::error file=index.html,line=${at}::${a[1]} handler: ${e.name}: ${e.message} (index.html line ${at})`);
  }
}

console.log(`${count} script(s) and inline handler(s) compiled, ${bad} with errors`);
process.exit(bad || !count ? 1 : 0);
