import fs from 'node:fs';
import path from 'node:path';

const docsDir = 'docs';
const pages = fs.readdirSync(docsDir).filter((f) => f.endsWith('.md'));
const problems = [];

for (const page of pages) {
  const text = fs.readFileSync(path.join(docsDir, page), 'utf8');
  for (const m of text.matchAll(/\]\(([^)]+)\)/g)) {
    const target = m[1].split('#')[0];
    if (!target || /^(https?:|mailto:|\/)/.test(target)) continue;
    if (!fs.existsSync(path.join(docsDir, target))) problems.push(`${page}: missing link target ${target}`);
  }
}

const files = ['README.md', 'src/pages/index.js', 'static/img/architecture.svg', ...pages.map((p) => `docs/${p}`)];
const patterns = [/\.ts\.net/i, /C:\\Users\\/i, /\.token\.dpapi/i, /Bearer\s+[A-Za-z0-9_-]{24,}/, /\b[A-Za-z0-9_-]{43}\b/];
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  for (const re of patterns) if (re.test(text)) problems.push(`${file}: matches ${re}`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Checked ${pages.length} pages: local links and sensitive patterns.`);
