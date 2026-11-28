---
title: Cosa può fare Ivy
description: Gli strumenti per le riunioni, cosa può raggiungere Ask, i connettori opzionali e conoscenza, memoria, brief programmati e controllo dell'archivio.
keywords: ivy, azioni sulla riunione, menu more, riassumere, menu di ivy, connettori, ricerca web, jira, slack, notion, clickup, calendario, memoria, fatti, riepiloghi programmati, controllo dell'archivio, fonti di conoscenza
---

Ivy lavora in più posti: su una riunione, nell'editor delle note, in Ask e nella sua pagina Ivy. Questa pagina elenca cosa può fare in ciascuno, cosa può raggiungere e cosa richiede prima il tuo consenso. Per le basi, parti da [Conosci Ivy](/docs/ivy/).

## Su una riunione

Il menu **More** di una riunione contiene gli strumenti di Ivy per le riunioni e le azioni sulla riunione:

- **Action items**, **Smart reminders** e **Live context**: pannelli che si aprono accanto alla nota.
- **Re-summarize**: riscrive la nota a partire dalla trascrizione.
- **Choose note template**: il modello predefinito, una struttura integrata o uno dei tuoi modelli da Settings › Notes.
- **Convert to note**: trasforma la riunione in una nota autonoma collegata.
- **New reminder**, **Edit**, **Rename**, **Move…**, **Protect…** e **Link people & projects**.
- **Copy Markdown**, **Save Markdown…**, **Save as PDF**, **Save audio…**, **Save video…** (con una registrazione dello schermo) e **Export master (mic)…** / **Export master (system)…** (con i master ad alta fedeltà conservati).

