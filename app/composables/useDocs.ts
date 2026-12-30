import { tocs, ui as uis, type DocsTocPage } from '#user-docs'

export interface DocsHit extends DocsTocPage {
  group: string
}

/** The docs in the language of the page: table of contents, interface texts, flat page list. */
export function useDocs() {
  const { locale, localeProperties } = useI18n()
  const toc = computed(() => tocs[locale.value] ?? tocs.en!)
  const ui = computed(() => uis[locale.value] ?? uis.en!)
  const pages = computed<DocsHit[]>(() => toc.value.groups.flatMap(g => g.pages.map(p => ({ ...p, group: g.title }))))
  const t = (key: string, values: Record<string, string | number> = {}) =>
    fill(String(ui.value[key] ?? uis.en![key] ?? key), values)
  const date = (day: string) =>
    new Intl.DateTimeFormat(localeProperties.value.language ?? 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${day}T00:00:00Z`))
  /** "Checked against IndexOne 3.31.2, released …" split around the version, so the version can be bold. */
  const checked = computed(() => {
    const [before = '', after = ''] = t('checked', { date: date(toc.value.released), version: '\u0000' }).split('\u0000')
    return { before, after, version: toc.value.version }
  })
  const neighbours = (slug: string) => {
    const i = pages.value.findIndex(p => p.slug === slug)
    return { prev: i > 0 ? pages.value[i - 1] : undefined, next: i >= 0 ? pages.value[i + 1] : undefined }
  }
  return { locale, toc, ui, pages, t, checked, neighbours }
}

/**
 * Search over the docs: titles, descriptions and keywords right away, and the full text of every
 * page once it has loaded (only after the first keystroke, so the page itself stays light).
 */
export function useDocsSearch() {
  const { locale, pages } = useDocs()
  const query = ref('')
  const fullText = shallowRef<Map<string, string> | null>(null)
  let loading = false

  watch(locale, () => {
    fullText.value = null
    loading = false
  })

  watch([query, locale], () => {
    if (!query.value || fullText.value || loading) return
    loading = true
    const code = locale.value
    import('#user-docs-search').then(m => (m.default[code] ?? m.default.en!)()).then((all) => {
      fullText.value = new Map(all.map(p => [p.slug, p.text]))
    }).catch(() => {
      loading = false
    })
  })

  const results = computed<DocsHit[]>(() => {
    const words = query.value.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return []
    const scored = pages.value.map((p) => {
      const head = `${p.title} ${p.keywords.join(' ')}`.toLowerCase()
      const desc = p.description.toLowerCase()
      const body = fullText.value?.get(p.slug) ?? ''
      let score = 0
      for (const w of words) {
        if (head.includes(w)) score += 3
        else if (desc.includes(w)) score += 2
        else if (body.includes(w)) score += 1
        else return { p, score: 0 }
      }
      return { p, score }
    })
    return scored.filter(s => s.score > 0).sort((a, b) => b.score - a.score).map(s => s.p)
  })

  return { query, results }
}

// The group icons named in user-docs/nav.json. The icon bundle is built by scanning app/ for icon
// names, so every one used there must also be written out here.
export const docsGroupIcons = [
  'i-lucide-rocket',
  'i-lucide-folder-tree',
  'i-lucide-mic',
  'i-lucide-notebook-pen',
  'i-lucide-sparkles',
  'i-lucide-plug',
  'i-lucide-settings',
  'i-lucide-shield-check',
] as const
