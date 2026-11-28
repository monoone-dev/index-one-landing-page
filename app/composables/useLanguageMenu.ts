import type { DropdownMenuItem } from '@nuxt/ui'
import { flags } from '~/data/site'

export function useLanguageMenu() {
  const { locale, locales, setLocale } = useI18n()
  const picked = useLanguagePreference()

  const choose = (code: typeof locale.value) => {
    picked.value = code
    return setLocale(code)
  }

  const items = computed<DropdownMenuItem[]>(() =>
    locales.value.map(l => ({
      label: l.name,
      icon: flags[l.code],
      type: 'checkbox' as const,
      checked: l.code === locale.value,
      onSelect: () => choose(l.code),
    })),
  )

  return { items, icon: computed(() => flags[locale.value]) }
}
