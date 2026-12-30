import type { SiteContent } from './types'

const content: SiteContent = {
  meta: {
    home: {
      title: 'IndexOne — private AI meeting notes on your Mac',
      description: 'Record on your Mac without a bot, transcribe on-device, ask Ivy and check notes against the recording. To record other participants, enable system audio capture and grant macOS permission. Free on the Mac; your cloud spaces open in any browser.',
    },
    features: {
      breadcrumb: 'Features',
      title: 'Features — meeting transcription, Ivy and notes for Mac',
      description: 'Two-stream meeting transcription on your Mac (with system audio capture on and macOS permission granted), Ivy during calls, questions across every meeting, receipts, projects, plugins, local AI servers and Markdown export.',
    },
    privacy: {
      breadcrumb: 'Privacy',
      title: 'IndexOne privacy — on-device AI and what leaves your Mac',
      description: 'On-device transcription and AI, encrypted notes and transcripts, Touch ID folder locks and a redaction firewall. See what each AI choice sends, and when.',
    },
    pricing: {
      breadcrumb: 'Pricing',
      title: 'IndexOne pricing — Free, Personal and Team',
      description: 'IndexOne is free on the Mac. Cloud plans: Personal 49 PLN a month, Team 75 PLN net per seat, both with cloud transcription, subject to limits. Cloud plans are on sale in the web app.',
    },
    changelog: {
      breadcrumb: 'Changelog',
      title: 'IndexOne changelog — release notes for the Mac app',
      description: 'Release notes for every IndexOne version for Mac, newest first: new features for Ivy, organizations and privacy, fixes, downloads and release dates.',
    },
    meetingBot: {
      breadcrumb: "Meeting bot",
      title: "IndexOne meeting bot — information for meeting participants",
      description: "A meeting you are in is being recorded by the IndexOne bot. Who is responsible, what is recorded and why, how long it is kept and how to use your rights.",
    },
    ogImageAlt: 'IndexOne — private AI meeting notes on your Mac',
  },
  common: {
    skipToContent: 'Skip to content',
    homeAria: 'IndexOne home',
    primaryNav: 'Primary',
    footerNav: 'Footer',
    language: 'Language',
  },
  nav: {
    features: 'Features',
    privacy: 'Privacy',
    pricing: 'Pricing',
    faq: 'FAQ',
    docs: 'Docs',
    github: 'GitHub',
    changelog: 'Changelog',
    download: 'Download',
    login: 'Login',
  },
  theme: {
    label: 'Theme',
    modesGroup: 'Mode',
    modes: { light: 'Light', dark: 'Dark', system: 'System' },
  },
  hero: {
    githubAria: 'IndexOne on GitHub',
    title: 'Meeting notes you can rewind.',
    sub: 'IndexOne records, transcribes and takes notes on your Mac without a bot joining the call.',
    download: 'Download for Mac — free',
    note: 'Apple Silicon (M1 or later) · macOS 13.4+ · no account needed on the Mac',
  },
  home: {
    demo: {
      label: 'IndexOne demo',
      alt: 'A call is recorded with live captions, Ivy answers a question, then a finished note opens and one line leads to its possible source in the transcript.',
      steps: ['Record', 'Ask Ivy', 'Read the note', 'Check the source'],
    },
    motion: { pause: 'Pause', play: 'Play', replay: 'Replay' },
    receipts: {
      title: 'When did we say that?',
      sub: 'Pick a line from this sample note to see where it may have come from in the recording.',
      written: 'In the note',
      possible: 'Possible source',
      timeline: 'Sample recording, 47 minutes',
      me: 'Me',
      others: 'Others',
      rows: [
        {
          claim: 'Atlas ships to GA on May 30.',
          said: 'Then let’s write it down as a decision. Atlas ships to GA on May 30.',
        },
        {
          claim: 'Cut the redesign to onboarding, search and note detail.',
          said: 'On the redesign — I want to cut scope. Onboarding, search, and the note detail view. Everything else waits.',
        },
        {
          claim: 'Two design partners for the Sales Engine pilot.',
          said: 'For the Sales Engine pilot we have two design partners in the pipeline.',
        },
      ],
      open: {
        claim: 'Pricing changes are deferred to Q3.',
        said: 'No matching moment found. Check this point against the recording.',
      },
      link: 'How receipts work',
    },
    ivy: {
      title: 'Ask while the call is still going.',
      body: 'Missed a name or a date? Ask Ivy. The recording keeps running, and the answer names the meetings and notes it came from.',
      question: 'What did we decide on the mobile redesign?',
      answer: 'Cut the redesign to the top three flows: onboarding, search and note detail.',
      sources: 'Sources',
      meetings: ['Customer Call – Acme Corp', 'Q2 Roadmap Planning'],
      link: 'What Ivy can do',
    },
    privacy: {
      title: 'Choose where your meetings live.',
      optional: 'Optional',
      local: {
        title: 'On this Mac',
        points: [
          'Transcription and Ivy on this Mac can run with no network once the models are downloaded.',
          'Notes, transcripts and the search index are stored encrypted.',
          'Locked folders open only with Touch ID or your Mac password.',
        ],
      },
      cloud: {
        title: 'In the cloud',
        points: [
          'Personal and organization spaces open in any browser.',
          'IndexOne’s servers run in the EU (AWS, Sweden).',
          'Cloud Ivy sends the text a task needs to Anthropic, which may process it outside the EEA.',
        ],
      },
      note: 'Claude Code and Codex stay off until you consent once, and emails, card-like numbers, phone numbers and bank account numbers are removed before anything goes to them.',
      more: 'Read the privacy model',
    },
    pricing: { title: 'Start free on your Mac.' },
    schema: [
      'Ask Ivy during a meeting',
      'Call transcription on your Mac',
      'Receipts that point to the likely moment in the recording',
      'Encrypted library on your Mac',
      'Folders locked with Touch ID',
      'Markdown export and a local MCP server',
    ],
  },
  privacy: {
    hosting: {
      title: 'Servers and database',
      body: 'We host IndexOne’s servers and database in the European Union (AWS, Sweden). In the default cloud Ivy mode, the text needed for a task goes to Anthropic, which may process it outside the EEA. For Study notes and for questions about images, selected images or video frames go there too. See the Privacy Policy for details.',
      policyLink: 'Privacy Policy',
    },
    lifecycle: {
      "title": "Data lifecycle · cloud plans",
      "items": [
        {
          "title": "How long is data kept?",
          "body": "Cloud audio is kept for 30 days by default; Free can choose 7, 14 or 30 days, Personal and Team also 90. Notes, transcripts and ordinary files stay until their owner deletes them, within storage limits."
        },
        {
          "title": "What happens after a downgrade?",
          "body": "Cancellation takes effect at the end of the paid period. Read, export and delete remain available for content you can access."
        },
        {
          "title": "Who keeps organization data when I leave?",
          "body": "Organization content stays with the organization. Leaving or losing access removes your ability to read or export it."
        }
      ]
    },
    title: 'What leaves your Mac?',
    leadHtml: 'In the On this Mac space, transcription, search and Ivy on this Mac can run <b>with no network at all</b> once the speech models are downloaded. The few things IndexOne sends on its own carry no meeting content, and each one is listed below. If you choose Claude Code or Codex, consent and a redaction firewall sit in front of that egress.',
    requirement: 'The IndexOne app for macOS requires a Mac with Apple Silicon (M1 or later).',
    cards: {
      'offline': {
        title: 'Your meetings stay on the device',
        body: 'With Ivy on this Mac and models you download once, your audio and transcripts never touch a network. The reasoning happens on your Mac.',
      },
      'at-rest': {
        title: 'Two encryption layers at rest',
        body: 'Notes, transcripts and the search index are SQLCipher-encrypted. On top, a per-folder <b>AES-256-GCM</b> lock seals audio, video and files too, with content keys wrapped by a master key released only by <b>Touch ID</b> or your Mac password.',
      },
      'gated': {
        title: 'Every read is gated',
        body: 'A sealed, locked folder leaks nothing — across the app, search, the graph, MCP, even the audio path. Locked meetings simply show as <b>Locked</b>.',
      },
      'seals': {
        title: 'Seals verify before they destroy',
        body: 'IndexOne proves the ciphertext decrypts back <b>before</b> it ever blanks the plaintext — content is never lost, and locking is fully reversible.',
      },
      'screen-share': {
        title: 'Screen-share aware',
        body: 'A watcher can auto-relock sealed folders and wipe the cached key the moment screen sharing is detected — so a shared screen can\'t spill private notes.',
      },
      'firewall': {
        title: 'Redaction firewall',
        body: 'If you ever opt into a cloud summarizer, emails, phone, card and bank account numbers are removed first, and nothing is sent until you <b>consent once</b>. People\'s names are not removed: for a meeting where names must stay on your Mac, use Ivy on this Mac.',
      },
      'update-check': {
        title: 'What IndexOne sends without you asking',
        body: 'At launch IndexOne asks GitHub whether a newer version exists; the request says which version you are running, and nothing else. While the update check is on (it is by default), or if an account has ever been signed in on this Mac, it also asks the IndexOne server at launch and every hour whether your version is still supported, with no content. Once a day it sends one small usage message: a random install ID, the app and macOS versions, the processor architecture, and the language and region of the system — no meetings, notes, recordings or names. It is sent without your account. The first time you transcribe, it downloads two small speech models, for voice detection and speaker separation, from Hugging Face. Switch off the update check in <b>Settings › Updates › More</b> and the usage message in <b>Settings › Report a problem</b>. With the update check off, the version question stops too, unless an account has ever been signed in on this Mac. These are the only things on this page that happen without you asking, which is exactly why they are on this page.',
      },
    },
    tableCaption: 'Where each AI provider runs, and whether meeting text leaves your Mac',
    tableHeaders: ['Ivy / provider', 'Where it runs', 'Does meeting text leave your Mac?'],
    providers: {
      'on-device': { name: 'Ivy on this Mac', note: 'Bielik / Qwen', where: 'Fully local' },
      'ivy-web': { name: 'Ivy on the web', note: 'Personal and organizations', where: 'IndexOne cloud, with Anthropic Claude models', leaves: 'Yes — the space itself lives on the web' },
      'claude-code': { name: 'Claude Code', where: 'Local CLI → cloud' },
      'codex': { name: 'Codex', note: 'OpenAI\'s CLI, run tool-free', where: 'Local CLI → cloud' },
      'local-server': { name: 'Local AI server', note: 'Ollama, LM Studio, oMLX and others', where: 'Your Mac or your network', leaves: 'Not with a server on this Mac. A server elsewhere on your network only after you confirm its address; emails, card, phone and bank account numbers are removed first, names are not' },
    },
    leavesYes: 'Only after consent; redaction firewall applied',
    leavesNo: 'No',
    shotAlt: 'The Protection page in IndexOne settings: the app lock, when it locks again, and the folders you can protect',
    footnote: 'IndexOne tells you, in plain language, exactly what leaves your Mac — and every cloud AI call made from your Mac is logged and shown back to you. Each space has one AI choice: Ivy on this Mac, Ivy on the web, Claude Code, Codex or your own local AI server. In the On this Mac space, meetings stay on your Mac unless you choose Claude Code, Codex or a local AI server elsewhere on your network.',
  },
  features: {
    title: 'From the call to a note you can check.',
    lead: 'What IndexOne does during a meeting, after it, and with everything you have recorded and written since.',
    items: {
      'workspaces': {
        title: 'Spaces and folders, filed your way',
        body: 'Give each client or project its own space and put folders inside it. Meetings, notes and projects sit together, and anything without a folder waits in the <b>Inbox</b>.',
        points: [
          'Drag an item to file it, or use the Move menu',
          'Describe the order you want and Ivy prepares a plan; nothing moves until you confirm, and you can undo it',
          'Protect a space or folder with Touch ID or your Mac password',
          'On your Mac, the Trash keeps deleted items for 30 days, or for the period you choose, up to 90 days',
        ],
        alt: 'A folder in IndexOne with its meetings and notes, next to the sidebar with the Inbox and the list of spaces',
      },
      'dashboards': {
        title: 'One page for one subject',
        body: 'A project brings together recordings, notes and documents about one subject, without moving them from their folders. Projects work in the Mac app, in the On this Mac space.',
        points: [
          'Add people, promises made in meetings and reminders as blocks that fill themselves',
          'Keep a question for Ivy on the page, with its answer and the date it was written; refresh it when you want',
          'Ask Ivy about the project’s own sources',
        ],
        alt: 'A project page in IndexOne: a question for Ivy with its answer, a list of promises, a meeting and a document',
      },
      'imports': {
        title: 'Bring your existing notes',
        body: 'Settings › Import data reads a <b>Notion export</b>, an <b>Obsidian vault</b>, <b>Apple Notes</b> or a folder of <b>Markdown files</b> on your Mac. IndexOne first scans the source and shows what is new and what it would update.',
        points: [
          'Import a transcript from another app: VTT, SRT, DOCX or TXT',
          'Load an MP4, MOV or M4V recording and get a meeting from it',
          'Restore an IndexOne backup the same way',
        ],
        alt: 'The Import page in IndexOne settings, with the source set to Notion and the button that scans an export',
      },
      'ivy': {
        title: 'Ask Ivy during the meeting',
        body: 'Type a question while you record. Ivy answers from the conversation and from what you have recorded and written before, and lists the meetings it used. The recording keeps running.',
        points: [
          'Add the answer to your note with one click',
          'Turn on a warning for when something said conflicts with your notes',
          'Ivy on this Mac uses Qwen or Bielik models that you download once; questions and answers stay on your Mac',
          'A voice assistant with a wake phrase is there too, off by default',
        ],
        alt: 'Ivy answering a question during a recording, with the two meetings the answer came from',
      },
      'ask': {
        title: 'Ask across months of meetings',
        body: 'Ask about everything in a space, or choose the meetings, notes, documents or project Ivy should read. Every answer lists its sources, so you can open them and check.',
        points: [
          'Locked folders stay out of the answers until you unlock them',
          'Go back to earlier conversations in History',
          'Turn an answer into a reminder or a task',
          'Use Ivy on this Mac, Ivy on the web, Claude Code, Codex or your own local AI server',
        ],
        alt: 'An answer from Ivy about a project, with the four sources it came from listed underneath',
      },
      'transcription': {
        title: 'Record and transcribe on your Mac',
        body: 'Allow system audio in macOS, and IndexOne records your microphone and the other participants as two streams. In the On this Mac space, Whisper transcribes both on your Mac and labels them Me and Others.',
        points: [
          'Live captions, your own notes and bookmarks while you record',
          'A small recorder bar on top of any app (⌘⇧R)',
          'Whisper models for different Macs, up to large-v3',
          'Record the screen too, with the free Screen recording plugin (macOS 14 or later)',
        ],
        alt: 'A meeting page with the player and a summary on the left and the transcript, labelled Me and Others, on the right',
      },
      'memory': {
        title: 'People and projects, connected for you',
        body: 'IndexOne recognizes the people and projects in your meetings and links them on a map. Open a person to see their open commitments and the meetings that mention them.',
        points: [
          'Accept, edit or reject what Ivy proposes to remember on this Mac',
          'Reminders and regular briefs from your recent meetings',
          'A review that looks for contradictions and outdated notes',
          'Locked folders stay off the map',
        ],
        alt: 'The map of meetings, notes, documents and people in IndexOne, with lines between the ones that belong together',
      },
      'receipts': {
        title: 'Check a line against the recording',
        body: 'For meetings in the On this Mac space, IndexOne matches lines of the note to the moment they most likely came from. Choose <b>Details, tags and languages</b> in the meeting’s ⋯ menu, then select a receipt: the player moves to that moment and the transcript highlights the passage.',
        points: [
          'Each receipt shows the claim, who said it and the time',
          'A receipt shows the likely source; it does not prove the claim',
          'Lines without a match get no receipt, so you know what to check yourself',
        ],
        alt: 'The Receipts card below a meeting note: three claims, each with a speaker label and a time in the recording',
      },
      'markdown': {
        title: 'Your notes as Markdown files',
        body: 'Save a meeting as Markdown or PDF, or copy your whole library from the On this Mac space to a folder of <code>.md</code> files that open in any text editor.',
        points: [
          'A read-only MCP server on your Mac lets Claude, Codex, Cursor and other apps search your notes; it is off until you start it',
          'Personal and organization spaces have a remote MCP server, reached with a token you can revoke',
          'Export the sound or the video of a meeting as a file',
        ],
        alt: 'A meeting note in IndexOne with its summary, decisions and tasks',
      },
      'notes': {
        title: 'A place for the rest of your notes',
        body: 'Write in the same spaces where your meetings are. Select text and press <b>⌘J</b>, and Ivy can shorten, refine or translate it, check facts or follow your own instruction. You see the result before anything is replaced.',
        points: [
          'Link notes with [[ and see what links back',
          'Templates and styles for the notes Ivy writes from meetings',
          'Skills that change how Ivy writes, from IndexOne, your own or from the community',
          'The Study notes plugin turns a recorded lecture into a note with chapters and questions',
        ],
        alt: 'A note open in the editor with a passage selected and Ivy’s menu: Shorten, Refine, Translate and More',
      },
    },
  },
  offer: {
    web: "Open web app",
    trialTitle: "Free every month",
    trial: "Every free account gets 200,000 Ivy units and 2 hours of cloud transcription each calendar month (UTC), without a card. Local Mac features have no plan limit.",
    meterTitle: "Cloud transcription on paid plans",
    meter: "Personal and Team include cloud transcription. With heavy use, new recordings may go into a slower queue. Limits and fair-use rules are set out in the Terms of Service. On-device transcription on your Mac is not subject to plan quotas.",
    fairUse: "Personal and Team include cloud transcription. With heavy use, new recordings may go into a slower queue. Limits and fair-use rules are set out in the Terms of Service. On-device transcription on your Mac is not subject to plan quotas.",
    fairUseLink: "Read the Terms of service",
    privacyTitle: "Local and cloud are different",
    privacy: "Local Mac processing stays on your Mac. Standard account cloud stores and processes content on servers readable by the operator; it is not end-to-end encrypted. Pattern masking is not full anonymization. Paid plans never grant access to private spaces.",
    detailsTitle: "Plan details",
    details: "The Free allowance renews at the start of each calendar month in UTC. Personal and Team allowances renew at the start of each billing period. Recordings that do not fit in the remaining fast allowance may go into the slower economy queue. When a recording does not fit in the remaining economy allowance, the service does not accept it for transcription. You can submit it again after the allowance renews. The Terms of Service set out how use is counted and how large each allowance is. Standard account cloud is not end-to-end encrypted: the operator can read stored and processed content. Pattern masking is not full anonymization. Local processing on your Mac stays on your Mac. Paid plans never grant access to private spaces.",
    more: "More billing details",
    after: "Free includes basic notes, editing, ordinary search, sync, reading and export within 1 GB, plus the monthly cloud allowance. Paid plans add more transcription, more cloud AI and more storage.",
    team: "Personal and each organization have separate subscriptions and balances. Team has 2.25 million interactive Ivy units plus 250,000 automation units per seat; automation units form a shared pool. Storage is shared by the organization. A seat does not change access rights. Free organizations: up to 2 with 5 members each, sharing the founder’s account storage.",
    lifecycle: "Cloud audio: 30 days by default; Free can choose 7/14/30 days, paid plans also 90. Cloud trash: 30 days, and the app shows the days left. Canceling does not delete content; paid rights last to period end. Export audio before its retention expires.",
    docs: "Plans and billing",
    comparison: "Compare the plans",
    feature: "Plan feature",
    local: "Local Mac tools",
    basics: "Cloud notes and sync in the browser",
    ivy: "Cloud Ivy units / month",
    asr: "Cloud transcription",
    asrBasic: "{hours} / month",
    asrPaid: "{hours} fast, then economy queue (fair use)",
    hours: { one: "{count} hour", other: "{count} hours" },
    days: { one: "{count} day", other: "{count} days" },
    screen: "Cloud screen recordings",
    retention: "Cloud audio retention",
    storage: "Cloud storage",
    gb: "GB",
    meetBot: "Google Meet bot",
    included: "Included",
    notIncluded: "Not included",
    seat: "per seat",
    unit: "Ivy units are a processing budget, not raw model tokens or a guaranteed number of answers. GB = 1 billion bytes.",
  },
  pricing: {
    title: "Start free. Make room for more.",
    lead: "Local Mac tools are free. Choose a cloud plan when you need more.",
    recommended: "Recommended",
    currencyLabel: "Currency",
    note: "Personal includes VAT. Team starts at {seats} seats: {total} net per month in total. Taxes and the final price are shown in the web app before you buy.",
    billing: "Billed in PLN ({personal} Personal, {team} net per seat Team); EUR and USD prices are approximate.",
    compareLink: "Compare every plan detail",
    peek: { benefit: "More cloud transcription", link: "See the Personal plan" },
    plans: {
      free: {
        name: "Free",
        audience: "Your first meeting notes.",
        period: "per month",
        points: [
          "Local Mac tools",
          "Cloud notes and sync",
          "{asr} of cloud transcription per month",
          "{ivy} Ivy units per month",
          "{storage} GB cloud storage",
        ],
        cta: "Download free",
        trust: "No card required",
      },
      personal: {
        name: "Personal",
        audience: "More room for your work.",
        period: "per month, VAT included",
        points: [
          "Everything in Free",
          "{asr} of fast cloud transcription, then an economy queue (fair use)",
          "{ivy} Ivy units per month",
          "{storage} GB cloud storage",
          "Cloud screen recordings",
        ],
        cta: "Choose Personal",
        trust: "Cancel anytime",
      },
      team: {
        name: "Team",
        audience: "A shared space for your team.",
        period: "net per seat per month, from {seats} seats",
        points: [
          "Shared notes and workspace",
          "{asr} of fast transcription per seat, then an economy queue (fair use)",
          "{ivy} Ivy units per seat per month",
          "{storage} GB cloud storage per seat",
          "Cloud screen recordings",
          "Google Meet bot",
        ],
        cta: "Choose Team",
        trust: "Manage your plan in the web app",
      },
    },
  },
  faq: {
    title: 'Questions people ask first.',
    leadHtml: 'Short answers here; the <a href="/docs/">documentation</a> has the details.',
    items: [
      {
        question: 'What does Free include?',
        answer: 'On the Mac, everything: recording, transcription, notes, Ivy on this Mac and exports, with no account and no plan limit. A free account adds cloud notes, editing, search, sync, reading and export in the browser within 1 GB, plus a monthly allowance of Ivy units and cloud transcription. Paid plans add more cloud transcription, more Ivy units and more storage. With heavy use, new recordings may go into a slower queue; limits and fair-use rules are set out in the Terms of Service.',
      },
      {
        question: 'Does my audio go to the cloud?',
        answer: 'Not in the On this Mac space: there, transcription runs on your Mac with Whisper, and your audio stays on the Mac. Text can leave: redacted, to Claude Code or Codex once you consent, or with emails, card, phone and bank account numbers removed, to a local AI server elsewhere on your network once you confirm its address. Images and video frames leave only if you allow it: note images can go to Claude Code, and the pictures of a video you import to Claude Code or Codex. Personal and organization spaces live on IndexOne on the web, so their recordings are stored there; for Study notes and questions about images, Ivy on the web also sends selected images or video frames to its AI model provider.',
      },
      {
        question: 'What is Ivy?',
        answer: 'Ivy is the AI inside IndexOne. Ask it during a meeting without stopping the recording, or afterwards across everything you have recorded and written. Every answer lists the meetings and notes it came from. Each space picks one AI: Ivy on this Mac, Ivy on the web for Personal and organizations, your own local AI server, or Claude Code or Codex after explicit consent.',
      },
      {
        question: 'Do I need an internet connection?',
        answer: 'Once, to download the speech models. After that, recording, transcription, search and Ivy on this Mac work offline. Personal and organization spaces open offline from their encrypted copy and send your edits when you are back online. Ivy on the web, Claude Code, Codex and connectors need a connection.',
      },
      {
        question: 'Do I need Claude Code?',
        answer: 'No. Each space has one AI choice: Ivy on this Mac, Ivy on the web (Personal and organizations), Claude Code, Codex, or your own local AI server such as Ollama, LM Studio, oMLX or llama.cpp.',
      },
      {
        question: 'Which languages does it support?',
        answer: 'Whisper transcribes many languages. For on-device AI you can choose multilingual Qwen3 models or Polish-native Bielik models. The Languages plugin writes every note in the language you choose, can add a second language, translates meetings later and keeps a glossary of names and terms.',
      },
      {
        question: 'Why does macOS ask for Screen & System Audio Recording?',
        answer: 'That permission is how macOS lets an app hear other apps\' audio — the other people on the call. IndexOne saves only their audio, unless you turn on the Screen recording plugin and choose Voice + screen.',
      },
      {
        question: 'Does it work with headphones and on Intel Macs?',
        answer: 'Headphones, yes: with system audio capture on and macOS permission granted, the other side\'s audio is captured from the system, not from your speakers. Intel Macs, no: the Mac app needs Apple Silicon (M1 or later). On any other computer, use IndexOne in the browser.',
      },
      {
        question: 'Is there an app for iPhone or Windows?',
        answer: 'An iPhone app is coming to the App Store. On Windows, Linux or an Intel Mac, open IndexOne in the browser at app.index-one.io; recordings made there are transcribed in the cloud and count towards your plan.',
      },
      {
        question: 'How do I delete my account?',
        answer: 'Sign in to IndexOne on the web, open Settings › Account and choose Delete account. It permanently deletes your IndexOne account and your Personal space with everything in it. What you keep in the On this Mac space stays on your Mac. If you cannot sign in, write to the support address at the bottom of this page.',
      },
      {
        question: 'Is IndexOne open source?',
        answer: 'No. The app is free to download and use, but its source code is not public. Versions 2.8.0 and earlier were originally published under the GNU AGPL-3.0 while their source code was public.',
      },
    ],
  },
  changelog: {
    title: 'What\'s new in IndexOne',
    lead: 'Every release of the macOS app, newest first. Download the latest version, or see all builds and checksums on GitHub.',
    download: 'Download the latest',
    github: 'All releases on GitHub',
    latest: 'Latest',
    englishNote: 'Release notes are published in English.',
    versions: 'Versions',
    filterLabel: 'Show releases',
    filters: { all: 'All', features: 'Features', fixes: 'Fixes' },
    kinds: { major: 'Major release', minor: 'Feature release', patch: 'Fix release' },
    count: { one: '{count} release', other: '{count} releases' },
    showOlder: 'Show older releases',
    empty: 'No releases of this kind.',
  },
  meetingBot: {
    title: "The IndexOne bot is recording your meeting.",
    lead: "You are here because the IndexOne notetaker bot joined a Google Meet call you are in. This page explains who records the meeting, what happens to the recording and what you can do about it.",
    noticeLabel: "The message the bot posts in the meeting chat",
    noticeNote: "The bot posts this message in English once it is let into the call. It does not record before the message is posted.",
    cards: {
      bot: { title: "What the bot is", body: "A notetaker that joins Google Meet as a participant, so it appears in the list of people in the call. Its name is the one chosen by the organization that sent it, usually that organization’s name, followed by “· IndexOne”, for example “Northwind · IndexOne”." },
      controller: { title: "Who is responsible for your data", body: "The organization that sent the bot, the one shown in its name. It is the controller of your personal data. It decides to record the meeting, for what purpose, and what happens to the recording afterwards." },
      processor: { title: "What IndexOne does", body: "IndexOne is the processor. It records, transcribes and stores the meeting on behalf of that organization and only on its instructions. The provider of IndexOne is named in the IndexOne privacy policy." },
      recorded: { title: "What is recorded", body: "The sound of the meeting and a written transcript made from it. Whatever you say while the bot is in the call ends up in the recording and in the transcript." },
      purpose: { title: "Why it is recorded", body: "So that the organization has notes and summaries of its meeting. The recording is kept in that organization’s IndexOne workspace, where the people it allows can open it." },
      storage: { title: "How long it is kept", body: "The organization decides how long it keeps the recording in its workspace. How long IndexOne keeps data is set out in the IndexOne privacy policy." },
    },
    policyLink: "IndexOne privacy policy",
    rights: {
      title: "You can object, see your data and ask for it to be deleted.",
      lead: "These rights come from the GDPR. Use them first with the organization that sent the bot, because it decides about the recording.",
      items: {
        object: { title: "Object", body: "You can object to being recorded. During the call, ask the host to remove the bot, or leave the call. Afterwards, tell the organization that you object to the use of the recording." },
        access: { title: "Access", body: "You can ask the organization whether it holds a recording or transcript that includes you, and for a copy." },
        erasure: { title: "Deletion", body: "You can ask the organization to delete the recording or the parts of the transcript that concern you." },
        complaint: { title: "Complaint", body: "You can lodge a complaint with a data protection supervisory authority, for example in the EU country where you live or work. In Poland, this is the President of the Personal Data Protection Office (UODO)." },
      },
    },
    steps: {
      title: "How to use your rights",
      items: [
        { title: "During the meeting", body: "Ask the host to remove the bot, or leave the call. You do not have to give a reason." },
        { title: "After the meeting", body: "Write to the person who organized the meeting or to the organization shown in the bot’s name. It is responsible for answering your request." },
        { title: "If you cannot reach them", body: "Write to IndexOne using the contact details in the IndexOne privacy policy and say which meeting it was. IndexOne will pass your request on to the organization." },
      ],
    },
    note: "This page describes the IndexOne bot in general terms. The organization that sent it may have its own privacy notice with more detail; ask it for one.",
  },
  cta: {
    title: 'Try it on your next call.',
    compare: 'Compare the plans',
    brew: 'Prefer Homebrew?',
    brewCopy: 'Copy the command',
    signup: 'Create a free account',
    legacyHtml: 'Running version 2.8.0 or earlier? Its update check can no longer reach us. Download the <a href="{download}">latest release</a> once and drag it into Applications, replacing the old copy; your library, recordings and settings stay where they are. From 2.9.0 on, the app finds new versions by itself.',
  },
  footer: {
    product: 'Product',
    resources: 'Resources',
    legalHtml: '© {year} <a href="{authors}">MonoOne</a> · text <a href="{license}">CC BY 4.0</a>',
    legalNav: 'Legal information',
    terms: 'Terms of service',
    privacyPolicy: 'Privacy policy',
    withdrawal: 'Right of withdrawal',
    dpa: 'Data processing agreement',
    meetingBot: 'Meeting bot: information for participants',
    contact: 'Contact MonoOne',
    support: 'IndexOne support',
    community: 'Questions and answers',
  },
}

// The FAQ ends with the offer details shown on the pricing page.
content.faq.items.push(
  { question: content.offer.trialTitle, answer: content.offer.trial },
  { question: content.offer.meterTitle, answer: content.offer.meter },
  { question: content.offer.privacyTitle, answer: content.offer.privacy },
  { question: "Who pays for Team?", answer: content.offer.team },
  ...content.privacy.lifecycle.items.map(item => ({ question: item.title, answer: item.body })),
)

export default content
