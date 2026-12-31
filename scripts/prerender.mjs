/* ==========================================================================
   Writes a finished HTML file for every public page into dist/.
   ==========================================================================
   Without this the site is one almost empty HTML file that JavaScript fills in.
   Search engines have to run that JavaScript to see anything; ChatGPT, Claude,
   Perplexity and WhatsApp previews never do. After this step each address has
   its own file with its own title, description, canonical address, structured
   data and full text. React then takes over the same markup in the browser.

   Runs after `vite build` and `vite build --ssr` (see package.json) and writes:

     dist/<page>/index.html   one per address in scripts/routes.mjs
     dist/blog/<slug>/…       one per published article (needs the API, below)
     dist/app.html            the empty shell: the admin panel, and articles
                              published since the last build
     dist/404.html            "page not found", marked noindex
     dist/_redirects          old addresses → new, from src/data/redirects.json

   Articles come from the API named by PRERENDER_API_URL, or VITE_API_URL. If it
   is not set or does not answer, the build still succeeds: the articles are
   then drawn in the browser, and a warning says so.
   ========================================================================== */
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

import { SITE_ORIGIN } from '../src/config/site.js';
import { PUBLIC_ROUTES } from './routes.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const DIST = join(ROOT, 'dist');
const SERVER = join(ROOT, 'dist-ssr');

const env = { ...loadEnv('production', ROOT, ''), ...process.env };
const API = String(env.PRERENDER_API_URL || env.VITE_API_URL || '').replace(/\/+$/, '');

/* React's development build prints a page of advice per page rendered. Set before
   it is imported, which is when it decides. */
process.env.NODE_ENV = 'production';

const template = await readFile(join(DIST, 'index.html'), 'utf8');
const { render, routeSource } = await import(pathToFileURL(join(SERVER, 'entry-server.js')).href);

/* ─── Assembling one page ────────────────────────────────────────────────── */

const HEAD = /<!--head-->[\s\S]*?<!--\/head-->/;
const ROOT_DIV = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT_DIV)) {
  throw new Error('index.html has lost its <!--head--> markers or its empty #root element.');
}

/* A page's own stylesheets and scripts, found by following its file through the
   build's manifest. Those already in the template are left out. */
const manifest = JSON.parse(await readFile(join(DIST, '.vite/manifest.json'), 'utf8'));
function assetTags(path) {
  const css = new Set();
  const js = new Set();
  const visit = (key) => {
    const chunk = manifest[key];
    if (!chunk || js.has(chunk.file)) return;
    (chunk.imports || []).forEach(visit);
    js.add(chunk.file);
    (chunk.css || []).forEach((f) => css.add(f));
  };
  const source = routeSource(path);
  if (source && !manifest[source]) throw new Error(`${source} is not in the build — was the page renamed? (ROUTE_PAGES in App.jsx)`);
  visit(source);
  const missing = (files) => [...files].filter((f) => !template.includes(`/${f}`));
  return [
    ...missing(css).map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`),
    ...missing(js).map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
  ].map((tag) => `  ${tag}\n`).join('');
}

/* Functions, not strings, as replacements: a "$&" in an article would otherwise
   be read as an instruction. */
const page = ({ headHtml, html = '', dataHtml = '', path = null }) => template
  .replace(HEAD, () => headHtml)
  .replace('</head>', () => `${path ? assetTags(path) : ''}</head>`)
  .replace(ROOT_DIV, () => `<div id="root"${path ? ` data-ssr-path="${path}"` : ''}>${html}</div>${dataHtml}`);

const written = new Set();
async function write(path, contents) {
  const file = join(DIST, path === '/' ? '' : path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, contents, 'utf8');
  written.add(path);
}

const links = new Map();   // internal address → the first page that links to it
async function build(path, data) {
  const out = await render(path, data);
  if (!out.head) throw new Error(`${path} sets no title or description (it has no <SEO>).`);
  if (/<meta name="robots" content="noindex/.test(out.headHtml)) {
    throw new Error(`${path} is in the list of public pages but renders "not found".`);
  }
  if ((out.html.match(/<h1[\s>]/g) || []).length !== 1) {
    console.warn(`  ! ${path} should have exactly one <h1>`);
  }
  for (const [, href] of out.html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)) {
    if (!links.has(href)) links.set(href, path);
  }
  await write(path, page({ ...out, path }));
}

/* ─── Articles ───────────────────────────────────────────────────────────── */

async function api(path) {
  /* Long enough for a sleeping host to wake up. */
  const res = await fetch(`${API}${path}`, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${path} answered ${res.status}`);
  return res.json();
}

