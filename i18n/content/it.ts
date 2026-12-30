import type { SiteContent } from './types'

const content: SiteContent = {
  meta: {
    home: {
      title: 'IndexOne — note delle riunioni con AI privata sul tuo Mac',
      description: 'Registra sul tuo Mac senza bot, trascrivi sul tuo Mac, chiedi a Ivy e verifica le note sulla registrazione. Per registrare gli altri partecipanti, attiva la cattura dell’audio di sistema e concedi il permesso di macOS. Gratis sul Mac; i tuoi spazi cloud si aprono in qualsiasi browser.',
    },
    features: {
      breadcrumb: 'Funzionalità',
      title: 'Funzioni — trascrizione, Ivy e note delle riunioni su Mac',
      description: 'Trascrizione a doppio flusso sul Mac (con la cattura dell’audio di sistema attiva e il permesso di macOS concesso), Ivy durante le call, domande su tutte le riunioni, prove, progetti, plugin, server AI locali ed export Markdown.',
    },
    privacy: {
      breadcrumb: 'Privacy',
      title: 'Privacy di IndexOne — AI locale e cosa lascia il tuo Mac',
      description: 'Trascrizione e AI sul dispositivo, note e trascrizioni cifrate, cartelle bloccate con Touch ID e firewall di oscuramento. Scopri cosa invia ogni AI, e quando.',
    },
    pricing: {
      breadcrumb: 'Prezzi',
      title: 'Prezzi di IndexOne — Free, Personal e Team',
      description: 'IndexOne è gratuito su Mac. Piani cloud: Personal 49 PLN al mese, Team 75 PLN netti per posto, entrambi con trascrizione cloud soggetta a limiti. I piani cloud si acquistano nell’app web.',
    },
    changelog: {
      breadcrumb: 'Novità',
      title: 'Novità di IndexOne — note di rilascio dell’app per Mac',
      description: 'Le note di ogni versione di IndexOne per Mac, dalla più recente: novità per Ivy, organizzazioni e privacy, correzioni, download e date di uscita.',
    },
    meetingBot: {
      breadcrumb: "Bot delle riunioni",
      title: "Bot delle riunioni IndexOne — informazioni per i partecipanti",
      description: "Il bot di IndexOne sta registrando una riunione a cui partecipi. Chi è responsabile, cosa viene registrato e perché, per quanto tempo viene conservato e come esercitare i tuoi diritti.",
    },
    ogImageAlt: 'IndexOne — note delle riunioni con AI privata sul tuo Mac',
  },
  common: {
    skipToContent: 'Vai al contenuto',
    homeAria: 'Home di IndexOne',
    primaryNav: 'Principale',
    footerNav: 'Piè di pagina',
    language: 'Lingua',
  },
  nav: {
    features: 'Funzionalità',
    privacy: 'Privacy',
    pricing: 'Prezzi',
    faq: 'FAQ',
    docs: 'Documentazione',
    github: 'GitHub',
    changelog: 'Novità',
    download: 'Scarica',
    login: 'Accedi',
  },
  theme: {
    label: 'Tema',
    modesGroup: 'Modalità',
    modes: { light: 'Chiaro', dark: 'Scuro', system: 'Sistema' },
  },
  hero: {
    githubAria: 'IndexOne su GitHub',
    title: 'Note di riunione che puoi riavvolgere.',
    sub: 'IndexOne registra, trascrive e prende appunti sul tuo Mac senza un bot nella call.',
    download: 'Scarica per Mac — gratis',
    note: 'Apple Silicon (M1 o successivo) · macOS 13.4+ · sul Mac non serve un account',
  },
  home: {
    demo: {
      label: 'Demo di IndexOne',
      alt: 'Una call viene registrata con i sottotitoli in tempo reale, Ivy risponde a una domanda, poi si apre una nota completa in cui una riga porta alla sua possibile origine nella trascrizione.',
      steps: ['Registra', 'Chiedi a Ivy', 'Leggi la nota', 'Controlla l’origine'],
    },
    motion: { pause: 'Pausa', play: 'Riproduci', replay: 'Riproduci di nuovo' },
    receipts: {
      title: 'Quando l’abbiamo detto?',
      sub: 'Scegli una riga di questa nota di esempio e guarda da quale punto della registrazione può venire.',
      written: 'Nella nota',
      possible: 'Possibile origine',
      timeline: 'Registrazione di esempio, 47 minuti',
      me: 'Io',
      others: 'Altri',
      rows: [
        {
          claim: 'Atlas esce in GA il 30 maggio.',
          said: 'Allora mettiamolo per iscritto come decisione. Atlas esce in GA il 30 maggio.',
        },
        {
          claim: 'Ridurre il redesign a onboarding, ricerca e dettaglio della nota.',
          said: 'Sul redesign, voglio ridurre l’ambito. Onboarding, ricerca e la vista di dettaglio della nota. Tutto il resto può aspettare.',
        },
        {
          claim: 'Due design partner per il pilota di Sales Engine.',
          said: 'Per il pilota di Sales Engine abbiamo due design partner in trattativa.',
        },
      ],
      open: {
        claim: 'Le modifiche ai prezzi sono rinviate al terzo trimestre.',
        said: 'Nessun momento corrispondente trovato. Verifica questo punto nella registrazione.',
      },
      link: 'Come funzionano le prove',
    },
    ivy: {
      title: 'Fai domande mentre la call è ancora in corso.',
      body: 'Ti è sfuggito un nome o una data? Chiedi a Ivy. La registrazione continua e la risposta indica le riunioni e le note da cui proviene.',
      question: 'Cosa abbiamo deciso sul redesign mobile?',
      answer: 'Limitare il redesign ai tre flussi principali: onboarding, ricerca e dettaglio della nota.',
      sources: 'Fonti',
      meetings: ['Call con il cliente – Acme Corp', 'Pianificazione roadmap Q2'],
      link: 'Cosa può fare Ivy',
    },
    privacy: {
      title: 'Scegli dove stanno le tue riunioni.',
      optional: 'Facoltativo',
      local: {
        title: 'Su questo Mac',
        points: [
          'Trascrizione e Ivy su questo Mac possono funzionare senza rete una volta scaricati i modelli.',
          'Note, trascrizioni e indice di ricerca sono salvati cifrati.',
          'Le cartelle bloccate si aprono solo con Touch ID o la password del Mac.',
        ],
      },
      cloud: {
        title: 'Nel cloud',
        points: [
          'Gli spazi Personale e delle organizzazioni si aprono in qualsiasi browser.',
          'I server di IndexOne si trovano nell’UE (AWS, Svezia).',
          'Ivy nel cloud invia ad Anthropic il testo necessario a un’attività, e Anthropic può trattarlo al di fuori del SEE.',
        ],
      },
      note: 'Claude Code e Codex restano disattivati finché non dai il consenso una volta, ed email, numeri simili a quelli di carte, numeri di telefono e numeri di conto bancario vengono rimossi prima di inviare loro qualsiasi cosa.',
      more: 'Leggi il modello di privacy',
    },
    pricing: { title: 'Inizia gratis sul tuo Mac.' },
    schema: [
      'Chiedi a Ivy durante una riunione',
      'Trascrizione delle call sul tuo Mac',
      'Prove che indicano il momento probabile nella registrazione',
      'Libreria cifrata sul tuo Mac',
      'Cartelle bloccate con Touch ID',
      'Esportazione Markdown e server MCP locale',
    ],
  },
  privacy: {
    hosting: {
      title: 'Server e database',
      body: 'I server e il database di IndexOne si trovano nell’Unione europea (AWS, Svezia). Nella modalità predefinita di Ivy nel cloud, il testo necessario per l’attività viene inviato ad Anthropic, che può trattarlo al di fuori del SEE. Per le note di studio e per le domande sulle immagini, vengono inviati lì anche immagini o fotogrammi video selezionati. I dettagli sono nell’informativa sulla privacy.',
      policyLink: 'Informativa sulla privacy (in inglese)',
    },
    lifecycle: {
      "title": "Ciclo di vita dei dati · piani cloud",
      "items": [
        {
          "title": "Per quanto tempo vengono conservati i dati?",
          "body": "L’audio nel cloud viene conservato per 30 giorni per impostazione predefinita; Free può scegliere 7, 14 o 30 giorni, Personal e Team anche 90. Note, trascrizioni e file ordinari restano finché il proprietario non li elimina, entro i limiti di spazio."
        },
        {
          "title": "Cosa succede passando a un piano inferiore?",
          "body": "L’annullamento ha effetto alla fine del periodo pagato. Lettura, esportazione ed eliminazione restano disponibili con il permesso di accesso."
        },
        {
          "title": "Chi conserva i dati quando lascio l’organizzazione?",
          "body": "I contenuti dell’organizzazione restano all’organizzazione. Uscendo o perdendo l’accesso non puoi più leggerli o esportarli."
        }
      ]
    },
    title: 'Cosa esce dal tuo Mac?',
    leadHtml: 'Nello spazio «Su questo Mac», trascrizione, ricerca e Ivy su questo Mac possono funzionare <b>senza alcuna rete</b> una volta scaricati i modelli vocali. Le poche cose che IndexOne invia da solo non contengono nulla delle riunioni, e ciascuna è elencata qui sotto. Se scegli Claude Code o Codex, davanti a quell’uscita ci sono il consenso e un firewall di oscuramento.',
    requirement: 'L’app IndexOne per macOS richiede un Mac con Apple Silicon (M1 o successivi).',
    cards: {
      'offline': {
        title: 'Le tue riunioni restano sul dispositivo',
        body: 'Con Ivy su questo Mac e modelli che scarichi una volta sola, audio e trascrizioni non toccano mai la rete. Il ragionamento avviene sul tuo Mac.',
      },
      'at-rest': {
        title: 'Due livelli di crittografia a riposo',
        body: 'Note, trascrizioni e indice di ricerca sono cifrati con SQLCipher. In più, un blocco <b>AES-256-GCM</b> per cartella sigilla anche audio, video e file, con chiavi di contenuto avvolte da una chiave master rilasciata solo con <b>Touch ID</b> o la password del Mac.',
      },
      'gated': {
        title: 'Ogni lettura è controllata',
        body: 'Una cartella sigillata e bloccata non lascia trapelare nulla: né nell’app, né nella ricerca, nel grafo, in MCP e neppure nel percorso audio. Le riunioni bloccate appaiono semplicemente come <b>Locked</b>.',
      },
      'seals': {
        title: 'I sigilli verificano prima di cancellare',
        body: 'IndexOne dimostra che il testo cifrato si decifra correttamente <b>prima</b> di cancellare il testo in chiaro: il contenuto non va mai perso e il blocco è del tutto reversibile.',
      },
      'screen-share': {
        title: 'Attento alla condivisione schermo',
        body: 'Un controllo può ribloccare automaticamente le cartelle sigillate e cancellare la chiave in cache nel momento in cui rileva una condivisione schermo: così uno schermo condiviso non può rivelare note private.',
      },
      'firewall': {
        title: 'Firewall di oscuramento',
        body: 'Se scegli un riassuntore cloud, email, numeri di telefono, numeri di carta e di conto bancario vengono prima rimossi, e nulla viene inviato finché non dai il <b>consenso una volta</b>. I nomi delle persone non vengono rimossi: per una riunione in cui i nomi devono restare sul tuo Mac, usa Ivy su questo Mac.',
      },
      'update-check': {
        title: 'Cosa invia IndexOne senza che tu lo chieda',
        body: 'All’avvio IndexOne chiede a GitHub se esiste una versione più recente; la richiesta indica quale versione stai usando, e nient’altro. Finché il controllo degli aggiornamenti è attivo (lo è per impostazione predefinita), o se su questo Mac è mai stato effettuato l’accesso con un account, all’avvio e ogni ora chiede anche al server di IndexOne se la tua versione è ancora supportata, senza alcun contenuto. Una volta al giorno invia un piccolo messaggio sull’uso: un ID di installazione casuale, le versioni dell’app e di macOS, l’architettura del processore e la lingua e la regione del sistema: niente riunioni, note, registrazioni o nomi. Viene inviato senza il tuo account. La prima volta che trascrivi, scarica da Hugging Face due piccoli modelli vocali, per il rilevamento della voce e la separazione degli interlocutori. Disattiva il controllo degli aggiornamenti in <b>Impostazioni › Aggiornamenti › Altro</b> e il messaggio sull’uso in <b>Impostazioni › Segnala un problema</b>. Con il controllo degli aggiornamenti disattivato si ferma anche la domanda sulla versione, a meno che su questo Mac sia mai stato effettuato l’accesso con un account. Sono le uniche cose in questa pagina che succedono senza che tu le chieda, ed è proprio per questo che sono in questa pagina.',
      },
    },
    tableCaption: 'Dove gira ogni provider di AI e se il testo delle riunioni lascia il tuo Mac',
    tableHeaders: ['Ivy / provider', 'Dove gira', 'Il testo delle riunioni lascia il Mac?'],
    providers: {
      'on-device': { name: 'Ivy su questo Mac', note: 'Bielik / Qwen', where: 'Completamente in locale' },
      'ivy-web': { name: 'Ivy sul web', note: 'Personale e organizzazioni', where: 'Cloud di IndexOne, con i modelli Claude di Anthropic', leaves: 'Sì: lo spazio stesso è sul web' },
      'claude-code': { name: 'Claude Code', where: 'CLI locale → cloud' },
      'codex': { name: 'Codex', note: 'la CLI di OpenAI, eseguita senza strumenti', where: 'CLI locale → cloud' },
      'local-server': { name: 'Server AI locale', note: 'Ollama, LM Studio, oMLX e altri', where: 'Il tuo Mac o la tua rete', leaves: 'No, con un server su questo Mac. Verso un server altrove nella tua rete solo dopo che ne confermi l’indirizzo; email, numeri di carta, di telefono e di conto bancario vengono prima rimossi, i nomi no' },
    },
    leavesYes: 'Solo dopo il consenso, con firewall di oscuramento',
    leavesNo: 'No',
    shotAlt: 'La pagina Protezione nelle impostazioni di IndexOne: il blocco dell’app, quando si riblocca e le cartelle che puoi proteggere',
    footnote: 'IndexOne ti dice in parole semplici esattamente cosa lascia il tuo Mac, e ogni chiamata all’AI cloud fatta dal tuo Mac viene registrata e mostrata a te. Ogni spazio ha una sola scelta di AI: Ivy su questo Mac, Ivy sul web, Claude Code, Codex o il tuo server AI locale. Nello spazio «Su questo Mac» le riunioni restano sul tuo Mac, a meno che tu non scelga Claude Code, Codex o un server AI locale altrove nella tua rete.',
  },
  features: {
    title: 'Dalla call a una nota che puoi verificare.',
    lead: 'Cosa fa IndexOne durante una riunione, dopo, e con tutto ciò che hai registrato e scritto da allora.',
    items: {
      'workspaces': {
        title: 'Spazi e cartelle, ordinati a modo tuo',
        body: 'Dai a ogni cliente o progetto uno spazio e mettici dentro delle cartelle. Riunioni, note e progetti stanno insieme, e ciò che non ha una cartella aspetta in <b>In arrivo</b>.',
        points: [
          'Trascina un elemento per archiviarlo, oppure usa il menu Sposta',
          'Descrivi l’ordine che vuoi e Ivy prepara un piano; nulla si sposta finché non confermi, e puoi annullare',
          'Proteggi uno spazio o una cartella con Touch ID o la password del Mac',
          'Sul Mac, il Cestino conserva gli elementi eliminati per 30 giorni, o per il periodo che scegli, fino a 90 giorni',
        ],
        alt: 'Una cartella in IndexOne con le sue riunioni e note, accanto alla barra laterale con In arrivo e l’elenco degli spazi',
      },
      'dashboards': {
        title: 'Una pagina per un argomento',
        body: 'Un progetto riunisce registrazioni, note e documenti su un argomento, senza spostarli dalle loro cartelle. I progetti funzionano nell’app per Mac, nello spazio «Su questo Mac».',
        points: [
          'Aggiungi persone, promesse fatte nelle riunioni e promemoria come blocchi che si compilano da soli',
          'Tieni sulla pagina una domanda per Ivy, con la risposta e la data in cui è stata scritta; aggiornala quando vuoi',
          'Chiedi a Ivy delle fonti del progetto',
        ],
        alt: 'La pagina di un progetto in IndexOne: una domanda per Ivy con la risposta, un elenco di promesse, una riunione e un documento',
      },
      'imports': {
        title: 'Porta con te le note che hai già',
        body: 'Impostazioni › Importa dati legge sul tuo Mac un <b>export di Notion</b>, un <b>vault di Obsidian</b>, <b>Apple Notes</b> o una cartella di <b>file Markdown</b>. IndexOne analizza prima la fonte e mostra cosa è nuovo e cosa aggiornerebbe.',
        points: [
          'Importa una trascrizione da un’altra app: VTT, SRT, DOCX o TXT',
          'Carica una registrazione MP4, MOV o M4V e ricavane una riunione',
          'Ripristina un backup di IndexOne nello stesso modo',
        ],
        alt: 'La pagina Importa nelle impostazioni di IndexOne, con la fonte impostata su Notion e il pulsante che analizza un export',
      },
      'ivy': {
        title: 'Chiedi a Ivy durante la riunione',
        body: 'Scrivi una domanda mentre registri. Ivy risponde in base alla conversazione e a ciò che hai registrato e scritto in passato, ed elenca le riunioni che ha usato. La registrazione continua.',
        points: [
          'Aggiungi la risposta alla tua nota con un clic',
          'Attiva un avviso per quando qualcosa di detto contraddice le tue note',
          'Ivy su questo Mac usa i modelli Qwen o Bielik che scarichi una volta sola; domande e risposte restano sul tuo Mac',
          'C’è anche un assistente vocale con frase di attivazione, disattivato per impostazione predefinita',
        ],
        alt: 'Ivy risponde a una domanda durante una registrazione, con le due riunioni da cui proviene la risposta',
      },
      'ask': {
        title: 'Fai domande su mesi di riunioni',
        body: 'Chiedi di tutto ciò che c’è in uno spazio, oppure scegli le riunioni, le note, i documenti o il progetto che Ivy deve leggere. Ogni risposta elenca le sue fonti, così puoi aprirle e controllare.',
        points: [
          'Le cartelle bloccate restano fuori dalle risposte finché non le sblocchi',
          'Riprendi conversazioni precedenti nella Cronologia',
          'Trasforma una risposta in un promemoria o in un’attività',
          'Usa Ivy su questo Mac, Ivy sul web, Claude Code, Codex o il tuo server AI locale',
        ],
        alt: 'Una risposta di Ivy su un progetto, con sotto le quattro fonti da cui è tratta',
      },
      'transcription': {
        title: 'Registra e trascrivi sul tuo Mac',
        body: 'Consenti l’audio di sistema in macOS e IndexOne registra il tuo microfono e gli altri partecipanti in due flussi. Nello spazio «Su questo Mac», Whisper li trascrive entrambi sul tuo Mac e li etichetta Io e Altri.',
        points: [
          'Sottotitoli in diretta, i tuoi appunti e segnalibri mentre registri',
          'Una piccola barra di registrazione sopra qualsiasi app (⌘⇧R)',
          'Modelli Whisper per Mac diversi, fino a large-v3',
          'Registra anche lo schermo con il plugin gratuito Registrazione schermo (macOS 14 o successivo)',
        ],
        alt: 'La pagina di una riunione con il lettore e un riepilogo a sinistra e la trascrizione, etichettata Io e Altri, a destra',
      },
      'memory': {
        title: 'Persone e progetti, collegati per te',
        body: 'IndexOne riconosce le persone e i progetti nelle tue riunioni e li collega in una mappa. Apri una persona per vedere i suoi impegni aperti e le riunioni che la citano.',
        points: [
          'Accetta, modifica o rifiuta ciò che Ivy propone di ricordare su questo Mac',
          'Promemoria e brief periodici dalle riunioni recenti',
          'Una revisione che cerca contraddizioni e note non aggiornate',
          'Le cartelle bloccate restano fuori dalla mappa',
        ],
        alt: 'La mappa di riunioni, note, documenti e persone in IndexOne, con linee tra quelli che sono collegati',
      },
      'receipts': {
        title: 'Confronta una riga con la registrazione',
        body: 'Per le riunioni nello spazio «Su questo Mac», IndexOne abbina le righe della nota al momento da cui più probabilmente provengono. Scegli <b>Dettagli, tag e lingue</b> nel menu ⋯ della riunione, poi seleziona una prova: il lettore va a quel momento e la trascrizione evidenzia il passaggio.',
        points: [
          'Ogni prova mostra l’affermazione, chi l’ha detta e l’orario',
          'Una prova mostra la fonte probabile; non dimostra che l’affermazione sia vera',
          'Le righe senza corrispondenza non hanno prove, così sai cosa controllare di persona',
        ],
        alt: 'Il riquadro Prove sotto la nota di una riunione: tre affermazioni, ciascuna con l’etichetta di chi parla e un orario nella registrazione',
      },
      'markdown': {
        title: 'Le tue note come file Markdown',
        body: 'Salva una riunione come Markdown o PDF, oppure copia tutta la libreria dello spazio «Su questo Mac» in una cartella di file <code>.md</code> che si aprono in qualsiasi editor di testo.',
        points: [
          'Un server MCP in sola lettura sul tuo Mac permette a Claude, Codex, Cursor e altre app di cercare nelle tue note; resta spento finché non lo avvii',
          'Gli spazi Personale e delle organizzazioni hanno un server MCP remoto, raggiungibile con un token che puoi revocare',
          'Esporta come file l’audio o il video di una riunione',
        ],
        alt: 'La nota di una riunione in IndexOne con riepilogo, decisioni e attività',
      },
      'notes': {
        title: 'Un posto per il resto delle tue note',
        body: 'Scrivi negli stessi spazi in cui stanno le tue riunioni. Seleziona del testo e premi <b>⌘J</b>: Ivy può accorciarlo, rifinirlo o tradurlo, verificare i fatti o seguire una tua istruzione. Vedi il risultato prima che venga sostituito qualcosa.',
        points: [
          'Collega le note con [[ e vedi cosa rimanda a ciascuna',
          'Modelli e stili per le note che Ivy scrive dalle riunioni',
          'Skill che cambiano il modo in cui Ivy scrive: di IndexOne, tue o della community',
          'Il plugin Note di studio trasforma una lezione registrata in una nota con capitoli e domande',
        ],
        alt: 'Una nota aperta nell’editor con un passaggio selezionato e il menu di Ivy: Accorcia, Rifinisci, Traduci e Altro',
      },
    },
  },
  offer: {
    web: "Apri app web",
    trialTitle: "Gratis ogni mese",
    trial: "Ogni account gratuito riceve ogni mese di calendario (UTC) 200.000 unità Ivy e 2 ore di trascrizione cloud, senza carta. Le funzioni locali su Mac non hanno limiti di piano.",
    meterTitle: "Trascrizione cloud nei piani a pagamento",
    meter: "Personal e Team includono la trascrizione cloud. Con un uso intenso, le nuove registrazioni possono finire in una coda più lenta. Limiti e regole di uso equo sono descritti nei Termini di servizio. La trascrizione in locale sul tuo Mac non è soggetta alle quote del piano.",
    fairUse: "Personal e Team includono la trascrizione cloud. Con un uso intenso, le nuove registrazioni possono finire in una coda più lenta. Limiti e regole di uso equo sono descritti nei Termini di servizio. La trascrizione in locale sul tuo Mac non è soggetta alle quote del piano.",
    fairUseLink: "Leggi i Termini di servizio (in inglese)",
    privacyTitle: "Locale e cloud",
    privacy: "L’elaborazione locale Mac resta sul Mac. Il cloud standard memorizza ed elabora contenuti su server leggibili dall’operatore, senza crittografia end-to-end. Mascherare schemi non è anonimizzazione completa. Un piano non concede accesso a spazi privati.",
    detailsTitle: "Dettagli dei piani",
    details: "La quota Free si rinnova all’inizio di ogni mese di calendario (UTC). Le quote Personal e Team si rinnovano all’inizio di ogni periodo di fatturazione. Le registrazioni che non rientrano nella quota rapida residua possono passare alla coda economica, più lenta. Quando una registrazione non rientra nella quota economica residua, il servizio non la accetta per la trascrizione. Puoi inviarla di nuovo dopo il rinnovo della quota. I Termini di servizio spiegano come viene conteggiato l’uso e quanto sono grandi le quote. Il cloud standard dell’account non è crittografato end-to-end: l’operatore può leggere i contenuti archiviati ed elaborati. Il mascheramento dei pattern non è un’anonimizzazione completa. L’elaborazione locale sul tuo Mac resta sul tuo Mac. I piani a pagamento non danno mai accesso agli spazi privati.",
    more: "Altri dettagli sulla fatturazione",
    after: "Free include note di base, modifica, ricerca ordinaria, sincronizzazione, lettura ed esportazione entro 1 GB, più la quota cloud mensile. I piani a pagamento aggiungono più IA, trascrizione e spazio nel cloud.",
    team: "Personal e ogni organizzazione hanno abbonamenti e saldi separati. Team: 2,25 milioni di unità Ivy interattive e 250.000 per automazioni a posto; le seconde in un fondo comune. Spazio condiviso dall’organizzazione. Un posto non cambia i permessi. Fino a 2 organizzazioni gratuite da 5 membri condividono lo spazio dell’account fondatore.",
    lifecycle: "Audio cloud: 30 giorni predefiniti; Free 7/14/30, a pagamento anche 90. Cestino cloud: 30 giorni, l’app mostra quelli rimasti. Disdire non elimina contenuti; diritti pagati fino a fine periodo. Esporta l’audio prima della scadenza.",
    docs: "Piani e fatturazione",
    comparison: "Confronta i piani",
    feature: "Funzione del piano",
    local: "Strumenti Mac locali",
    basics: "Note cloud e sincronizzazione nel browser",
    ivy: "Unità Ivy cloud / mese",
    asr: "Trascrizione cloud",
    asrBasic: "{hours} / mese",
    asrPaid: "{hours} rapide, poi coda economica (uso equo)",
    hours: { one: "{count} ora", other: "{count} ore" },
    days: { one: "{count} giorno", other: "{count} giorni" },
    screen: "Registrazioni dello schermo nel cloud",
    retention: "Conservazione dell’audio nel cloud",
    storage: "Spazio cloud",
    gb: "GB",
    meetBot: "Bot Google Meet",
    included: "Incluso",
    notIncluded: "Non incluso",
    seat: "per posto",
    unit: "Le unità Ivy sono un budget di elaborazione, non token grezzi o un numero garantito di risposte. GB = un miliardo di byte.",
  },
  pricing: {
    title: "Inizia gratis. Cresci quando vuoi.",
    lead: "Gli strumenti locali sul Mac sono gratuiti. Scegli un piano cloud quando ti serve di più.",
    recommended: "Consigliato",
    currencyLabel: "Valuta",
    note: "Personal include l’IVA. Team da {seats} posti: in totale {total} netti al mese. Tasse e prezzo finale sono indicati nell’app web prima dell’acquisto.",
    billing: "Addebito in PLN ({personal} Personal, {team} netti per posto Team); i prezzi in EUR e USD sono indicativi.",
    compareLink: "Confronta tutti i dettagli",
    peek: { benefit: "Più trascrizione cloud", link: "Vedi il piano Personal" },
    plans: {
      free: {
        name: "Free",
        audience: "Le tue prime note di riunione.",
        period: "al mese",
        points: [
          "Strumenti locali sul Mac",
          "Note nel cloud e sincronizzazione",
          "{asr} di trascrizione cloud al mese",
          "{ivy} unità Ivy al mese",
          "{storage} GB nel cloud",
        ],
        cta: "Scarica gratis",
        trust: "Nessuna carta richiesta",
      },
      personal: {
        name: "Personal",
        audience: "Più spazio per il tuo lavoro.",
        period: "al mese, IVA inclusa",
        points: [
          "Tutto di Free",
          "{asr} di trascrizione cloud rapida, poi una coda economica (uso equo)",
          "{ivy} unità Ivy al mese",
          "{storage} GB nel cloud",
          "Registrazioni dello schermo nel cloud",
        ],
        cta: "Scegli Personal",
        trust: "Disdici quando vuoi",
      },
      team: {
        name: "Team",
        audience: "Uno spazio condiviso per il tuo team.",
        period: "netti per posto al mese, da {seats} posti",
        points: [
          "Note e spazio di team condivisi",
          "{asr} di trascrizione rapida per posto, poi una coda economica (uso equo)",
          "{ivy} unità Ivy per posto al mese",
          "{storage} GB nel cloud per posto",
          "Registrazioni dello schermo nel cloud",
          "Bot Google Meet",
        ],
        cta: "Scegli Team",
        trust: "Gestisci il piano nell’app web",
      },
    },
  },
  faq: {
    title: 'Le prime domande che ci fanno.',
    leadHtml: 'Qui trovi risposte brevi; la <a href="/it/docs/">documentazione</a> contiene i dettagli.',
    items: [
      {
        question: 'Cosa include Free?',
        answer: 'Sul Mac, tutto: registrazione, trascrizione, note, Ivy su questo Mac ed export, senza account e senza limiti di piano. Un account gratuito aggiunge note cloud, modifica, ricerca, sincronizzazione, lettura ed export nel browser entro 1 GB, più una quota mensile di unità Ivy e di trascrizione cloud. I piani a pagamento aggiungono più trascrizione cloud, più unità Ivy e più spazio. Con un uso intenso, le nuove registrazioni possono finire in una coda più lenta; limiti e regole di uso equo sono descritti nei Termini di servizio.',
      },
      {
        question: 'Il mio audio finisce nel cloud?',
        answer: 'Non nello spazio «Su questo Mac»: lì la trascrizione avviene sul tuo Mac con Whisper e l’audio resta sul Mac. Il testo può uscire: oscurato, verso Claude Code o Codex dopo il tuo consenso, oppure con email, numeri di carte, di telefono e di conto bancario rimossi, verso un server AI locale nella tua rete dopo che ne hai confermato l’indirizzo. Immagini e fotogrammi video escono solo se lo consenti: le immagini delle note possono andare a Claude Code, e le immagini di un video importato a Claude Code o Codex. Gli spazi Personale e delle organizzazioni stanno su IndexOne sul web, quindi le loro registrazioni sono conservate lì; per le note di studio e per le domande sulle immagini, Ivy sul web invia anche immagini o fotogrammi video selezionati al suo fornitore di modelli AI.',
      },
      {
        question: 'Cos’è Ivy?',
        answer: 'Ivy è l’AI dentro IndexOne. Interrogala durante una riunione senza fermare la registrazione, oppure dopo, su tutto ciò che hai registrato e scritto. Ogni risposta cita le riunioni e le note da cui proviene. Ogni spazio sceglie una AI: Ivy su questo Mac, Ivy sul web per lo spazio Personale e le organizzazioni, il tuo server AI locale, oppure Claude Code o Codex dopo un consenso esplicito.',
      },
      {
        question: 'Mi serve una connessione a internet?',
        answer: 'Una volta, per scaricare i modelli vocali. Dopo, registrazione, trascrizione, ricerca e Ivy su questo Mac funzionano offline. Gli spazi Personale e delle organizzazioni si aprono offline dalla loro copia cifrata e inviano le tue modifiche quando torni online. Ivy sul web, Claude Code, Codex e i connettori richiedono una connessione.',
      },
      {
        question: 'Mi serve Claude Code?',
        answer: 'No. Ogni spazio ha una sola scelta di AI: Ivy su questo Mac, Ivy sul web (spazio Personale e organizzazioni), Claude Code, Codex o il tuo server AI locale, come Ollama, LM Studio, oMLX o llama.cpp.',
      },
      {
        question: 'Quali lingue supporta?',
        answer: 'Whisper trascrive moltissime lingue. Per l’AI sul dispositivo puoi scegliere i modelli multilingue Qwen3 o i modelli Bielik, nativi in polacco. Il plugin Lingue scrive ogni nota nella lingua che scegli, può aggiungere una seconda lingua, traduce le riunioni in seguito e tiene un glossario di nomi e termini.',
      },
      {
        question: 'Perché macOS chiede l’accesso a Registrazione schermo e audio di sistema?',
        answer: 'Con quel permesso macOS consente a un’app di sentire l’audio di altre app, cioè le altre persone nella call. IndexOne salva solo il loro audio, a meno che tu non attivi il plugin Registrazione schermo e scelga Voce + schermo.',
      },
      {
        question: 'Funziona con le cuffie e sui Mac Intel?',
        answer: 'Con le cuffie sì: quando la cattura dell’audio di sistema è attiva e il permesso di macOS è concesso, l’audio dell’altra parte viene acquisito dal sistema, non dagli altoparlanti. Sui Mac Intel no: l’app per Mac richiede Apple Silicon (M1 o successivi). Su qualsiasi altro computer, usa IndexOne nel browser.',
      },
      {
        question: 'Esiste un’app per iPhone o Windows?',
        answer: 'Un’app per iPhone è in arrivo sull’App Store. Su Windows, Linux o un Mac Intel, apri IndexOne nel browser su app.index-one.io; le registrazioni fatte lì vengono trascritte nel cloud e rientrano nel tuo piano.',
      },
      {
        question: 'Come elimino il mio account?',
        answer: 'Accedi a IndexOne sul web, apri Impostazioni › Account e scegli Elimina l’account. L’account IndexOne e lo spazio Personale vengono eliminati in modo definitivo, con tutto ciò che contengono. Ciò che tieni nello spazio «Su questo Mac» resta sul tuo Mac. Se non riesci ad accedere, scrivi all’indirizzo di supporto in fondo a questa pagina.',
      },
      {
        question: 'IndexOne è open source?',
        answer: 'No. L’app è gratuita da scaricare e usare, ma il suo codice sorgente non è pubblico. Le versioni 2.8.0 e precedenti erano state pubblicate originariamente con licenza GNU AGPL-3.0, quando il loro codice sorgente era pubblico.',
      },
    ],
  },
  changelog: {
    title: 'Novità di IndexOne',
    lead: 'Ogni versione dell\'app per macOS, dalla più recente. Scarica l\'ultima versione o consulta tutte le build e i checksum su GitHub.',
    download: 'Scarica l\'ultima',
    github: 'Tutte le versioni su GitHub',
    latest: 'Ultima',
    englishNote: 'Le note di rilascio sono pubblicate in inglese.',
    versions: 'Versioni',
    filterLabel: 'Mostra versioni',
    filters: { all: 'Tutte', features: 'Novità', fixes: 'Correzioni' },
    kinds: { major: 'Versione principale', minor: 'Novità', patch: 'Correzioni' },
    count: { one: '{count} versione', other: '{count} versioni' },
    showOlder: 'Mostra versioni precedenti',
    empty: 'Nessuna versione di questo tipo.',
  },
  meetingBot: {
    title: "Il bot di IndexOne sta registrando la tua riunione.",
    lead: "Sei qui perché il bot per le note di IndexOne è entrato in una chiamata Google Meet a cui partecipi. Questa pagina spiega chi registra la riunione, cosa succede alla registrazione e cosa puoi fare.",
    noticeLabel: "Il messaggio che il bot pubblica nella chat della riunione",
    noticeNote: "Il bot pubblica questo messaggio in inglese appena viene ammesso nella chiamata. Prima di pubblicarlo non registra nulla.",
    cards: {
      bot: { title: "Che cos’è il bot", body: "Un bot per le note che entra in Google Meet come partecipante, quindi compare nell’elenco delle persone nella chiamata. Il suo nome è quello scelto dall’organizzazione che l’ha inviato, di solito il nome dell’organizzazione stessa, seguito da «· IndexOne», per esempio «Northwind · IndexOne»." },
      controller: { title: "Chi è responsabile dei tuoi dati", body: "L’organizzazione che ha inviato il bot, quella indicata nel suo nome. È il titolare del trattamento dei tuoi dati personali: decide di registrare la riunione, per quale scopo e cosa succede poi alla registrazione." },
      processor: { title: "Cosa fa IndexOne", body: "IndexOne è il responsabile del trattamento. Registra, trascrive e conserva la riunione per conto di quell’organizzazione e solo secondo le sue istruzioni. Il fornitore di IndexOne è indicato nell’informativa sulla privacy di IndexOne." },
      recorded: { title: "Cosa viene registrato", body: "L’audio della riunione e una trascrizione scritta ricavata da esso. Tutto ciò che dici mentre il bot è nella chiamata finisce nella registrazione e nella trascrizione." },
      purpose: { title: "Perché", body: "Perché l’organizzazione abbia note e riepiloghi della sua riunione. La registrazione viene conservata nello spazio di lavoro IndexOne di quell’organizzazione, dove possono aprirla le persone che essa autorizza." },
      storage: { title: "Per quanto tempo viene conservato", body: "È l’organizzazione a decidere per quanto tempo tenere la registrazione nel suo spazio di lavoro. Per quanto tempo IndexOne conserva i dati è indicato nell’informativa sulla privacy di IndexOne." },
    },
    policyLink: "Informativa sulla privacy di IndexOne (in inglese)",
    rights: {
      title: "Puoi opporti, vedere i tuoi dati e chiederne la cancellazione.",
      lead: "Questi diritti te li dà il GDPR. Esercitali prima presso l’organizzazione che ha inviato il bot, perché è lei a decidere sulla registrazione.",
      items: {
        object: { title: "Opposizione", body: "Puoi opporti alla registrazione. Durante la chiamata, chiedi all’organizzatore di rimuovere il bot oppure esci dalla chiamata. Dopo, comunica all’organizzazione che ti opponi all’uso della registrazione." },
        access: { title: "Accesso", body: "Puoi chiedere all’organizzazione se ha una registrazione o una trascrizione in cui compari e chiederne una copia." },
        erasure: { title: "Cancellazione", body: "Puoi chiedere all’organizzazione di cancellare la registrazione o le parti della trascrizione che ti riguardano." },
        complaint: { title: "Reclamo", body: "Puoi presentare un reclamo a un’autorità di controllo per la protezione dei dati, per esempio nel Paese dell’UE in cui vivi o lavori. In Polonia è il Presidente dell’Ufficio per la protezione dei dati personali (UODO)." },
      },
    },
    steps: {
      title: "Come esercitare i tuoi diritti",
      items: [
        { title: "Durante la riunione", body: "Chiedi all’organizzatore di rimuovere il bot oppure esci dalla chiamata. Non devi dare spiegazioni." },
        { title: "Dopo la riunione", body: "Scrivi alla persona che ha organizzato la riunione o all’organizzazione indicata nel nome del bot. Spetta a lei rispondere alla tua richiesta." },
        { title: "Se non riesci a contattarli", body: "Scrivi a IndexOne usando i contatti dell’informativa sulla privacy di IndexOne e indica di quale riunione si tratta. IndexOne inoltrerà la tua richiesta all’organizzazione." },
      ],
    },
    note: "Questa pagina descrive il bot di IndexOne in termini generali. L’organizzazione che l’ha inviato può avere una propria informativa sulla privacy più dettagliata; chiedigliela.",
  },
  cta: {
    title: 'Provalo alla tua prossima call.',
    compare: 'Confronta i piani',
    brew: 'Preferisci Homebrew?',
    brewCopy: 'Copia il comando',
    signup: 'Crea un account gratuito',
    legacyHtml: 'Usi la versione 2.8.0 o precedente? Il suo controllo degli aggiornamenti non riesce più a raggiungerci. Scarica una volta l’<a href="{download}">ultima versione</a> e trascinala in Applicazioni, sostituendo la vecchia copia; libreria, registrazioni e impostazioni restano dove sono. Dalla 2.9.0 in poi, l’app trova da sola le nuove versioni.',
  },
  footer: {
    product: 'Prodotto',
    resources: 'Risorse',
    legalHtml: '© {year} <a href="{authors}">MonoOne</a> · testi <a href="{license}">CC BY 4.0</a>',
    legalNav: 'Informazioni legali',
    terms: 'Termini di servizio (EN)',
    privacyPolicy: 'Informativa sulla privacy (EN)',
    withdrawal: 'Diritto di recesso (EN)',
    dpa: 'Accordo sul trattamento dei dati (EN)',
    meetingBot: 'Bot delle riunioni: informazioni per i partecipanti',
    contact: 'Contatta MonoOne',
    support: 'Assistenza IndexOne',
    community: 'Domande e risposte',
  },
}

// The FAQ ends with the offer details shown on the pricing page.
content.faq.items.push(
  { question: content.offer.trialTitle, answer: content.offer.trial },
  { question: content.offer.meterTitle, answer: content.offer.meter },
  { question: content.offer.privacyTitle, answer: content.offer.privacy },
  { question: "Chi paga Team?", answer: content.offer.team },
  ...content.privacy.lifecycle.items.map(item => ({ question: item.title, answer: item.body })),
)

export default content
