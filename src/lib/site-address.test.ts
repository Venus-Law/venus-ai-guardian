import { strictEqual, ok } from 'node:assert'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { SITE_URL, breadcrumbScript } from './breadcrumbs'

test('search addresses use the verified non-www primary domain', () => {
  strictEqual(SITE_URL, 'https://venusaipros.com')
  const schema = JSON.parse(breadcrumbScript([{ name: 'Services', path: '/services' }]).children)
  strictEqual(schema.itemListElement[1].item, 'https://venusaipros.com/services')
  for (const directory of ['src/routes', 'src/components', 'public']) {
    const files = readdirSync(directory, { recursive: true, withFileTypes: true })
    for (const file of files) {
      if (!file.isFile() || !/\.(tsx|ts|txt|xml)$/.test(file.name)) continue
      const path = `${file.parentPath}/${file.name}`
      ok(!readFileSync(path, 'utf8').includes('https://www.venusaipros.com'), path)
    }
  }
  const sitemap = readFileSync('public/sitemap.xml', 'utf8')
  const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
  strictEqual(locations.length, 27)
  for (const location of locations) {
    ok(location)
    strictEqual(new URL(location).origin, 'https://venusaipros.com')
  }
  ok(readFileSync('public/robots.txt', 'utf8').includes('Sitemap: https://venusaipros.com/sitemap.xml'))
})