import type { FeatureId, PlanId, PrivacyCardId, ProviderId } from '~~/i18n/content/types'
import { site } from './site'

export interface Screenshot {
  src: string
  light: string
  width: number
  height: number
}

const shot = (name: string, width: number, height: number): Screenshot => ({ src: `/assets/screens/${name}.webp`, light: `/assets/screens/${name}-light.webp`, width, height })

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

/** `look`: which part of the picture a phone shows, 0 (left) to 100 (right). */
export const features: { id: FeatureId, shot: Screenshot, look: number }[] = [
  { id: 'transcription', shot: shot('transcript', 1600, 1000), look: 100 },
  { id: 'ivy', shot: shot('record-ivy', 1600, 1000), look: 78 },
  { id: 'receipts', shot: shot('detail-receipts', 1600, 1000), look: 100 },
  { id: 'ask', shot: shot('ask', 1600, 867), look: 80 },
  { id: 'notes', shot: shot('notes-editor-ivy-menu', 1600, 1000), look: 62 },
  { id: 'workspaces', shot: shot('hero-spaces', 1600, 1000), look: 60 },
  { id: 'dashboards', shot: shot('dashboard', 1600, 956), look: 62 },
  { id: 'memory', shot: shot('ivy-graph', 1600, 1200), look: 66 },
  { id: 'imports', shot: shot('settings-imports', 1600, 1000), look: 55 },
  { id: 'markdown', shot: shot('detail-note', 1600, 1112), look: 100 },
]

export const ivyFeatureIds: FeatureId[] = ['ivy', 'ask', 'notes']

export const plans: { id: PlanId, available: boolean, href: string }[] = [
  { id: 'free', available: true, href: site.links.download },
  { id: 'personal', available: true, href: site.links.web },
  { id: 'team', available: true, href: site.links.web },
]

/** The film in the hero: the app running with demo data, 26 seconds, one cut per colour theme. */
export const film = {
  src: '/assets/home/film.webp',
  light: '/assets/home/film-light.webp',
  video: '/assets/home/film.mp4',
  lightVideo: '/assets/home/film-light.mp4',
  width: 1920,
  height: 1200,
}

/** Where each part of the film starts, in seconds; the labels are `home.demo.steps`. */
export const filmSteps = [0, 6.73, 15.1, 18.97]

/** The sample recording on the home page, in seconds. */
export const sampleLength = 47 * 60

/**
 * The moments its note points to. The words are `home.receipts.rows`, in this order; `words` holds the
 * length of each spoken word in English, which draws the bars.
 */
export const receiptMoments: { at: number, speaker: 'me' | 'others', words: number[] }[] = [
  { at: 231, speaker: 'me', words: [4, 5, 5, 2, 4, 2, 1, 9, 5, 5, 2, 2, 2, 3, 3] },
  { at: 612, speaker: 'me', words: [2, 3, 8, 1, 1, 4, 2, 3, 6, 11, 7, 3, 3, 4, 6, 5, 10, 4, 6] },
  { at: 1102, speaker: 'others', words: [3, 3, 5, 6, 5, 2, 4, 3, 6, 8, 2, 3, 9] },
]
