export interface PageMeta {
  title: string
  description: string
}

export interface Card {
  title: string
  body: string
}

export interface FeatureCopy {
  eyebrow: string
  title: string
  body: string
  points: string[]
  alt: string
}

export type FeatureId =
  | 'workspaces' | 'dashboards' | 'imports' | 'ivy' | 'ask' | 'transcription'
  | 'memory' | 'receipts' | 'markdown' | 'notes'

export type DifferentiatorId = 'live' | 'capture' | 'receipts' | 'security' | 'locks' | 'markdown'

export type PrivacyCardId = 'offline' | 'at-rest' | 'gated' | 'seals' | 'screen-share' | 'firewall' | 'update-check'

export type ProviderId = 'on-device' | 'ivy-web' | 'claude-code' | 'codex' | 'local-server'

export type PlanId = 'free' | 'personal' | 'team'
export type OfferBenefitId = 'local' | 'sync' | 'grow'

/** The five acts of the home page, in scroll order. */
export type ChapterId = 'hero' | 'highlights' | 'mac' | 'iphone' | 'privacy'

export type HighlightId = 'no-bot' | 'live' | 'receipts' | 'touch-id' | 'devices'

export type MacPhaseId = 'record' | 'ask' | 'keep'

export type IphoneStateId = 'record' | 'note' | 'transcript'

export type MeetingBotCardId = 'bot' | 'controller' | 'processor' | 'recorded' | 'purpose' | 'storage'

export type MeetingBotRightId = 'object' | 'access' | 'erasure' | 'complaint'

