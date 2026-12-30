---
title: Importazioni ed esportazione
description: Importa note da Notion, Obsidian, Apple Notes o Markdown, aggiungi registrazioni e trascrizioni e salva o sposta copie del tuo lavoro.
keywords: importa, esporta, notion, obsidian, apple notes, markdown, trascrizione, vtt, srt, video, registrazione, backup, ripristino, copia, archivio per il web, pdf
---

Puoi importare note, trascrizioni e registrazioni, salvare il lavoro come file e spostarlo tra il Mac e il tuo account.

## Importare note da un’altra app

Questi passaggi valgono per l’app per Mac.

1. Apri Impostazioni › Importa dati.
2. Sotto **Fonte**, scegli Notion, Obsidian, Apple Notes o File Markdown.
3. Scegli **Scegli e analizza**. IndexOne mostra cosa è nuovo e cosa aggiornerà.
4. Scegli la cartella di destinazione.
5. Avvia l’importazione. Se la interrompi a metà, le note già importate restano.

![Le impostazioni di importazione con il selettore della fonte e il pulsante di analisi](shot:settings-imports "Impostazioni › Importa dati")

Cosa sapere su ogni fonte:

- **Notion**: prima esporta da Notion l’intero workspace come **Markdown & CSV**, con le cartelle per le sottopagine. I database vengono saltati.
- **Obsidian**: scegli la cartella del tuo vault. IndexOne non ne modifica i file.
- **Apple Notes**: macOS ti chiede di consentire l’accesso.
- **File Markdown**: vengono letti tutti i file `.md` della cartella e delle sottocartelle, con le immagini PNG e WebP collegate.

Un’importazione è una copia fatta una sola volta. Le modifiche successive nell’altra app non vengono riportate. Una cartella bloccata non può ricevere un’importazione finché non la sblocchi.

## Importare una trascrizione o una registrazione

- **Trascrizione**: scegli Crea › **Importa una trascrizione** e seleziona un file `.vtt`, `.srt`, `.docx` o `.txt`. Controlla titolo, data e interlocutori prima di salvare.
- **Registrazione**: scegli Crea › **Carica una registrazione** e seleziona un file MP4, MOV o M4V, uno alla volta. IndexOne ne ricava una riunione, e puoi aggiungere screenshot dal video.

> [!IMPORTANT]
> In un account, audio e video di una registrazione importata vengono conservati sui server di IndexOne. Prima confermi di avere il diritto di usare la registrazione.

## Salvare una copia del lavoro

1. Sul Mac, apri Impostazioni › Copie ed esportazione.
2. Scegli un formato: **Markdown + struttura**, **Solo Markdown** o **Archivio per il web**.
3. Scegli **Salva una copia**.

La copia esclude il cestino, le attività, i materiali di altre persone e le cartelle protette. Per conservare copie che puoi ripristinare, vedi [Backup](/docs/backups/).

Per ripristinarne una, apri Impostazioni › Importa dati e scegli **Backup di IndexOne** come fonte.

## Esportare una riunione o una nota

In una riunione, scegli ⋯ › **Esporta** e seleziona cosa salvare. Secondo la riunione puoi scegliere Markdown, PDF, audio o video con audio.

Per una nota nel tuo account, apri ⋯ › Altro › **Salva Markdown…**.

I file esportati sono fuori dalla protezione dell’app, compresi eventuali blocchi che hai impostato.

## Spostare il lavoro dal Mac al tuo account

1. In Impostazioni › Copie ed esportazione, scegli **Archivio per il web** e poi **Salva una copia**.
2. Seleziona le cartelle e scegli **Salva file…**.
3. Nel tuo account sul web, apri Impostazioni › Importa dati, scegli **Archive from the Mac** come fonte e seleziona il file.

L’archivio contiene le note con la loro cronologia e le riunioni con trascrizione e nota di Ivy. Non contiene audio, registrazioni dello schermo, attività, progetti né la memoria di Ivy. Le cartelle bloccate e le riunioni senza trascrizione restano sul Mac.

## Spostare il lavoro dal web al Mac

1. Sul web, passa al luogo che vuoi copiare e apri Impostazioni › Copie ed esportazione. Sotto **Esportazione dal server**, scegli **Prepare** e poi **Scarica**. Solo proprietari e amministratori possono scaricare un’organizzazione.
2. Sul Mac, apri Impostazioni › Importa dati e scegli **Archivio dal web** come fonte.
3. Scegli **Scegli e analizza** e seleziona una cartella.

Ogni spazio diventa una cartella. Gli elementi già importati vengono saltati. L’audio viene incluso se il web lo ha ancora.

## Pagine correlate

- [Spazio di archiviazione](/docs/storage/)
- [Cosa lascia il tuo Mac](/docs/data-flow/)
