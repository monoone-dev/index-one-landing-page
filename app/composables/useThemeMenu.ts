import type { DropdownMenuItem } from '@nuxt/ui'

const modes = [
  { value: 'light', icon: 'i-lucide-sun' },
  { value: 'dark', icon: 'i-lucide-moon' },
  { value: 'system', icon: 'i-lucide-monitor' },
] as const

/** Light, dark or system. Surface is the only skin, so the mode is the whole theme choice. */
export function useThemeMenu() {
  const colorMode = useColorMode()
  const c = useContent()

  const items = computed<DropdownMenuItem[][]>(() => [
    [
      { type: 'label', label: c.value.theme.modesGroup },
      ...modes.map(m => ({
        type: 'checkbox' as const,
        label: c.value.theme.modes[m.value],
        icon: m.icon,
        checked: colorMode.preference === m.value,
        onUpdateChecked: () => { colorMode.preference = m.value },
      })),
    ],
  ])

  // One fixed icon: it never depends on the mode, so it cannot disappear while the mode resolves.
  return { items, icon: computed(() => 'i-lucide-sun-moon') }
}
