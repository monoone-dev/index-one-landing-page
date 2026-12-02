---
title: Importazione ed esportazione
description: Porta le note da Notion, Obsidian, Apple Notes o Markdown, importa trascrizioni e video, sposta cartelle sul web ed esporta in Markdown o PDF.
keywords: importazione, trascrizione, video, mp4, mov, teams, zoom, google meet, vtt, srt, notion, obsidian, apple notes, markdown, backup, ripristino, indexone sul web, indexone.tar, esportazione, pdf, migrazione
---

Settings › Imports porta le note da altre app e sposta le cartelle tra il tuo Mac e IndexOne sul web. Una riunione può anche uscire dall'app come Markdown o PDF.

![Settings › Imports con la sezione IndexOne on the web e la sezione Import from another app, con Notion selezionato](shot:settings-imports "Settings › Imports")

## Importare da un'altra app

Ogni importazione da un'altra app avviene sul tuo Mac. Non viene caricato nulla. Scegli una fonte a sinistra:

| Fonte | Cosa fare |
| --- | --- |
| Notion | In Notion usa Settings › Workspace › General › Export all workspace content, formato **Markdown & CSV**, con **Create folders for subpages** attivo. Poi scegli **Choose export .zip…** per l'archivio che Notion ti invia per email, oppure **Choose unpacked folder…**. |
| Obsidian | Scegli la cartella del vault. I `[[wikilinks]]` e il front matter sono già nel formato usato da IndexOne, quindi nulla viene riscritto. Le impostazioni `.obsidian` e `.trash` vengono ignorate. |
| Apple Notes | Scegli **Read my Notes**. Notes non ha un'esportazione, quindi IndexOne interroga direttamente l'app. macOS chiede il tuo permesso la prima volta. |
| Markdown files | Scegli una qualsiasi cartella di file `.md`. Ogni file `.md` al suo interno, sottocartelle comprese, diventa una nota. Arrivano anche le immagini PNG e WebP a cui le note rimandano. |
| Meeting transcript | Vedi sotto. |
| IndexOne backup | Ripristina un backup creato in Settings › Backups. Vedi sotto. |

### Controlla prima di importare

Ogni importazione viene pianificata prima che venga scritto qualsiasi dato. **What this will do** mostra quante nuove note verranno create, quante sono **already here — will update** e gli allegati che porta con sé. Scegli dove vanno le note sotto **Import into** e attiva **Mirror the source tree** per mantenere l'annidamento originale delle cartelle. Poi scegli **Import** (per un backup, **Restore**).

Ripetere un'importazione non duplica nulla: le note già importate vengono aggiornate. Se interrompi un'importazione, quanto importato fino a quel momento viene conservato, e rilanciandola si recupera il resto. IndexOne non scrive in una cartella bloccata: sbloccala prima.

Le note importate sono note normali: archiviate in una cartella, ricercabili, collegabili e parte di ciò che Ivy può leggere.

### Importare la trascrizione di una riunione

Se hai una trascrizione ma non la registrazione, IndexOne può trasformarla in una riunione. Legge le trascrizioni esportate da Teams, Zoom o Google Meet, i file di sottotitoli (`.vtt` o `.srt`) e il testo semplice.

1. In Settings › Imports, scegli l'importazione di trascrizioni e seleziona il file.
2. Inserisci la data della riunione. Se manca, IndexOne mostra un errore sotto il campo.
3. Scegli una cartella, oppure lascia la riunione senza archiviazione.

IndexOne apre la nuova riunione con i suoi orari e gli interlocutori, poi scrive la nota.

### Ripristinare un backup di IndexOne

Scegli la cartella `index-one.backup` (viene usato il backup più recente al suo interno) oppure una delle cartelle con data al suo interno.

- Un backup creato con **Restorable in IndexOne** attivo ricostruisce spazi, progetti, cartelle, note e riunioni esattamente com'erano. Le cartelle già esistenti con lo stesso nome vengono riutilizzate, quindi nulla viene duplicato.
- Qualsiasi altro backup riporta le note in una nuova cartella **Restored from backup**, con note di riunione e trascrizioni in una cartella **Meetings** e le immagini ricollegate, così nulla di ciò che hai già viene sovrascritto.

È anche il modo per spostare On this Mac su un nuovo Mac. Vedi [Install and update](/docs/install-and-updates/#moving-to-a-new-mac) e [Backups](/docs/backups/).

## Importare un video

Sul Mac e sul web, un video MP4 o MOV diventa una nota con trascrizione, riepilogo e screenshot presi lungo il video. Seleziona uno screenshot per portare il lettore a quel momento.

- **Sul Mac**, trascina il video sull'elenco delle riunioni. In On this Mac, IndexOne elabora il video sul tuo Mac. Per ogni video scegli se Claude Code o Codex possono guardarne le immagini. IndexOne legge i fotogrammi in due passaggi, ignora i sottotitoli impressi nell'immagine e inserisce fino a 45 screenshot nella nota.
- **Sul web**, usa il pulsante di importazione, trascina il file oppure importalo in una nota aperta. Il video viene caricato nel tuo spazio ed elaborato sui server di IndexOne. Un riquadro di elaborazione mostra l'importazione in ogni schermata finché non è completata.

Con il plugin [Study notes](/docs/plugins/) attivo, un video può diventare anche una nota di studio con capitoli, domande di ripasso e diagrammi.

## IndexOne sul web

La sezione **IndexOne on the web** sposta le cartelle tra il tuo Mac e app.index-one.io.

### Copiare su IndexOne sul web

1. Scegli **Export for the web…** e seleziona le cartelle da copiare.
2. Scegli **Save file…**. IndexOne le salva in un unico file `.indexone.tar`. Tutto resta anche sul tuo Mac.
3. Su app.index-one.io apri Settings › Imports, scegli **Import from IndexOne desktop** e seleziona il file.

Il file contiene le tue note, con la loro cronologia, e le tue riunioni con la trascrizione e la nota IA. Gli audio e le registrazioni dello schermo restano sul tuo Mac, e le attività, i progetti e la memoria di Ivy non sono inclusi.

### Importare da IndexOne sul web

1. Scarica un'esportazione da app.index-one.io.
2. In Settings › Imports, scegli **Choose file…** sotto **Import from IndexOne on the web** e aprilo.
3. IndexOne controlla l'intero file e mostra cosa contiene ogni spazio e quanto ne hai già. Per ogni spazio, scegli una nuova cartella o una già esistente.
4. Ogni spazio diventa una cartella sul tuo Mac. Gli elementi che hai già importato vengono saltati.

L'importazione porta note, riunioni con la loro trascrizione e nota IA, e documenti caricati. L'audio arriva se il web lo conserva ancora. IndexOne rifiuta un file danneggiato o alterato prima di scrivere qualsiasi cosa, e una cartella bloccata non può ricevere un'importazione.

## Esportare una riunione o le tue note

Una riunione può uscire da IndexOne da sola. Nel menu **More** della riunione:

- **Copy Markdown** copia la nota negli appunti.
- **Save Markdown…** la salva come file `.md`.
- **Save as PDF** la salva come PDF.

Per esportare tutte le tue note in una volta, crea un backup: scrive note, note di riunione e trascrizioni come semplici file `.md` in una cartella a tua scelta. Vedi [Backups](/docs/backups/).
