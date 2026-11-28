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

  // The saved mode is only known in the browser, so until the page is mounted it shows the same
  // icon as the built page (system); a different one would not match what was rendered.
  const mounted = ref(false)
  onMounted(() => { mounted.value = true })
  const mode = computed(() => mounted.value ? colorMode.preference : 'system')
  const icon = computed(() => (modes.find(m => m.value === mode.value) ?? modes[2]).icon)

  return { items, icon, mode }
}