const cleanSlug = (slug) => slug.replace(/^https-www-transpower-net-in-/, '');

async function loadBlog() {
  if (!API) return null;
  const first = await api('/api/posts?page=1&limit=50');
  if (!Array.isArray(first.posts)) throw new Error('unexpected answer');
  const summaries = [...first.posts];
  for (let p = 2; p <= first.totalPages; p += 1) {
    summaries.push(...(await api(`/api/posts?page=${p}&limit=50`)).posts);
  }
  /* The same call BlogPage makes, so the list it starts from is the same. */
  const [list, { tags }] = await Promise.all([api('/api/posts?page=1&limit=9'), api('/api/posts/tags')]);

  const articles = [];
  for (let i = 0; i < summaries.length; i += 6) {
    articles.push(...await Promise.all(summaries.slice(i, i + 6).map(async ({ slug }) => ({
      slug: cleanSlug(slug),
      /* count=0: being built is not being read. */
      ...await api(`/api/posts/${encodeURIComponent(slug)}?count=0`),
    }))));
  }
  return { list, tags, articles };
}

let blog = null;
try {
  blog = await loadBlog();
  if (!blog) console.warn('\n  ! Articles not pre-rendered: set VITE_API_URL (or PRERENDER_API_URL) for the build.');
} catch (err) {
  console.warn(`\n  ! Articles not pre-rendered: ${API} — ${err.message}`);
}

/* ─── Pages ──────────────────────────────────────────────────────────────── */

const pageData = {
  '/': blog && { latestPosts: blog.list.posts.slice(0, 3) },
  '/blog': blog && { blogList: blog.list, blogTags: blog.tags },
};

for (const { loc } of PUBLIC_ROUTES) await build(loc, pageData[loc] || null);

for (const { slug, post, related } of blog?.articles || []) {
  await build(`/blog/${slug}`, { post: { slug, post, related } });
}

/* The shell for addresses this build has no file for. No canonical and no
   robots tag: a new article opens through it, and Google may not run the page's
   scripts at all once it has read "noindex". robots.txt keeps /admin out. */
const shellHead = '<title>Transpower Technologies Pvt. Ltd.</title>';
await writeFile(join(DIST, 'app.html'), page({ headHtml: shellHead }), 'utf8');

const notFound = await render('/404');
await writeFile(join(DIST, '404.html'), page(notFound), 'utf8');

/* ─── Sitemap and redirects ──────────────────────────────────────────────── */

if (blog) {
  const file = join(DIST, 'sitemap.xml');
  const entries = blog.articles.map(({ slug, post }) => `  <url>
    <loc>${SITE_ORIGIN}/blog/${slug}</loc>
    <lastmod>${String(post.updatedAt || post.publishedAt).slice(0, 10)}</lastmod>
  </url>`);
  const xml = await readFile(file, 'utf8');
  await writeFile(file, xml.replace('</urlset>', () => `${entries.join('\n')}\n</urlset>`), 'utf8');
}

const redirects = JSON.parse(await readFile(join(ROOT, 'src/data/redirects.json'), 'utf8'));
/* Read by Netlify and Cloudflare Pages. Render ignores this file: its rules go
   in the dashboard (see GOING-LIVE.md). Express reads the JSON directly. */
await writeFile(join(DIST, '_redirects'), [
  '# Generated by scripts/prerender.mjs from src/data/redirects.json.',
  ...redirects.map(({ from, to }) => `${from}  ${to}  301`),
  '/admin/*  /app.html  200',
  '/blog/*  /app.html  200',
  '',
].join('\n'), 'utf8');

/* ─── Checks ─────────────────────────────────────────────────────────────── */

const known = (href) => {
  const path = href.replace(/\/+$/, '') || '/';
  return written.has(path) || /\.[a-z0-9]+$/i.test(path) || existsSync(join(DIST, path))
    || (!blog && path.startsWith('/blog/'));
};
for (const [href, from] of links) if (!known(href)) console.warn(`  ! ${from} links to ${href}, which has no page`);
for (const { from, to } of redirects) {
  if (!known(to)) console.warn(`  ! the redirect from ${from} goes to ${to}, which has no page`);
  if (written.has(from)) console.warn(`  ! the redirect from ${from} hides a page of the same address`);
}

await rm(SERVER, { recursive: true, force: true });
await rm(join(DIST, '.vite'), { recursive: true, force: true });
console.log(`\n  pre-rendered ${written.size} pages (${blog?.articles.length ?? 0} articles) + 404.html + app.html\n`);