export interface SiteContent {
  meta: {
    home: PageMeta
    features: PageMeta & { breadcrumb: string }
    privacy: PageMeta & { breadcrumb: string }
    pricing: PageMeta & { breadcrumb: string }
    changelog: PageMeta & { breadcrumb: string }
    meetingBot: PageMeta & { breadcrumb: string }
    ogImageAlt: string
  }
  common: {
    skipToContent: string
    homeAria: string
    primaryNav: string
    footerNav: string
    language: string
  }
  nav: {
    features: string
    privacy: string
    pricing: string
    faq: string
    docs: string
    github: string
    changelog: string
    download: string
    login: string
  }
  theme: {
    label: string
    modesGroup: string
    modes: Record<'light' | 'dark' | 'system', string>
  }
  hero: {
    githubAria: string
    titleStrong: string
    titleSoft: string
    subHtml: string
    download: string
    /** The second hero button: create an account in the web app. */
    signup: string
    note: string
    videoLabel: string
    play: string
    /** Labels of the hero player's own controls (screen readers and tooltips). */
    controls: { play: string, pause: string, mute: string, unmute: string, fullscreen: string, exitFullscreen: string, seek: string, replay: string }
  }
  home: {
    /** The plain release link under the hero video, with a {version} placeholder. */
    announce: { text: string }
    /** The chapter rail beside the five acts. */
    chapters: { aria: string, items: Record<ChapterId, string> }
    /** Act 2: the horizontal highlights reel; `slide` has {n} and {total}. */
    highlights: {
      title: string
      play: string
      pause: string
      previous: string
      next: string
      slide: string
      items: Record<HighlightId, Card>
    }
    /** Act 3: the pinned Mac window and its three phases. */
    mac: {
      eyebrow: string
      title: string
      lead: string
      phases: Record<MacPhaseId, Card & { alt: string }>
      me: string
      others: string
      question: string
      answer: string
      sources: string
      locked: string
    }
    /** Act 4: the pinned iPhone, the states inside its screen and the sync with Mac and web. */
    iphone: {
      title: string
      body: string
      videoLabel: string
      play: string
      pause: string
      states: Record<IphoneStateId, Card>
      screen: {
        recording: string
        meeting: string
        decisions: string
        decisionItems: [string, string]
        actions: string
        actionItems: [string, string]
        transcript: string
        lines: [string, string, string]
      }
      sync: { title: string, body: string, web: string }
    }
    /** Act 5: on this Mac versus the optional cloud. */
    privacy: {
      title: string
      lead: string
      local: { title: string, points: [string, string, string] }
      cloud: { title: string, badge: string, points: [string, string, string] }
      note: string
      more: string
    }
    news: { eyebrow: string, title: string, lead: string, read: string, all: string }
  }
  unique: {
    eyebrow: string
    title: string
    lead: string
    items: Record<DifferentiatorId, Card & { link: string }>
    seeAll: string
  }
  privacy: {
    /** Privacy page only: where the servers are, always with what leaves the EEA. */
    hosting: { title: string, body: string, policyLink: string }
    lifecycle: { title: string; items: [Card, Card, Card] }
    eyebrow: string
    title: string
    leadHtml: string
    requirement: string
    cards: Record<PrivacyCardId, Card>
    tableCaption: string
    tableHeaders: [string, string, string]
    /** `leaves` overrides leavesYes / leavesNo for one provider. */
    providers: Record<ProviderId, { name: string, note?: string, where: string, leaves?: string }>
    leavesYes: string
    leavesNo: string
    shotAlt: string
    footnote: string
  }
  features: {
    eyebrow: string
    title: string
    lead: string
    items: Record<FeatureId, FeatureCopy>
  }
  offer: {
    eyebrow: string
    title: string
    lead: string
    benefits: Record<OfferBenefitId, { title: string, body: string }>
    download: string
    forMac: string
    plans: string
    web: string
    status: string
    trialTitle: string
    trial: string
    meterTitle: string
    meter: string
    /** Under the plans: fair use of cloud transcription, followed by fairUseLink to the Terms of service. */
    fairUse: string
    fairUseLink: string
    privacyTitle: string
    privacy: string
    detailsTitle: string
    details: string
    more: string
    after: string
    team: string
    lifecycle: string
    docs: string
    comparison: string
    feature: string
    local: string
    basics: string
    ivy: string
    asr: string
    /** Free's cloud transcription, with {hours} from the billing catalog. */
    asrBasic: string
    /** Personal and Team: {hours} of fast transcription, then the economy queue. */
    asrPaid: string
    /** Plural forms by Intl.PluralRules category, with a {count} placeholder. */
    hours: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }
    /** Plural forms by Intl.PluralRules category; {count} may be a list such as "7, 14 or 30". */
    days: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }
    /** Comparison row: saving screen recordings in the cloud. */
    screen: string
    /** Comparison row: how long cloud audio can be kept, from the billing catalog. */
    retention: string
    storage: string
    /** Gigabyte unit in the comparison table ("GB", in French "Go"). */
    gb: string
    meetBot: string
    included: string
    notIncluded: string
    seat: string
    unit: string
  }
  pricing: {
    eyebrow: string
    title: string
    lead: string
    recommended: string
    /** Names the PLN / EUR / USD switch above the plan cards. */
    currencyLabel: string
    /** Under the plan cards, with {seats} and {total} from the billing catalog. */
    note: string
    /** One sentence under the plan cards: checkout charges PLN, with {personal} and {team} in PLN from the billing catalog. */
    billing: string
    compareLink: string
    /** Phones only: a one-line Personal summary above the cards, with a link down to its card. */
    peek: { benefit: string, link: string }
    /** `period` may use {seats}; `points` may use {ivy}, {storage} and {asr}, all from the billing catalog. */
    plans: Record<PlanId, { name: string, audience: string, period: string, points: string[], cta: string, trust: string }>
  }
  faq: {
    eyebrow: string
    title: string
    leadHtml: string
    items: { question: string, answer: string }[]
  }
  changelog: {
    eyebrow: string
    title: string
    lead: string
    download: string
    github: string
    latest: string
    englishNote: string
    versions: string
    filterLabel: string
    filters: Record<'all' | 'features' | 'fixes', string>
    kinds: Record<'major' | 'minor' | 'patch', string>
    /** Plural forms by Intl.PluralRules category, with a {count} placeholder. */
    count: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }
    showOlder: string
    empty: string
  }
  /** /meeting-bot: the notice for people in a meeting recorded by the IndexOne Meet bot. */
  meetingBot: {
    eyebrow: string
    title: string
    lead: string
    /** Label above the bot's chat message, which is shown verbatim in English. */
    noticeLabel: string
    noticeNote: string
    cards: Record<MeetingBotCardId, Card>
    /** Link text for the IndexOne privacy policy: the Polish document for pl, the English one otherwise. */
    policyLink: string
    rights: { eyebrow: string, title: string, lead: string, items: Record<MeetingBotRightId, Card> }
    steps: { title: string, items: [Card, Card, Card] }
    note: string
  }
  cta: {
    title: string
    lead: string
    compare: string
    download: string
    /** Label before the Homebrew install command. */
    brew: string
    /** Accessible name of the copy button next to the Homebrew command. */
    brewCopy: string
    signup: string
    legacyHtml: string
  }
  footer: {
    legalHtml: string
    legalNav: string
    terms: string
    privacyPolicy: string
    withdrawal: string
    dpa: string
    meetingBot: string
    /** The support e-mail link. */
    contact: string
    support: string
    /** The public questions and answers on GitHub Discussions. */
    community: string
  }
}
