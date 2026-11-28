import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const dir = new URL('../user-docs/', import.meta.url)
const nav = JSON.parse(readFileSync(new URL('nav.json', dir), 'utf8')) as { groups: { pages: string[] }[] }
const slugs = nav.groups.flatMap(g => g.pages)
const codes = ['pl', 'es', 'it', 'fr', 'pt', 'de', 'zh', 'ja']

const read = (path: string) => readFileSync(new URL(path, dir), 'utf8')
const ui = (code?: string) => JSON.parse(read(code ? `${code}/ui.json` : 'ui.json')) as Record<string, unknown>
const placeholders = (text: string) => [...new Set(text.match(/\{\w+\}/g) ?? [])].sort()
const headings = (md: string) => [...md.replace(/```[\s\S]*?```/g, '').matchAll(/^(#{2,3}) /gm)].map(m => m[1]!.length)
const shots = (md: string) => [...md.matchAll(/\(shot:([a-z0-9-]+)/g)].map(m => m[1]!)
const links = (md: string) => [...md.matchAll(/\]\((\/docs\/[a-z0-9-]+\/?(?:#[^)\s]*)?)/g)].map(m => m[1]!.replace(/#.*/, ''))

test('the docs have a folder for every language but English, and no other', () => {
  const folders = readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name)
  assert.deepEqual(folders.sort(), [...codes].sort())
})

for (const code of codes) {
  test(`docs ${code}: ui.json has the keys and placeholders of English`, () => {
    const source = ui()
    const actual = ui(code)
    assert.deepEqual(Object.keys(actual).sort(), Object.keys(source).sort())
    assert.equal((actual.groups as string[]).length, (source.groups as string[]).length)
    assert.deepEqual(Object.keys(actual.callouts as object).sort(), Object.keys(source.callouts as object).sort())
    for (const [key, value] of Object.entries(source)) {
      if (typeof value !== 'string') continue
      const text = actual[key]
      assert.equal(typeof text, 'string', `${code} ${key}`)
      assert.match(text as string, /\S/, `${code} ${key} is empty`)
      assert.deepEqual(placeholders(text as string), placeholders(value), `${code} ${key} placeholders`)
    }
  })

  test(`docs ${code}: every page exists with the sections, screenshots and links of the English page`, () => {
    for (const slug of slugs) {
      assert.ok(existsSync(new URL(`${code}/${slug}.md`, dir)), `${code}/${slug}.md is missing`)
      const en = read(`${slug}.md`)
      const tr = read(`${code}/${slug}.md`)
      assert.deepEqual(headings(tr), headings(en), `${code}/${slug}.md: headings differ from English`)
      assert.deepEqual(shots(tr), shots(en), `${code}/${slug}.md: screenshots differ from English`)
      assert.deepEqual(links(tr), links(en), `${code}/${slug}.md: links to other docs pages differ from English`)
      for (const key of ['title', 'description', 'keywords']) assert.match(tr, new RegExp(`^${key}: \\S`, 'm'), `${code}/${slug}.md: front matter ${key}`)
    }
  })
}
