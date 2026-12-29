// Checks the built site. Run `npm run build` first.
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const SITE = 'https://www.jmgloballogistics.co.in'
const read = (file) => readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8')
const pages = { '/': 'index.html', '/about': 'about/index.html', '/services': 'services/index.html', '/specifications': 'specifications/index.html', '/contact': 'contact/index.html' }

test('every page is a real file with its own title, description, canonical address and content', () => {
  const titles = new Set()
  const descriptions = new Set()
  for (const [path, file] of Object.entries(pages)) {
    const html = read(file)
    titles.add(html.match(/<title>(.+?)<\/title>/)[1])
    descriptions.add(html.match(/<meta name="description" content="(.+?)"/)[1])
    assert.ok(html.includes(`<link rel="canonical" href="${SITE}${path}"`), path)
    assert.equal(html.match(/<h1/g).length, 1, path)
    assert.ok(html.includes('+91 9896318688'), path)
  }
  assert.equal(titles.size, 5)
  assert.equal(descriptions.size, 5)
})

test('navigation uses links that search engines and keyboards can follow', () => {
  for (const path of Object.keys(pages)) assert.ok(read('index.html').includes(`href="${path}"`), path)
})

test('no page loads anything from another company', () => {
  for (const file of Object.values(pages)) {
    const loaded = [...read(file).matchAll(/<(?:script|link|img|source|video)[^>]+(?:src|href)="(https?:[^"]+)"/g)]
    assert.deepEqual(loaded.map((m) => m[1]).filter((url) => !url.startsWith(SITE)), [])
  }
})

test('the sitemap lists every page and every asset a page names exists', () => {
  const sitemap = read('sitemap.xml')
  for (const [path, file] of Object.entries(pages)) {
    assert.ok(sitemap.includes(`<loc>${SITE}${path}</loc>`), path)
    for (const [, asset] of read(file).matchAll(/"(?:https:\/\/www\.jmgloballogistics\.co\.in)?(\/(?:assets|fonts)\/[^"]+)"/g)) {
      assert.ok(existsSync(new URL(`../dist${asset}`, import.meta.url)), asset)
    }
  }
  assert.ok(read('robots.txt').includes('sitemap.xml'))
  assert.ok(read('404.html').includes('noindex'))
})
