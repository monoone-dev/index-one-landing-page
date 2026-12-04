import type { ChapterId, DifferentiatorId, FeatureId, HighlightId, IphoneStateId, MacPhaseId, PlanId, PrivacyCardId, ProviderId } from '~~/i18n/content/types'
import { site } from './site'

export interface Screenshot {
  src: string
  light: string
  width: number
  height: number
}

const shot = (name: string, width: number, height: number): Screenshot => ({ src: `/assets/screens/${name}.webp`, light: `/assets/screens/${name}-light.webp`, width, height })
const docShot = (name: string, width: number, height: number): Screenshot => ({ src: `/assets/docs/${name}.webp`, light: `/assets/docs/${name}-light.webp`, width, height })
const hdShot = (darkName: string, lightPath: string, width = 3200, height = 1800): Screenshot => ({ src: `/assets/screens/${darkName}.webp`, light: lightPath, width, height })

export const differentiators: { id: DifferentiatorId, icon: string, to: string, ivy?: boolean }[] = [
  { id: 'live', icon: 'i-lucide-message-circle-question', to: '/features#ivy', ivy: true },
  { id: 'capture', icon: 'i-lucide-audio-lines', to: '/features#transcription' },
  { id: 'receipts', icon: 'i-lucide-audio-waveform', to: '/features#receipts' },
  { id: 'security', icon: 'i-lucide-shield-check', to: '/privacy' },
  { id: 'locks', icon: 'i-lucide-fingerprint', to: '/privacy' },
  { id: 'markdown', icon: 'i-lucide-file-code', to: '/features#markdown' },
]

export const privacyCards: { id: PrivacyCardId, icon: string, tone?: 'safe', wide?: boolean }[] = [
  { id: 'offline', icon: 'i-lucide-eye-off', tone: 'safe' },
  { id: 'at-rest', icon: 'i-lucide-lock' },
  { id: 'gated', icon: 'i-lucide-shield-check' },
  { id: 'seals', icon: 'i-lucide-hard-drive-download' },
  { id: 'screen-share', icon: 'i-lucide-monitor-off' },
  { id: 'firewall', icon: 'i-lucide-shield-plus', tone: 'safe' },
  { id: 'update-check', icon: 'i-lucide-refresh-cw', wide: true },
]

export const providers: { id: ProviderId, leaves: boolean }[] = [
  { id: 'on-device', leaves: false },
  { id: 'ivy-web', leaves: true },
  { id: 'claude-code', leaves: true },
  { id: 'codex', leaves: true },
  { id: 'local-server', leaves: true },
]

export const privacyShot = shot('settings-privacy', 1600, 1112)

export const features: { id: FeatureId, shot: Screenshot }[] = [
  { id: 'workspaces', shot: shot('hero-spaces', 1600, 1000) },
  { id: 'dashboards', shot: shot('dashboard', 1600, 956) },
  { id: 'imports', shot: shot('settings-imports', 1600, 1000) },
  { id: 'ivy', shot: shot('record-ivy', 1600, 1000) },
  { id: 'ask', shot: shot('ask', 1600, 867) },
  { id: 'transcription', shot: shot('transcript', 1600, 1000) },
  { id: 'memory', shot: shot('ivy-graph', 1600, 1200) },
  { id: 'receipts', shot: shot('detail-receipts', 1600, 912) },
  { id: 'markdown', shot: shot('detail-note', 1600, 1112) },
  { id: 'notes', shot: shot('notes-editor-ivy-menu', 1600, 1000) },
]

export const ivyFeatureIds: FeatureId[] = ['ivy', 'ask', 'notes']

export const plans: { id: PlanId, available: boolean, href: string }[] = [
  { id: 'free', available: true, href: site.links.download },
  { id: 'personal', available: true, href: site.links.web },
  { id: 'team', available: true, href: site.links.web },
]

/** The five acts of the home page: the id of each act's section and the label in `home.chapters`. */
export const chapters: { id: ChapterId, anchor: string }[] = [
  { id: 'hero', anchor: 'product' },
  { id: 'highlights', anchor: 'highlights' },
  { id: 'mac', anchor: 'mac' },
  { id: 'iphone', anchor: 'iphone' },
  { id: 'privacy', anchor: 'privacy-model' },
]

/** Act 2: one slide per highlight, each with a real high-resolution screenshot of the app. */
export const highlights: { id: HighlightId, icon: string, shot: Screenshot, to: string }[] = [
  { id: 'no-bot', icon: 'i-lucide-bot', shot: hdShot('mac-record-hd', '/assets/docs/hero-record-light.webp'), to: '/features#transcription' },
  { id: 'live', icon: 'i-lucide-message-circle-question', shot: hdShot('mac-ivy-hd', '/assets/screens/record-ivy-light.webp'), to: '/features#ivy' },
  { id: 'receipts', icon: 'i-lucide-audio-waveform', shot: hdShot('mac-receipts-hd', '/assets/screens/detail-receipts-light.webp'), to: '/features#receipts' },
  { id: 'touch-id', icon: 'i-lucide-fingerprint', shot: hdShot('mac-locked-hd', '/assets/screens/settings-privacy-light.webp'), to: '/privacy' },
  { id: 'devices', icon: 'i-lucide-monitor-smartphone', shot: hdShot('mac-note-hd', '/assets/screens/dashboard-light.webp'), to: '/features#workspaces' },
]

/** Act 3: the three phases of the Mac window (3200 x 1800 Retina captures). */
export const macPhases: { id: MacPhaseId, icon: string, shot: Screenshot }[] = [
  { id: 'record', icon: 'i-lucide-mic', shot: hdShot('mac-record-hd', '/assets/docs/hero-record-light.webp') },
  { id: 'ask', icon: 'i-lucide-message-circle-question', shot: hdShot('mac-ivy-hd', '/assets/screens/record-ivy-light.webp') },
  { id: 'keep', icon: 'i-lucide-fingerprint', shot: hdShot('mac-note-hd', '/assets/screens/detail-note-light.webp') },
]

/** Act 4: the three 1206 x 2622 Super-Retina light-mode iPhone UI sections shown on scroll. */
export const iphoneStates: { id: IphoneStateId, icon: string, src: string, width: number, height: number }[] = [
  { id: 'record', icon: 'i-lucide-mic', src: '/assets/screens/iphone-list-hd.webp', width: 1206, height: 2622 },
  { id: 'note', icon: 'i-lucide-sparkles', src: '/assets/screens/iphone-summary-hd.webp', width: 1206, height: 2622 },
  { id: 'transcript', icon: 'i-lucide-text', src: '/assets/screens/iphone-actions-hd.webp', width: 1206, height: 2622 },
]

/** The iPhone tour: a 1920 × 1080 film whose phone screen sits at x 1198, y 60, 442 × 960 px. */
export const iphoneTour = {
  base: '/assets/promo-iphone',
  poster: '/assets/promo-iphone-poster.webp',
  sync: { mac: shot('detail-note', 1600, 1112), web: shot('dashboard', 1600, 956) },
  inside: { note: shot('detail-note', 1600, 1112), transcript: shot('detail-receipts', 1600, 912) },
}
