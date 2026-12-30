export interface PageMeta {
  title: string
  description: string
}

export interface Card {
  title: string
  body: string
}

export interface FeatureCopy {
  title: string
  body: string
  points: string[]
  alt: string
}

export type FeatureId =
  | 'workspaces' | 'dashboards' | 'imports' | 'ivy' | 'ask' | 'transcription'
  | 'memory' | 'receipts' | 'markdown' | 'notes'

export type PrivacyCardId = 'offline' | 'at-rest' | 'gated' | 'seals' | 'screen-share' | 'firewall' | 'update-check'

export type ProviderId = 'on-device' | 'ivy-web' | 'claude-code' | 'codex' | 'local-server'

export type PlanId = 'free' | 'personal' | 'team'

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
    title: string
    sub: string
    download: string
    note: string
  }
  home: {
    /** The film of the app in the hero; `steps` follow `filmSteps`. */
    demo: { label: string, alt: string, steps: [string, string, string, string] }
    motion: { pause: string, play: string, replay: string }
    /** The sample meeting. `rows` follow `receiptMoments`; `open` is the line without a receipt. */
    receipts: {
      title: string
      sub: string
      written: string
      possible: string
      timeline: string
      me: string
      others: string
      rows: { claim: string, said: string }[]
      open: { claim: string, said: string }
      link: string
    }
    ivy: { title: string, body: string, question: string, answer: string, sources: string, meetings: [string, string], link: string }
    privacy: {
      title: string
      optional: string
      local: { title: string, points: [string, string, string] }
      cloud: { title: string, points: [string, string, string] }
      note: string
      more: string
    }
    pricing: { title: string }
    /** `featureList` of the home page's structured data. */
    schema: string[]
  }
  privacy: {
    /** Privacy page only: where the servers are, always with what leaves the EEA. */
    hosting: { title: string, body: string, policyLink: string }
    lifecycle: { title: string; items: [Card, Card, Card] }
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
    title: string
    lead: string
    items: Record<FeatureId, FeatureCopy>
  }
  offer: {
    web: string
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
    title: string
    leadHtml: string
    items: { question: string, answer: string }[]
  }
  changelog: {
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
    title: string
    lead: string
    /** Label above the bot's chat message, which is shown verbatim in English. */
    noticeLabel: string
    noticeNote: string
    cards: Record<MeetingBotCardId, Card>
    /** Link text for the IndexOne privacy policy: the Polish document for pl, the English one otherwise. */
    policyLink: string
    rights: { title: string, lead: string, items: Record<MeetingBotRightId, Card> }
    steps: { title: string, items: [Card, Card, Card] }
    note: string
  }
  cta: {
    title: string
    compare: string
    /** Label before the Homebrew install command. */
    brew: string
    /** Accessible name of the copy button next to the Homebrew command. */
    brewCopy: string
    signup: string
    legacyHtml: string
  }
  footer: {
    product: string
    resources: string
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
