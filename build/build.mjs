// Static site generator for ЖК H2O. Usage: node build/build.mjs  →  ./docs
import fs from 'node:fs';
import path from 'node:path';
import { site } from './site.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'docs');
const DATA = path.join(ROOT, 'build/data');
globalThis.BUILD_ID = Date.now().toString(36);

const lib = await import('./lib.mjs');
const { home } = await import('./pages/home.mjs');
const { catalog, layoutPage } = await import('./pages/catalog.mjs');
const { pricesPage, eoseliaPage, complexPage, genplanPage, docsPage } = await import('./pages/info.mjs');
const { progressPage, galleryPage, newsList, newsArticle, contactsPage, notFound } = await import('./pages/media.mjs');

const read = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));
const layouts = read('layouts.json');
const floors = read('floors.json');
const news = read('news.json');
const gallery = read('gallery.json');

/* latest construction report → structured progress per house */
function parseProgress() {
  const n = news.find((x) => x.cat === 'progress');
  if (!n) return null;
  const text = n.body.replace(/<br\s*\/?>/g, '\n').replace(/<\/p>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&ndash;|&mdash;/g, '–').replace(/&[a-z]+;/g, ' ');
  const houses = [];
  let cur = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim().replace(/[;.]$/, '');
    if (!line) continue;
    const hm = line.match(/^Будинок\s+(\d+)\s*$/);
    if (hm) { cur = { n: +hm[1], items: [], notes: [] }; houses.push(cur); continue; }
    if (/^Будинок\s+1\s*–/.test(line)) { cur = null; continue; }
    if (!cur) continue;
    const im = line.match(/^(.+?)\s*[–-]\s*(\d+)\s*%$/);
    if (im) cur.items.push({ name: im[1].trim(), v: +im[2] });
    else if (line.length < 90 && !/^(З повагою|Дізнайтеся|Звіт|Фотозвіт|Шановні|Раді)/.test(line)) cur.notes.push(line);
  }
  return { label: n.title.replace('Хід будівництва:', '').trim().replace(/^./, (c) => c.toUpperCase()), slug: n.slug, houses };
}
const progress = parseProgress();

/* output */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const pages = [];
function write(rel, depth, render, { sitemap = true, priority = 0.6 } = {}) {
  lib.setDepth(depth);
  const html = render();
  const file = path.join(OUT, rel, rel.endsWith('.html') ? '' : 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (sitemap) pages.push({ loc: site.url + rel, priority });
}

const ctx = { layouts, floors, news, gallery, progress };
write('', 0, () => home(ctx), { priority: 1 });
write('kvartyry/', 1, () => catalog(ctx), { priority: 0.9 });
for (const l of layouts) write(`kvartyry/${l.slug}/`, 2, () => layoutPage(l, ctx), { priority: 0.7 });
write('tsiny/', 1, () => pricesPage(ctx), { priority: 0.9 });
write('yeoselia/', 1, () => eoseliaPage(ctx), { priority: 0.8 });
write('kompleks/', 1, () => complexPage(ctx), { priority: 0.8 });
write('genplan/', 1, () => genplanPage(ctx));
write('dokumenty/', 1, () => docsPage(ctx));
write('hid-budivnytstva/', 1, () => progressPage(ctx), { priority: 0.7 });
write('galereya/', 1, () => galleryPage(ctx), { priority: 0.7 });
write('novyny/', 1, () => newsList(ctx), { priority: 0.6 });
for (const n of news) write(`novyny/${n.slug}/`, 2, () => newsArticle(n, ctx), { priority: 0.5 });
write('kontakty/', 1, () => contactsPage(ctx), { priority: 0.8 });

// 404: served from any depth on static hosts → absolute base (override with BASE=/h2o/ for GitHub Pages)
const BASE = process.env.BASE || '/';
lib.setDepth(0);
const page404 = (base) => lib.page({ title: 'Сторінку не знайдено — ЖК H2O', description: 'Сторінку не знайдено.', body: notFound(), noindex: true, base });
fs.writeFileSync(path.join(OUT, '404.html'), page404(BASE));

// GitHub Pages served from the repository root (site lives in /docs):
// PAGES_BASE=/h2o/docs/ adds a root 404 and a root redirect to docs/.
if (process.env.PAGES_BASE) {
  const ROOT = path.resolve(OUT, '..');
  fs.writeFileSync(path.join(ROOT, '404.html'), page404(process.env.PAGES_BASE));
  fs.writeFileSync(path.join(ROOT, 'index.html'), `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>ЖК H2O</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=docs/"><link rel="canonical" href="docs/"><script>location.replace('docs/' + location.search + location.hash)</script></head><body><a href="docs/">ЖК H2O — перейти на сайт</a></body></html>\n`);
  fs.writeFileSync(path.join(ROOT, '.nojekyll'), '');
}

/* assets */
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}
for (const dir of ['img', 'svg', 'docs', 'fonts']) if (fs.existsSync(path.join(ROOT, 'public', dir))) copyDir(path.join(ROOT, 'public', dir), path.join(OUT, dir));
fs.mkdirSync(path.join(OUT, 'assets/css'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'assets/js'), { recursive: true });

const fontsCss = fs.readFileSync(path.join(ROOT, 'public/fonts/fonts.css'), 'utf8');
const css = (fontsCss + '\n' + fs.readFileSync(path.join(ROOT, 'src/css/main.css'), 'utf8'))
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s*\n\s*/g, '\n')
  .replace(/\n+/g, '\n');
fs.writeFileSync(path.join(OUT, 'assets/css/main.css'), css);
fs.copyFileSync(path.join(ROOT, 'src/js/main.js'), path.join(OUT, 'assets/js/main.js'));
for (const f of fs.readdirSync(path.join(ROOT, 'src/static'))) fs.copyFileSync(path.join(ROOT, 'src/static', f), path.join(OUT, f.startsWith('favicon') || f.startsWith('apple') ? `assets/${f}` : f));

fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${p.loc}</loc><priority>${p.priority}</priority></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

lib.reportMissing();
console.log(`✓ ${pages.length} pages → docs/  (progress: ${progress?.label}, houses: ${progress?.houses.map((h) => h.n).join(',')})`);