Il pulsante **Ask Ivy** accanto al menu More fa domande su questa riunione. Vedi [Conosci Ivy](/docs/ivy/#asking-about-one-meeting-or-note).

## Nell'editor delle note

Seleziona del testo e scegli **Ask Ivy** (o premi ⌘J) per diciannove azioni:

| Gruppo | Azione | Cosa fa |
| --- | --- | --- |
| Edit | Refine | Chiarezza, grammatica e scorrevolezza, stesso significato |
| | Fix grammar | Solo ortografia e grammatica |
| | Shorten | Circa metà della lunghezza, ogni fatto conservato |
| | Expand | Da appunti sintetici a testo completo |
| | Simplify | Linguaggio semplice, senza gergo |
| | Change tone | Professional, Casual, Confident, Friendly o Direct |
| | Translate | In un'altra lingua |
| Structure | Bullet points | Da testo continuo a elenco ordinato |
| | Table | Da righe a tabella Markdown |
| | Key points | Un breve riassunto |
| From your Ivy | Enhance context | Aggiunge un brano fondato su riunioni e note |
| | Find related | Note, riunioni e persone corrispondenti |
| | Link entities | Trasforma i nomi noti in `[[wikilinks]]` |
| | Fact-check | Segnala affermazioni in contrasto con le tue note |
| | Ask about this | Chiede a Ivy informazioni sulla selezione |
| Extract | Action items | Trasforma le cose da fare in una checklist |
| | Decisions | Estrae le decisioni prese |
| Create | Draft follow-up | Un'email o un messaggio pronto da inviare |
| | Spin-off note | Una nuova nota collegata a partire dalla selezione |

Puoi anche scrivere un'istruzione tua. Attiva o disattiva le azioni in Settings › Ivy › Note assistant. Vedi [Note ed editor](/docs/notes/#the-ivy-command-menu).

## Cosa può raggiungere Ask

Quando Ivy risponde a una domanda, decide quali dei suoi strumenti usare e basa la risposta su ciò che restituiscono. I suoi strumenti sono su tre livelli, e quali livelli una domanda può usare lo stabilisce l'app, non il giudizio del modello:

| Livello | Cosa può leggere Ivy |
| --- | --- |
| Current meeting | Solo la riunione che si sta registrando |
| Your library | Le tue riunioni, note, documenti, progetti, impegni aperti e le persone e i progetti nel tuo grafo |
| Connectors | I connettori che hai attivato, qui sotto |

La pagina Ask può usarli tutti e tre. Durante una registrazione, Ivy parte dalla riunione in corso e raggiunge la tua libreria e i connettori solo quando la domanda lo richiede.

Ivy può anche preparare una nota per te. Una bozza è solo una proposta: appare come bozza con **Add to note** e **Dismiss**, e nulla viene scritto finché non accetti. Ivy scrive una nota o crea un promemoria da solo solo dove quella superficie lo consente esplicitamente.

## Connettori

I connettori permettono a Ivy di guardare oltre le tue note. Configurali in Settings › Connectors. Sono **disattivati di default**, e ognuno di quelli che fanno uscire dati dal tuo Mac chiede prima un consenso esplicito, una tantum.

| Connettore | Cosa può cercare Ivy | Cosa serve |
| --- | --- | --- |
| Web search | Il web, tramite Brave Search | La tua chiave API di Brave Search |
| Jira | I tuoi ticket Jira | Sito, email e token API |
| Slack | I tuoi messaggi Slack | Un token utente |
| Notion | Le tue pagine e i tuoi database Notion | Un token di integrazione |
| ClickUp | Le tue attività ClickUp aggiornate di recente | ID del workspace e token API |

- Le risposte si basano prima di tutto sulle tue note. I risultati dei connettori vengono aggiunti come fonti extra, con un'etichetta come "via web" o "via Jira".
- Dal tuo Mac esce solo la query di ricerca, mai le tue note o la trascrizione, e viene prima oscurata.
- Chiavi e token sono conservati nel Keychain di macOS.
- Notion e ClickUp sono di sola lettura: IndexOne non crea né modifica mai nulla lì.

Il Calendario di macOS funziona in modo diverso. Quando consenti l'accesso al Calendario, Ivy può controllare il tuo calendario sul tuo Mac, e le riunioni prendono da lì titoli e partecipanti. Nulla di tutto ciò lascia il tuo Mac.

Settings › Connectors collega anche Claude Code e Codex e attiva il server locale che permette ad altre app di IA di leggere le tue riunioni. Vedi [Modelli di IA](/docs/ai-models/) e [MCP](/docs/mcp/).

## La pagina Ivy

Browse › Ivy mostra tutto ciò su cui Ivy può ragionare e il lavoro che fa per te.

![La pagina Ivy con Knowledge sources e le sezioni per le connessioni, il grafo, la memoria, i riepiloghi e il controllo dell'archivio](shot:ivy "Browse › Ivy")

### Knowledge sources

In cima alla pagina trovi il conteggio di riunioni, documenti e note che Ivy può leggere, e un link ad Ask. Scegli una cartella, poi usa **Add document** (file Markdown o di testo) o **Add note** per dare a Ivy più materiale. **Connections** mostra come persone e progetti sono collegati nella tua libreria, e **Full Ivy graph** disegna tutto come un'unica mappa; vedi [Grafo, persone e analisi](/docs/graph-and-analytics/).

### Cosa sa Ivy di te

Con **Cross-meeting memory** attiva (Settings › Ivy), Ivy conserva brevi fatti su di te che impara nelle varie riunioni, come il tuo modo di lavorare e di cosa ti occupi, così le sue risposte arrivano con il contesto. Ogni fatto è elencato con il luogo in cui Ivy l'ha appreso e **Forget**; **Forget all** cancella tutto. I fatti sono archiviati sul tuo Mac e rispettano le cartelle bloccate. Puoi anche importare ricordi esportati da un altro assistente. Se disattivi la memoria, non viene conservato nulla di nuovo.

La memoria conserva anche **observations** utili, come decisioni e impegni, accanto alle citazioni delle riunioni da cui provengono. Esaminale, e correggine o chiudine una quando le cose cambiano. Dai alle persone degli **aliases** e delle relazioni, così Ivy sa che due nomi sono una sola persona. I riepiloghi possono essere aggiornati quando cambiano le loro fonti, e le tue note restano separate dal testo che Ivy genera. Ciò che vedi viene sempre controllato rispetto alla fonte attuale e alle tue impostazioni sulla privacy. Sul web, uno Space ha la stessa memoria personale con le sue prove di origine.

### Scheduled briefs

Un brief è un riepilogo periodico delle tue riunioni recenti, delle azioni aperte e di ciò che IndexOne sa, proposto alla tua revisione. Dagli un **Name**, un **Day** (Daily o un giorno della settimana), un **Time**, quanto indietro guardare con **Look back** (da 1 a 90 giorni) e un **Focus** facoltativo, poi scegli **Schedule brief**. Ogni programmazione può essere messa in pausa, ripresa o eliminata.

Un brief completato aspetta finché non lo salvi con **Save as note** o lo scarti con **Dismiss**. I brief leggono solo contenuti non bloccati.

### Vault audit

**Audit now** controlla le tue note alla ricerca di cinque tipi di problemi: contraddizioni, note obsolete, link rotti, menzioni senza link e note orfane. Ogni risultato attende la tua revisione:

- **Explain (AI)** chiede all'IA del workspace perché è importante. Le IA nel cloud vedono solo testo oscurato.
- **Accept** applica la correzione suggerita. **Dismiss** nasconde il risultato.

Nulla cambia finché non accetti. Per eseguire il controllo ogni settimana sul tuo Mac, attiva **Weekly vault audit** in Settings › Ivy.
