// Writes one HTML file per page, so that every address works when opened
// directly and search engines can read the text without running scripts.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { meta, render, SITE } from '../dist-ssr/entry-server.js'

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')

for (const [route, { title, description }] of Object.entries(meta)) {
  const missing = route === '404'
  const head = missing
    ? `<title>${escape(title)}</title>\n    <meta name="robots" content="noindex" />`
    : `<title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${SITE}${route}" />
    <meta property="og:url" content="${SITE}${route}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />`
  const html = template
    .replace('<!--head-->', () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`)
  const file = missing ? '404.html' : `${route.slice(1)}${route === '/' ? '' : '/'}index.html`
  await mkdir(new URL('./', new URL(file, dist)), { recursive: true })
  await writeFile(new URL(file, dist), html)
}

const pages = Object.keys(meta).filter((route) => route !== '404')
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((route) => `  <url><loc>${SITE}${route}</loc></url>`).join('\n')}
</urlset>
`)
await rm(new URL('../dist-ssr/', import.meta.url), { recursive: true })
console.log(`Prerendered ${pages.length} pages and 404.html`)
