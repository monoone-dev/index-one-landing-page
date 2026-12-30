import type { SiteContent } from './types'

const content: SiteContent = {
  meta: {
    home: {
      title: 'IndexOne — private KI-Meeting-Notizen auf deinem Mac',
      description: 'Nimm auf deinem Mac ohne Bot auf, transkribiere auf deinem Mac, frag Ivy und prüf Notizen direkt an der Aufnahme. Um die anderen Teilnehmenden aufzunehmen, aktiviere die Systemaudio-Erfassung und erteile die macOS-Berechtigung. Auf dem Mac kostenlos; deine Cloud-Spaces öffnen sich in jedem Browser.',
    },
    features: {
      breadcrumb: 'Funktionen',
      title: 'Funktionen — Meeting-Transkription, Ivy und Notizen am Mac',
      description: 'Zwei-Spur-Transkription auf dem Mac (bei aktivierter Systemaudio-Erfassung und erteilter macOS-Berechtigung), Ivy im Call, Fragen über alle Meetings, Belege, Projekte, Plugins, lokale KI-Server und Markdown-Export.',
    },
    privacy: {
      breadcrumb: 'Datenschutz',
      title: 'Datenschutz bei IndexOne — lokale KI, was den Mac verlässt',
      description: 'Transkription und KI auf dem Gerät, verschlüsselte Notizen und Transkripte, Ordnersperren per Touch ID und Schwärzungs-Firewall. Sieh, was jede KI-Wahl wann sendet.',
    },
    pricing: {
      breadcrumb: 'Preise',
      title: 'IndexOne-Preise — Free, Personal und Team',
      description: 'IndexOne ist auf dem Mac kostenlos. Cloud-Pläne: Personal 49 PLN im Monat, Team 75 PLN netto pro Platz, beide mit Cloud-Transkription innerhalb der Limits. Cloud-Pläne gibt es in der Web-App zu kaufen.',
    },
    changelog: {
      breadcrumb: 'Änderungen',
      title: 'IndexOne-Changelog — Versionshinweise der Mac-App',
      description: 'Versionshinweise zu jeder IndexOne-Version für den Mac, die neueste zuerst: Neues für Ivy, Organisationen und Datenschutz, Korrekturen und Downloads.',
    },
    meetingBot: {
      breadcrumb: "Meeting-Bot",
      title: "IndexOne Meeting-Bot — Informationen für Meeting-Teilnehmende",
      description: "Ein Meeting, an dem du teilnimmst, wird vom IndexOne-Bot aufgezeichnet. Wer verantwortlich ist, was und wozu aufgezeichnet wird, wie lange es gespeichert wird und wie du deine Rechte nutzt.",
    },
    ogImageAlt: 'IndexOne — private KI-Meeting-Notizen auf deinem Mac',
  },
  common: {
    skipToContent: 'Zum Inhalt springen',
    homeAria: 'IndexOne – Startseite',
    primaryNav: 'Hauptnavigation',
    footerNav: 'Fußzeile',
    language: 'Sprache',
  },
  nav: {
    features: 'Funktionen',
    privacy: 'Datenschutz',
    pricing: 'Preise',
    faq: 'FAQ',
    docs: 'Doku',
    github: 'GitHub',
    changelog: 'Änderungen',
    download: 'Download',
    login: 'Anmelden',
  },
  theme: {
    label: 'Design',
    modesGroup: 'Modus',
    modes: { light: 'Hell', dark: 'Dunkel', system: 'System' },
  },
  hero: {
    githubAria: 'IndexOne auf GitHub',
    title: 'Meeting-Notizen zum Zurückspulen.',
    sub: 'IndexOne nimmt auf, transkribiert und schreibt die Notizen auf deinem Mac, ohne dass ein Bot am Call teilnimmt.',
    download: 'Für Mac laden – kostenlos',
    note: 'Apple Silicon (M1 oder neuer) · macOS 13.4+ · auf dem Mac kein Konto nötig',
  },
  home: {
    demo: {
      label: 'IndexOne-Demo',
      alt: 'Ein Call wird mit Live-Untertiteln aufgenommen, Ivy beantwortet eine Frage, dann öffnet sich eine fertige Notiz, in der eine Zeile zur möglichen Quelle im Transkript führt.',
      steps: ['Aufnehmen', 'Ivy fragen', 'Notiz lesen', 'Quelle prüfen'],
    },
    motion: { pause: 'Pausieren', play: 'Abspielen', replay: 'Erneut abspielen' },
    receipts: {
      title: 'Wann haben wir das gesagt?',
      sub: 'Wähle eine Zeile aus dieser Beispielnotiz und sieh, aus welcher Stelle der Aufnahme sie stammen könnte.',
      written: 'In der Notiz',
      possible: 'Mögliche Quelle',
      timeline: 'Beispielaufnahme, 47 Minuten',
      me: 'Ich',
      others: 'Andere',
      rows: [
        {
          claim: 'Atlas geht am 30. Mai in die GA.',
          said: 'Dann halten wir das als Entscheidung fest. Atlas geht am 30. Mai in die GA.',
        },
        {
          claim: 'Redesign auf Onboarding, Suche und Notizdetail gekürzt.',
          said: 'Zum Redesign: Ich möchte den Umfang kürzen. Onboarding, Suche und die Detailansicht der Notiz. Alles andere muss warten.',
        },
        {
          claim: 'Zwei Design-Partner für das Pilotprojekt der Sales Engine.',
          said: 'Für das Pilotprojekt der Sales Engine haben wir zwei Design-Partner in der Pipeline.',
        },
      ],
      open: {
        claim: 'Preisänderungen werden auf Q3 verschoben.',
        said: 'Keine passende Stelle gefunden. Prüfe diesen Punkt in der Aufnahme.',
      },
      link: 'So funktionieren Belege',
    },
    ivy: {
      title: 'Frag, während der Call noch läuft.',
      body: 'Einen Namen oder ein Datum verpasst? Frag Ivy. Die Aufnahme läuft weiter, und die Antwort nennt die Meetings und Notizen, aus denen sie stammt.',
      question: 'Was haben wir zum mobilen Redesign beschlossen?',
      answer: 'Das Redesign auf die drei wichtigsten Abläufe begrenzen: Onboarding, Suche und Notizdetail.',
      sources: 'Quellen',
      meetings: ['Kundengespräch – Acme Corp', 'Q2-Roadmap-Planung'],
      link: 'Was Ivy kann',
    },
    privacy: {
      title: 'Entscheide, wo deine Meetings liegen.',
      optional: 'Optional',
      local: {
        title: 'Auf diesem Mac',
        points: [
          'Transkription und Ivy auf diesem Mac können ohne Netzwerk laufen, sobald die Modelle heruntergeladen sind.',
          'Notizen, Transkripte und der Suchindex werden verschlüsselt gespeichert.',
          'Gesperrte Ordner öffnen sich nur per Touch ID oder mit deinem Mac-Passwort.',
        ],
      },
      cloud: {
        title: 'In der Cloud',
        points: [
          'Der Space „Persönlich“ und Organisations-Spaces öffnen sich in jedem Browser.',
          'Die Server von IndexOne laufen in der EU (AWS, Schweden).',
          'Ivy in der Cloud sendet den für eine Aufgabe nötigen Text an Anthropic, das ihn außerhalb des EWR verarbeiten kann.',
        ],
      },
      note: 'Claude Code und Codex bleiben aus, bis du einmal zustimmst, und E-Mail-Adressen, kartenähnliche Nummern, Telefonnummern und Kontonummern werden entfernt, bevor etwas an sie geht.',
      more: 'Zum Datenschutzmodell',
    },
    pricing: { title: 'Starte kostenlos auf deinem Mac.' },
    schema: [
      'Ivy während eines Meetings fragen',
      'Transkription von Calls auf dem Mac',
      'Belege, die auf die wahrscheinliche Stelle in der Aufnahme verweisen',
      'Verschlüsselte Bibliothek auf dem Mac',
      'Mit Touch ID gesperrte Ordner',
      'Markdown-Export und lokaler MCP-Server',
    ],
  },
  privacy: {
    hosting: {
      title: 'Server und Datenbank',
      body: 'Die Server und die Datenbank von IndexOne betreiben wir in der Europäischen Union (AWS, Schweden). Im Standardmodus von Ivy in der Cloud geht der für die Aufgabe nötige Text an Anthropic, das ihn außerhalb des EWR verarbeiten kann. Für Lernnotizen und für Fragen zu Bildern gehen auch ausgewählte Bilder oder Videoframes dorthin. Details stehen in der Datenschutzerklärung.',
      policyLink: 'Datenschutzerklärung (auf Englisch)',
    },
    lifecycle: {
      "title": "Datenlebenszyklus · Cloud-Pläne",
      "items": [
        {
          "title": "Wie lange bleiben Daten gespeichert?",
          "body": "Cloud-Audio bleibt standardmäßig 30 Tage gespeichert; bei Free sind 7, 14 oder 30 Tage wählbar, bei Personal und Team auch 90. Notizen, Transkripte und gewöhnliche Dateien bleiben innerhalb des Speicherlimits, bis ihr Eigentümer sie löscht."
        },
        {
          "title": "Was passiert bei einem Downgrade?",
          "body": "Eine Kündigung wirkt zum Ende des bezahlten Zeitraums. Lesen, Exportieren und Löschen bleiben mit Zugriffsberechtigung verfügbar."
        },
        {
          "title": "Wer behält Organisationsdaten, wenn ich gehe?",
          "body": "Organisationsinhalte bleiben bei der Organisation. Nach Austritt oder Entzug des Zugriffs kannst du sie nicht mehr lesen oder exportieren."
        }
      ]
    },
    title: 'Was verlässt deinen Mac?',
    leadHtml: 'Im Space „Auf diesem Mac“ können Transkription, Suche und Ivy auf diesem Mac <b>ganz ohne Netzwerk</b> laufen, sobald die Sprachmodelle heruntergeladen sind. Das Wenige, was IndexOne von sich aus sendet, enthält keine Meeting-Inhalte, und jedes davon ist unten aufgeführt. Wenn du Claude Code oder Codex wählst, stehen Zustimmung und eine Schwärzungs-Firewall vor diesem Datenabfluss.',
    requirement: 'Die IndexOne-App für macOS braucht einen Mac mit Apple Silicon (M1 oder neuer).',
    cards: {
      'offline': {
        title: 'Deine Meetings bleiben auf dem Gerät',
        body: 'Mit Ivy auf diesem Mac und einmal geladenen Modellen berühren dein Audio und deine Transkripte nie ein Netzwerk. Das Reasoning passiert auf deinem Mac.',
      },
      'at-rest': {
        title: 'Zwei Verschlüsselungsebenen im Ruhezustand',
        body: 'Notizen, Transkripte und der Suchindex sind mit SQLCipher verschlüsselt. Darüber versiegelt eine <b>AES-256-GCM</b>-Sperre pro Ordner auch Audio, Video und Dateien, mit Inhaltsschlüsseln, umhüllt von einem Hauptschlüssel, den nur <b>Touch ID</b> oder dein Mac-Passwort freigibt.',
      },
      'gated': {
        title: 'Jeder Lesezugriff wird geprüft',
        body: 'Ein versiegelter, gesperrter Ordner gibt nichts preis – weder in der App noch in Suche, Graph, MCP oder sogar im Audiopfad. Gesperrte Meetings erscheinen einfach als <b>Locked</b>.',
      },
      'seals': {
        title: 'Siegel prüfen, bevor sie löschen',
        body: 'IndexOne weist nach, dass sich der Chiffretext wieder entschlüsseln lässt, <b>bevor</b> es den Klartext überhaupt leert – Inhalte gehen nie verloren, und das Sperren ist vollständig umkehrbar.',
      },
      'screen-share': {
        title: 'Merkt, wenn du deinen Bildschirm teilst',
        body: 'Ein Wächter kann versiegelte Ordner automatisch wieder sperren und den zwischengespeicherten Schlüssel löschen, sobald Bildschirmfreigabe erkannt wird – so landen keine privaten Notizen auf einem geteilten Bildschirm.',
      },
      'firewall': {
        title: 'Schwärzungs-Firewall',
        body: 'Falls du dich je für eine Cloud-Zusammenfassung entscheidest, werden E-Mail-Adressen, Telefon-, Karten- und Kontonummern vorher entfernt, und nichts wird gesendet, bis du <b>einmal zugestimmt</b> hast. Namen von Personen werden nicht entfernt: Nutz für ein Meeting, bei dem Namen auf deinem Mac bleiben müssen, Ivy auf diesem Mac.',
      },
      'update-check': {
        title: 'Was IndexOne sendet, ohne dass du darum bittest',
        body: 'Beim Start fragt IndexOne bei GitHub nach, ob es eine neuere Version gibt; die Anfrage nennt die Version, die du nutzt, und sonst nichts. Solange die Update-Prüfung an ist (standardmäßig der Fall) oder wenn auf diesem Mac schon einmal ein Konto angemeldet war, fragt es außerdem beim Start und jede Stunde beim IndexOne-Server nach, ob deine Version noch unterstützt wird, ohne Inhalte. Einmal am Tag sendet es eine kleine Nutzungsmeldung: eine zufällige Installations-ID, die App- und macOS-Version, die Prozessorarchitektur sowie Sprache und Region des Systems, keine Meetings, Notizen, Aufnahmen oder Namen. Sie wird ohne dein Konto gesendet. Beim ersten Transkribieren lädt es zwei kleine Sprachmodelle von Hugging Face herunter, für die Spracherkennung und die Sprechertrennung. Die Update-Prüfung schaltest du unter <b>Einstellungen › Updates › Mehr</b> ab, die Nutzungsmeldung unter <b>Einstellungen › Problem melden</b>. Ohne Update-Prüfung entfällt auch die Versionsabfrage, außer auf diesem Mac war schon einmal ein Konto angemeldet. Es sind die einzigen Dinge auf dieser Seite, die passieren, ohne dass du darum bittest, und genau deshalb stehen sie hier.',
      },
    },
    tableCaption: 'Wo jeder KI-Anbieter läuft und ob Meeting-Text deinen Mac verlässt',
    tableHeaders: ['Ivy / Anbieter', 'Wo es läuft', 'Verlässt Meeting-Text deinen Mac?'],
    providers: {
      'on-device': { name: 'Ivy auf diesem Mac', note: 'Bielik / Qwen', where: 'Vollständig lokal' },
      'ivy-web': { name: 'Ivy im Web', note: 'Persönlich und Organisationen', where: 'IndexOne-Cloud, mit Anthropic-Claude-Modellen', leaves: 'Ja – der Space selbst liegt im Web' },
      'claude-code': { name: 'Claude Code', where: 'Lokale CLI → Cloud' },
      'codex': { name: 'Codex', note: 'die CLI von OpenAI, ohne Tools ausgeführt', where: 'Lokale CLI → Cloud' },
      'local-server': { name: 'Lokaler KI-Server', note: 'Ollama, LM Studio, oMLX und andere', where: 'Dein Mac oder dein Netzwerk', leaves: 'Nicht mit einem Server auf diesem Mac. An einen Server anderswo im Netzwerk erst, wenn du seine Adresse bestätigst; E-Mail-Adressen, Karten-, Telefon- und Kontonummern werden vorher entfernt, Namen nicht' },
    },
    leavesYes: 'Nur nach Zustimmung; mit Schwärzungs-Firewall',
    leavesNo: 'Nein',
    shotAlt: 'Die Seite „Schutz“ in den Einstellungen von IndexOne: die App-Sperre, wann sie wieder sperrt, und die Ordner, die du schützen kannst',
    footnote: 'IndexOne sagt dir in klarer Sprache, was genau deinen Mac verlässt – und jeder Cloud-KI-Aufruf von deinem Mac wird protokolliert und dir angezeigt. Jeder Space hat genau eine KI-Auswahl: Ivy auf diesem Mac, Ivy im Web, Claude Code, Codex oder dein eigener lokaler KI-Server. Im Space „Auf diesem Mac“ bleiben Meetings auf deinem Mac, solange du nicht Claude Code, Codex oder einen lokalen KI-Server an anderer Stelle in deinem Netzwerk wählst.',
  },
  features: {
    title: 'Vom Call zur Notiz, die du prüfen kannst.',
    lead: 'Was IndexOne während eines Meetings tut, danach und mit allem, was du seither aufgenommen und geschrieben hast.',
    items: {
      'workspaces': {
        title: 'Spaces und Ordner, so abgelegt, wie du willst',
        body: 'Gib jedem Kunden oder Projekt einen eigenen Space und leg darin Ordner an. Meetings, Notizen und Projekte liegen zusammen, und alles ohne Ordner wartet im <b>Eingang</b>.',
        points: [
          'Zieh ein Element zum Ablegen oder nutz das Menü „Verschieben“',
          'Beschreib die gewünschte Ordnung, und Ivy bereitet einen Plan vor; verschoben wird erst, wenn du bestätigst, und du kannst es rückgängig machen',
          'Schütze einen Space oder Ordner mit Touch ID oder deinem Mac-Passwort',
          'Auf dem Mac behält der Papierkorb gelöschte Elemente 30 Tage lang oder für den von dir gewählten Zeitraum, bis zu 90 Tage',
        ],
        alt: 'Ein Ordner in IndexOne mit seinen Meetings und Notizen, neben der Seitenleiste mit dem Eingang und der Liste der Spaces',
      },
      'dashboards': {
        title: 'Eine Seite für ein Thema',
        body: 'Ein Projekt führt Aufnahmen, Notizen und Dokumente zu einem Thema zusammen, ohne sie aus ihren Ordnern zu verschieben. Projekte gibt es in der Mac-App, im Space „Auf diesem Mac“.',
        points: [
          'Füg Personen, in Meetings gemachte Zusagen und Erinnerungen als Blöcke hinzu, die sich selbst füllen',
          'Halte eine Frage an Ivy auf der Seite fest, mit Antwort und Datum; aktualisiere sie, wann du willst',
          'Frag Ivy zu den Quellen des Projekts',
        ],
        alt: 'Eine Projektseite in IndexOne: eine Frage an Ivy mit Antwort, eine Liste von Zusagen, ein Meeting und ein Dokument',
      },
      'imports': {
        title: 'Bring deine vorhandenen Notizen mit',
        body: 'Einstellungen › Daten importieren liest einen <b>Notion-Export</b>, einen <b>Obsidian-Vault</b>, <b>Apple Notes</b> oder einen Ordner mit <b>Markdown-Dateien</b> auf deinem Mac. IndexOne scannt die Quelle zuerst und zeigt, was neu ist und was es aktualisieren würde.',
        points: [
          'Importiere ein Transkript aus einer anderen App: VTT, SRT, DOCX oder TXT',
          'Lade eine MP4-, MOV- oder M4V-Aufnahme und erhalte daraus ein Meeting',
          'Stell ein IndexOne-Backup auf demselben Weg wieder her',
        ],
        alt: 'Die Importseite in den Einstellungen von IndexOne, mit Notion als Quelle und der Schaltfläche, die einen Export scannt',
      },
      'ivy': {
        title: 'Frag Ivy während des Meetings',
        body: 'Tipp während der Aufnahme eine Frage. Ivy antwortet aus dem Gespräch und aus dem, was du früher aufgenommen und geschrieben hast, und listet die verwendeten Meetings auf. Die Aufnahme läuft weiter.',
        points: [
          'Füg die Antwort mit einem Klick zu deiner Notiz hinzu',
          'Schalt eine Warnung ein für den Fall, dass etwas Gesagtes deinen Notizen widerspricht',
          'Ivy auf diesem Mac nutzt Qwen- oder Bielik-Modelle, die du einmal herunterlädst; Fragen und Antworten bleiben auf deinem Mac',
          'Auch ein Sprachassistent mit Aktivierungswort ist dabei, standardmäßig aus',
        ],
        alt: 'Ivy beantwortet während einer Aufnahme eine Frage, mit den zwei Meetings, aus denen die Antwort stammt',
      },
      'ask': {
        title: 'Frag über Monate an Meetings hinweg',
        body: 'Frag zu allem in einem Space oder wähl die Meetings, Notizen, Dokumente oder das Projekt, das Ivy lesen soll. Jede Antwort listet ihre Quellen auf, damit du sie öffnen und prüfen kannst.',
        points: [
          'Gesperrte Ordner bleiben aus den Antworten heraus, bis du sie entsperrst',
          'Kehr im Verlauf zu früheren Unterhaltungen zurück',
          'Mach aus einer Antwort eine Erinnerung oder eine Aufgabe',
          'Nutz Ivy auf diesem Mac, Ivy im Web, Claude Code, Codex oder deinen eigenen lokalen KI-Server',
        ],
        alt: 'Eine Antwort von Ivy zu einem Projekt, darunter die vier Quellen, aus denen sie stammt',
      },
      'transcription': {
        title: 'Auf dem Mac aufnehmen und transkribieren',
        body: 'Erlaube in macOS den Zugriff auf das Systemaudio, dann nimmt IndexOne dein Mikrofon und die anderen Teilnehmenden als zwei Spuren auf. Im Space „Auf diesem Mac“ transkribiert Whisper beide auf deinem Mac und kennzeichnet sie als „Ich“ und „Andere“.',
        points: [
          'Live-Untertitel, eigene Notizen und Lesezeichen während der Aufnahme',
          'Eine kleine Aufnahmeleiste über jeder App (⌘⇧R)',
          'Whisper-Modelle für verschiedene Macs, bis large-v3',
          'Auch den Bildschirm aufnehmen, mit dem kostenlosen Plugin „Bildschirmaufnahme“ (macOS 14 oder neuer)',
        ],
        alt: 'Eine Meeting-Seite mit Player und Zusammenfassung links und dem Transkript rechts, gekennzeichnet als „Ich“ und „Andere“',
      },
      'memory': {
        title: 'Personen und Projekte, für dich verknüpft',
        body: 'IndexOne erkennt die Personen und Projekte in deinen Meetings und verknüpft sie auf einer Karte. Öffne eine Person, um ihre offenen Zusagen und die Meetings zu sehen, in denen sie vorkommt.',
        points: [
          'Akzeptiere, bearbeite oder lehne ab, was Ivy sich auf diesem Mac merken möchte',
          'Erinnerungen und regelmäßige Briefs aus deinen letzten Meetings',
          'Eine Prüfung, die nach Widersprüchen und veralteten Notizen sucht',
          'Gesperrte Ordner erscheinen nicht auf der Karte',
        ],
        alt: 'Die Karte der Meetings, Notizen, Dokumente und Personen in IndexOne, mit Linien zwischen den zusammengehörigen',
      },
      'receipts': {
        title: 'Eine Zeile an der Aufnahme prüfen',
        body: 'Bei Meetings im Space „Auf diesem Mac“ ordnet IndexOne Zeilen der Notiz der Stelle zu, aus der sie am wahrscheinlichsten stammen. Wähl im ⋯-Menü des Meetings <b>Details, Tags und Sprachen</b> und dann einen Beleg: Der Player springt zu dieser Stelle, und das Transkript hebt die Passage hervor.',
        points: [
          'Jeder Beleg zeigt die Aussage, wer sie gesagt hat, und den Zeitpunkt',
          'Ein Beleg zeigt die wahrscheinliche Quelle; er beweist die Aussage nicht',
          'Zeilen ohne Treffer bekommen keinen Beleg, so weißt du, was du selbst prüfen musst',
        ],
        alt: 'Die Karte „Belege“ unter einer Meeting-Notiz: drei Aussagen, jeweils mit Sprecherkennzeichnung und Zeitpunkt in der Aufnahme',
      },
      'markdown': {
        title: 'Deine Notizen als Markdown-Dateien',
        body: 'Sichere ein Meeting als Markdown oder PDF oder kopiere deine gesamte Bibliothek aus dem Space „Auf diesem Mac“ in einen Ordner mit <code>.md</code>-Dateien, die sich in jedem Texteditor öffnen lassen.',
        points: [
          'Ein schreibgeschützter MCP-Server auf deinem Mac lässt Claude, Codex, Cursor und andere Apps deine Notizen durchsuchen; er ist aus, bis du ihn startest',
          'Der Space „Persönlich“ und Organisations-Spaces haben einen Remote-MCP-Server, erreichbar mit einem Token, das du widerrufen kannst',
          'Exportiere Ton oder Video eines Meetings als Datei',
        ],
        alt: 'Eine Meeting-Notiz in IndexOne mit Zusammenfassung, Entscheidungen und Aufgaben',
      },
      'notes': {
        title: 'Ein Ort für deine übrigen Notizen',
        body: 'Schreib in denselben Spaces, in denen deine Meetings liegen. Markiere Text und drück <b>⌘J</b>, dann kann Ivy ihn kürzen, verfeinern oder übersetzen, Fakten prüfen oder deiner eigenen Anweisung folgen. Du siehst das Ergebnis, bevor etwas ersetzt wird.',
        points: [
          'Verknüpfe Notizen mit [[ und sieh, was zurückverweist',
          'Vorlagen und Stile für die Notizen, die Ivy aus Meetings schreibt',
          'Skills, die ändern, wie Ivy schreibt: von IndexOne, eigene oder aus der Community',
          'Das Plugin „Lernnotizen“ macht aus einer aufgenommenen Vorlesung eine Notiz mit Kapiteln und Fragen',
        ],
        alt: 'Eine im Editor geöffnete Notiz mit markierter Passage und Ivys Menü: Kürzen, Verfeinern, Übersetzen und Mehr',
      },
    },
  },
  offer: {
    web: "Web-App öffnen",
    trialTitle: "Jeden Monat kostenlos",
    trial: "Jedes kostenlose Konto erhält pro Kalendermonat (UTC) 200.000 Ivy-Einheiten und 2 Stunden Cloud-Transkription, ohne Karte. Lokale Mac-Funktionen haben kein Planlimit.",
    meterTitle: "Cloud-Transkription in bezahlten Plänen",
    meter: "Personal und Team enthalten Cloud-Transkription. Bei intensiver Nutzung können neue Aufnahmen in eine langsamere Warteschlange kommen. Limits und Fair-Use-Regeln stehen in den Nutzungsbedingungen. Die lokale Transkription auf deinem Mac unterliegt keinen Kontingenten deines Tarifs.",
    fairUse: "Personal und Team enthalten Cloud-Transkription. Bei intensiver Nutzung können neue Aufnahmen in eine langsamere Warteschlange kommen. Limits und Fair-Use-Regeln stehen in den Nutzungsbedingungen. Die lokale Transkription auf deinem Mac unterliegt keinen Kontingenten deines Tarifs.",
    fairUseLink: "Nutzungsbedingungen lesen (auf Englisch)",
    privacyTitle: "Lokal und Cloud",
    privacy: "Lokale Mac-Verarbeitung bleibt auf dem Mac. Standard-Cloud speichert und verarbeitet Inhalte auf für den Betreiber lesbaren Servern, ohne Ende-zu-Ende-Verschlüsselung. Mustermaskierung ist keine vollständige Anonymisierung. Ein Plan gewährt keinen Zugriff auf private Bereiche.",
    detailsTitle: "Details zu den Plänen",
    details: "Das Free-Kontingent erneuert sich zu Beginn jedes Kalendermonats (UTC). Die Kontingente von Personal und Team erneuern sich zu Beginn jedes Abrechnungszeitraums. Aufnahmen, die nicht mehr in das verbleibende Schnellkontingent passen, können in die langsamere Spar-Warteschlange kommen. Passt eine Aufnahme nicht in das verbleibende Sparkontingent, nimmt der Dienst sie nicht zur Transkription an. Du kannst sie nach der Erneuerung des Kontingents erneut einreichen. Wie gezählt wird und wie groß die Kontingente sind, steht in den Nutzungsbedingungen. Die Standard-Cloud des Kontos ist nicht Ende-zu-Ende-verschlüsselt: Der Betreiber kann gespeicherte und verarbeitete Inhalte lesen. Musterbasiertes Maskieren ist keine vollständige Anonymisierung. Lokale Verarbeitung auf deinem Mac bleibt auf deinem Mac. Bezahlte Pläne geben nie Zugriff auf private Bereiche.",
    more: "Mehr zur Abrechnung",
    after: "Free umfasst einfache Notizen, Bearbeitung, normale Suche, Synchronisierung, Lesen und Export innerhalb von 1 GB sowie das monatliche Cloud-Kontingent. Bezahlte Pläne bieten mehr Cloud-KI, Transkription und Speicher.",
    team: "Personal und jede Organisation haben eigene Abos und Guthaben. Team: 2,25 Mio. interaktive Ivy-Einheiten und 250.000 Automationseinheiten pro Platz; Automationen teilen einen Pool. Den Speicher teilt sich die Organisation. Plätze ändern keine Zugriffsrechte. Bis zu 2 kostenlose Organisationen mit je 5 Mitgliedern teilen den Kontospeicher des Gründers.",
    lifecycle: "Cloud-Audio: standardmäßig 30 Tage; Free 7/14/30, bezahlt auch 90. Cloud-Papierkorb: 30 Tage, die App zeigt die verbleibenden Tage. Kündigung löscht keine Inhalte; bezahlte Rechte bis Periodenende. Audio vor Ablauf exportieren.",
    docs: "Pläne und Abrechnung",
    comparison: "Pläne vergleichen",
    feature: "Planfunktion",
    local: "Lokale Mac-Werkzeuge",
    basics: "Cloud-Notizen und Sync im Browser",
    ivy: "Cloud-Ivy-Einheiten / Monat",
    asr: "Cloud-Transkription",
    asrBasic: "{hours} / Monat",
    asrPaid: "{hours} schnell, danach Spar-Warteschlange (Fair Use)",
    hours: { one: "{count} Stunde", other: "{count} Stunden" },
    days: { one: "{count} Tag", other: "{count} Tage" },
    screen: "Cloud-Bildschirmaufnahmen",
    retention: "Aufbewahrung von Cloud-Audio",
    storage: "Cloud-Speicher",
    gb: "GB",
    meetBot: "Google-Meet-Bot",
    included: "Enthalten",
    notIncluded: "Nicht enthalten",
    seat: "pro Platz",
    unit: "Ivy-Einheiten sind ein Verarbeitungsbudget, keine rohen Modelltoken oder garantierte Antwortzahl. GB = eine Milliarde Bytes.",
  },
  pricing: {
    title: "Kostenlos starten. Bei Bedarf mehr Platz.",
    lead: "Lokale Mac-Werkzeuge sind kostenlos. Wähle einen Cloud-Plan, wenn du mehr brauchst.",
    recommended: "Empfohlen",
    currencyLabel: "Währung",
    note: "Personal enthält die MwSt. Team ab {seats} Plätzen: insgesamt {total} netto pro Monat. Steuern und Endpreis siehst du vor dem Kauf in der Web-App.",
    billing: "Abgerechnet wird in PLN ({personal} Personal, {team} netto pro Platz Team); Preise in EUR und USD sind Näherungswerte.",
    compareLink: "Alle Details vergleichen",
    peek: { benefit: "Mehr Cloud-Transkription", link: "Personal-Plan ansehen" },
    plans: {
      free: {
        name: "Free",
        audience: "Deine ersten Meeting-Notizen.",
        period: "pro Monat",
        points: [
          "Lokale Mac-Werkzeuge",
          "Cloud-Notizen und Sync",
          "{asr} Cloud-Transkription pro Monat",
          "{ivy} Ivy-Einheiten pro Monat",
          "{storage} GB Cloud-Speicher",
        ],
        cta: "Kostenlos laden",
        trust: "Keine Karte nötig",
      },
      personal: {
        name: "Personal",
        audience: "Mehr Platz für deine Arbeit.",
        period: "pro Monat, inkl. MwSt.",
        points: [
          "Alles aus Free",
          "{asr} schnelle Cloud-Transkription, danach eine Spar-Warteschlange (Fair Use)",
          "{ivy} Ivy-Einheiten pro Monat",
          "{storage} GB Cloud-Speicher",
          "Cloud-Bildschirmaufnahmen",
        ],
        cta: "Personal wählen",
        trust: "Jederzeit kündbar",
      },
      team: {
        name: "Team",
        audience: "Ein gemeinsamer Ort für dein Team.",
        period: "netto pro Platz und Monat, ab {seats} Plätzen",
        points: [
          "Gemeinsame Notizen und Arbeitsbereich",
          "{asr} schnelle Transkription pro Platz, danach eine Spar-Warteschlange (Fair Use)",
          "{ivy} Ivy-Einheiten pro Platz und Monat",
          "{storage} GB Cloud-Speicher pro Platz",
          "Cloud-Bildschirmaufnahmen",
          "Google-Meet-Bot",
        ],
        cta: "Team wählen",
        trust: "Plan in der Web-App verwalten",
      },
    },
  },
  faq: {
    title: 'Was zuerst gefragt wird.',
    leadHtml: 'Hier kurze Antworten; die <a href="/de/docs/">Dokumentation</a> hat die Details.',
    items: [
      {
        question: 'Was ist in Free enthalten?',
        answer: 'Auf dem Mac alles: Aufnahme, Transkription, Notizen, Ivy auf diesem Mac und Exporte, ohne Konto und ohne Planlimit. Ein kostenloses Konto bringt Cloud-Notizen, Bearbeitung, Suche, Sync, Lesen und Export im Browser innerhalb von 1 GB, dazu ein monatliches Kontingent an Ivy-Einheiten und Cloud-Transkription. Bezahlte Pläne bieten mehr Cloud-Transkription, mehr Ivy-Einheiten und mehr Speicher. Bei intensiver Nutzung können neue Aufnahmen in eine langsamere Warteschlange kommen; Limits und Fair-Use-Regeln stehen in den Nutzungsbedingungen.',
      },
      {
        question: 'Geht mein Audio in die Cloud?',
        answer: 'Nicht im Space „Auf diesem Mac“: Dort läuft die Transkription mit Whisper auf deinem Mac, und dein Audio bleibt auf dem Mac. Text kann das Gerät verlassen: geschwärzt zu Claude Code oder Codex, nachdem du zugestimmt hast, oder ohne E-Mail-Adressen, Karten-, Telefon- und Kontonummern zu einem lokalen KI-Server in deinem Netzwerk, nachdem du seine Adresse bestätigt hast. Bilder und Videoframes verlassen den Mac nur, wenn du es erlaubst: Bilder aus Notizen können zu Claude Code gehen, die Bilder eines importierten Videos zu Claude Code oder Codex. Der Space „Persönlich“ und Organisations-Spaces liegen bei IndexOne im Web, ihre Aufnahmen werden also dort gespeichert; für Lernnotizen und Fragen zu Bildern sendet Ivy im Web auch ausgewählte Bilder oder Videoframes an ihren KI-Modellanbieter.',
      },
      {
        question: 'Was ist Ivy?',
        answer: 'Ivy ist die KI in IndexOne. Frag sie während eines Meetings, ohne die Aufnahme zu stoppen, oder danach über alles, was du aufgenommen und geschrieben hast. Jede Antwort nennt die Meetings und Notizen, aus denen sie stammt. Jeder Space wählt eine KI: Ivy auf diesem Mac, Ivy im Web für den Space „Persönlich“ und für Organisationen, deinen eigenen lokalen KI-Server oder, nach ausdrücklicher Zustimmung, Claude Code oder Codex.',
      },
      {
        question: 'Brauche ich eine Internetverbindung?',
        answer: 'Einmal, um die Sprachmodelle zu laden. Danach funktionieren Aufnahme, Transkription, Suche und Ivy auf diesem Mac offline. Der Space „Persönlich“ und Organisations-Spaces öffnen sich offline aus ihrer verschlüsselten Kopie und senden deine Änderungen, sobald du wieder online bist. Ivy im Web, Claude Code, Codex und Connectors brauchen eine Verbindung.',
      },
      {
        question: 'Brauche ich Claude Code?',
        answer: 'Nein. Jeder Space hat genau eine KI-Auswahl: Ivy auf diesem Mac, Ivy im Web (Space „Persönlich“ und Organisationen), Claude Code, Codex oder dein eigener lokaler KI-Server wie Ollama, LM Studio, oMLX oder llama.cpp.',
      },
      {
        question: 'Welche Sprachen werden unterstützt?',
        answer: 'Whisper transkribiert viele Sprachen. Für KI auf dem Gerät kannst du mehrsprachige Qwen3-Modelle oder die polnischsprachigen Bielik-Modelle wählen. Das Plugin Languages schreibt jede Notiz in der Sprache deiner Wahl, kann eine zweite Sprache hinzufügen, übersetzt Meetings nachträglich und führt ein Glossar für Namen und Begriffe.',
      },
      {
        question: 'Warum fragt macOS nach „Bildschirm- und Systemaudioaufnahme“?',
        answer: 'Über diese Berechtigung lässt macOS eine App den Ton anderer Apps hören – also die anderen Personen im Call. IndexOne speichert nur ihren Ton, es sei denn, du schaltest das Plugin Screen recording ein und wählst Voice + screen.',
      },
      {
        question: 'Funktioniert es mit Kopfhörern und auf Intel-Macs?',
        answer: 'Kopfhörer ja: Bei aktivierter Systemaudio-Erfassung und erteilter macOS-Berechtigung wird der Ton der Gegenseite vom System abgegriffen, nicht von deinen Lautsprechern. Intel-Macs nein: Die Mac-App braucht Apple Silicon (M1 oder neuer). Auf jedem anderen Computer nutzt du IndexOne im Browser.',
      },
      {
        question: 'Gibt es eine App für iPhone oder Windows?',
        answer: 'Eine iPhone-App kommt bald in den App Store. Unter Windows, Linux oder auf einem Intel-Mac öffnest du IndexOne im Browser unter app.index-one.io; dort gemachte Aufnahmen werden in der Cloud transkribiert und zählen zu deinem Plan.',
      },
      {
        question: 'Wie lösche ich mein Konto?',
        answer: 'Melde dich bei IndexOne im Web an, öffne Einstellungen › Konto und wähle Konto löschen. Damit werden dein IndexOne-Konto und dein Space „Persönlich“ mit allem darin endgültig gelöscht. Was du im Space „Auf diesem Mac“ aufbewahrst, bleibt auf deinem Mac. Wenn du dich nicht anmelden kannst, schreib an die Support-Adresse unten auf dieser Seite.',
      },
      {
        question: 'Ist IndexOne Open Source?',
        answer: 'Nein. Die App ist kostenlos zum Herunterladen und Nutzen, aber ihr Quellcode ist nicht öffentlich. Die Versionen 2.8.0 und älter wurden ursprünglich unter der GNU AGPL-3.0 veröffentlicht, solange ihr Quellcode öffentlich war.',
      },
    ],
  },
  changelog: {
    title: 'Neu in IndexOne',
    lead: 'Jede Version der macOS-App, die neueste zuerst. Lade die aktuelle Version oder sieh dir alle Builds und Prüfsummen auf GitHub an.',
    download: 'Neueste Version laden',
    github: 'Alle Versionen auf GitHub',
    latest: 'Aktuell',
    englishNote: 'Die Versionshinweise erscheinen auf Englisch.',
    versions: 'Versionen',
    filterLabel: 'Versionen anzeigen',
    filters: { all: 'Alle', features: 'Neuerungen', fixes: 'Fehlerbehebungen' },
    kinds: { major: 'Hauptversion', minor: 'Neuerungen', patch: 'Fehlerbehebungen' },
    count: { one: '{count} Version', other: '{count} Versionen' },
    showOlder: 'Ältere Versionen anzeigen',
    empty: 'Keine Versionen dieser Art.',
  },
  meetingBot: {
    title: "Der IndexOne-Bot zeichnet dein Meeting auf.",
    lead: "Du bist hier, weil der IndexOne-Notizbot einem Google-Meet-Anruf beigetreten ist, an dem du teilnimmst. Diese Seite erklärt, wer das Meeting aufzeichnet, was mit der Aufnahme passiert und was du dagegen tun kannst.",
    noticeLabel: "Die Nachricht, die der Bot im Meeting-Chat postet",
    noticeNote: "Der Bot postet diese Nachricht auf Englisch, sobald er in den Anruf gelassen wird. Bevor sie gepostet ist, nimmt er nichts auf.",
    cards: {
      bot: { title: "Was der Bot ist", body: "Ein Notizbot, der Google Meet als Teilnehmer beitritt und deshalb in der Liste der Personen im Anruf erscheint. Sein Name ist der, den die Organisation gewählt hat, die ihn geschickt hat, meist ihr eigener Name, gefolgt von „· IndexOne“, zum Beispiel „Northwind · IndexOne“." },
      controller: { title: "Wer für deine Daten verantwortlich ist", body: "Die Organisation, die den Bot geschickt hat, also die in seinem Namen. Sie ist Verantwortliche für deine personenbezogenen Daten: Sie entscheidet, das Meeting aufzuzeichnen, zu welchem Zweck und was danach mit der Aufnahme geschieht." },
      processor: { title: "Was IndexOne tut", body: "IndexOne ist Auftragsverarbeiter. Es zeichnet das Meeting im Auftrag dieser Organisation auf, transkribiert und speichert es, und zwar nur nach ihren Weisungen. Der Anbieter von IndexOne ist in der IndexOne-Datenschutzerklärung genannt." },
      recorded: { title: "Was aufgezeichnet wird", body: "Der Ton des Meetings und ein daraus erstelltes schriftliches Transkript. Alles, was du sagst, während der Bot im Anruf ist, landet in der Aufnahme und im Transkript." },
      purpose: { title: "Wozu", body: "Damit die Organisation Notizen und Zusammenfassungen ihres Meetings hat. Die Aufnahme liegt im IndexOne-Arbeitsbereich dieser Organisation, wo die Personen sie öffnen können, denen sie es erlaubt." },
      storage: { title: "Wie lange es gespeichert wird", body: "Wie lange die Aufnahme in ihrem Arbeitsbereich bleibt, entscheidet die Organisation. Wie lange IndexOne Daten speichert, steht in der IndexOne-Datenschutzerklärung." },
    },
    policyLink: "IndexOne-Datenschutzerklärung (auf Englisch)",
    rights: {
      title: "Du kannst widersprechen, deine Daten einsehen und ihre Löschung verlangen.",
      lead: "Diese Rechte gibt dir die DSGVO. Mach sie zuerst bei der Organisation geltend, die den Bot geschickt hat, denn sie entscheidet über die Aufnahme.",
      items: {
        object: { title: "Widerspruch", body: "Du kannst der Aufzeichnung widersprechen. Bitte während des Anrufs den Host, den Bot zu entfernen, oder verlasse den Anruf. Teile der Organisation danach mit, dass du der Nutzung der Aufnahme widersprichst." },
        access: { title: "Auskunft", body: "Du kannst die Organisation fragen, ob sie eine Aufnahme oder ein Transkript mit dir hat, und eine Kopie verlangen." },
        erasure: { title: "Löschung", body: "Du kannst die Organisation bitten, die Aufnahme oder die Teile des Transkripts zu löschen, die dich betreffen." },
        complaint: { title: "Beschwerde", body: "Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel in dem EU-Land, in dem du lebst oder arbeitest. In Polen ist das der Präsident des Amtes für den Schutz personenbezogener Daten (UODO)." },
      },
    },
    steps: {
      title: "So nutzt du deine Rechte",
      items: [
        { title: "Während des Meetings", body: "Bitte den Host, den Bot zu entfernen, oder verlasse den Anruf. Du musst keinen Grund nennen." },
        { title: "Nach dem Meeting", body: "Schreib der Person, die das Meeting organisiert hat, oder der Organisation aus dem Namen des Bots. Sie ist dafür zuständig, deine Anfrage zu beantworten." },
        { title: "Wenn du sie nicht erreichst", body: "Schreib IndexOne über die Kontaktdaten in der IndexOne-Datenschutzerklärung und nenne das Meeting. IndexOne leitet deine Anfrage an die Organisation weiter." },
      ],
    },
    note: "Diese Seite beschreibt den IndexOne-Bot allgemein. Die Organisation, die ihn geschickt hat, hat vielleicht eigene Datenschutzhinweise mit mehr Details; frag sie danach.",
  },
  cta: {
    title: 'Probier es bei deinem nächsten Call aus.',
    compare: 'Pläne vergleichen',
    brew: 'Lieber mit Homebrew?',
    brewCopy: 'Befehl kopieren',
    signup: 'Kostenloses Konto erstellen',
    legacyHtml: 'Du nutzt Version 2.8.0 oder älter? Deren Update-Prüfung erreicht uns nicht mehr. Lade einmal die <a href="{download}">neueste Version</a> herunter und zieh sie in den Ordner „Programme“, um die alte Kopie zu ersetzen; deine Bibliothek, Aufnahmen und Einstellungen bleiben, wo sie sind. Ab 2.9.0 findet die App neue Versionen von selbst.',
  },
  footer: {
    product: 'Produkt',
    resources: 'Ressourcen',
    legalHtml: '© {year} <a href="{authors}">MonoOne</a> · Text <a href="{license}">CC BY 4.0</a>',
    legalNav: 'Rechtliche Hinweise',
    terms: 'Nutzungsbedingungen (EN)',
    privacyPolicy: 'Datenschutzerklärung (EN)',
    withdrawal: 'Widerrufsrecht (EN)',
    dpa: 'Auftragsverarbeitungsvertrag (EN)',
    meetingBot: 'Meeting-Bot: Hinweise für Teilnehmende',
    contact: 'Kontakt zu MonoOne',
    support: 'IndexOne-Support',
    community: 'Fragen und Antworten',
  },
}

// The FAQ ends with the offer details shown on the pricing page.
content.faq.items.push(
  { question: content.offer.trialTitle, answer: content.offer.trial },
  { question: content.offer.meterTitle, answer: content.offer.meter },
  { question: content.offer.privacyTitle, answer: content.offer.privacy },
  { question: "Wer bezahlt Team?", answer: content.offer.team },
  ...content.privacy.lifecycle.items.map(item => ({ question: item.title, answer: item.body })),
)

export default content
