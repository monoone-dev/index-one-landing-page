---
title: Note ed editor
description: Scrivi note autonome e note di riunione nell'editor Markdown di IndexOne, aggiungi file, usa la barra di formattazione e i tag e modifica con Ivy.
keywords: note, editor, markdown, nota autonoma, nota di riunione, file, allegati, barra di formattazione, barra degli strumenti, dock, menu di ivy, ask ivy, tag, link, blocco, anteprima, wikilinks
---

Ogni riunione ha una nota, e puoi scrivere anche note tue. Entrambe usano lo stesso editor Markdown, stanno nelle stesse cartelle e vengono lette da Ivy allo stesso modo. Questa pagina riguarda la scrittura e la modifica; come Ivy scrive la nota della riunione è spiegato in [Registrazione e trascrizione](/docs/recording/).

![L'editor delle note con il menu dei comandi di Ivy aperto su un brano selezionato](shot:notes-editor-ivy-menu "Seleziona del testo e Ask Ivy offre le sue azioni")

## Note di riunione

Quando una registrazione viene elaborata, Ivy scrive una nota strutturata a partire dalla trascrizione: un riassunto, le decisioni, le azioni da fare e le citazioni più rilevanti. La nota di una riunione sta accanto alla sua trascrizione e, se c'è, alla sua registrazione.

- **Scrivere durante la riunione.** Tutto ciò che scrivi nella nota mentre registri dà forma al riassunto. In Settings › Notes › Your typed notes, **Enhance** (consigliato) usa i tuoi appunti come scaletta e li completa dalla trascrizione; **Append** li mantiene parola per parola alla fine.
- **Modelli.** Settings › Notes imposta la struttura predefinita e puoi aggiungere modelli tuoi. Per una singola riunione, scegli **Choose note template** nel suo menu More.
- **Riscrittura.** **Re-summarize** nel menu More riscrive la nota a partire dalla trascrizione. Sul Mac, il pannello della nota mostra l'avanzamento mentre lavora e mantiene leggibile la nota attuale. Se fallisce, vedi perché e puoi riprovare.
- **Affermazioni non supportate.** Con **Flag potentially unsupported claims** attivo in Settings › Notes, IndexOne controlla la nota rispetto alla trascrizione dopo averla scritta e segna le righe che potrebbero meritare un secondo sguardo. Funziona sul tuo Mac. Un segnalino è un invito a controllare, non una prova in un senso o nell'altro.
- **Convert to note.** **Convert to note** nel menu More trasforma una riunione in una nota autonoma collegata.

## Note autonome

Crea una nota con **New note** (⌘T), **Quick note** nella barra laterale, o da una cartella. Browse › Notes le elenca, e **All notes** mostra tutto ciò che puoi aprire nel luogo attuale. Una nota che scrivi diventa parte di ciò che Ivy può leggere, accanto alle tue registrazioni.

### File nelle note

Una nota può contenere qualsiasi file: immagini, PDF, registrazioni, documenti. Usa **Add file**, incolla con ⌘V o trascina un file sulla nota. Le immagini e i link ai file stanno nel testo, con anteprime per immagini, PDF, audio, video e testo. Una nota contiene fino a 100 file da un massimo di 2 GB ciascuno.

## Scrivere

L'editor scrive Markdown e lo mostra formattato mentre scrivi.

- **Blocchi.** Digita `/` per i blocchi: titoli, elenchi, checklist, citazioni, blocchi di codice, tabelle, divisori, callout, immagini e **Link to note**.
- **Incollare.** Il testo formattato che incolli, comprese tabelle e immagini, viene trasformato in Markdown.
- **Tab** rientra gli elementi dell'elenco e si sposta tra le celle di una tabella.
- **Write / Preview.** Passa dalla modifica a un'anteprima di sola lettura.
- **Link.** I `[[wikilinks]]` collegano note, riunioni e persone. I link web si aprono nel tuo browser; la finestra di IndexOne resta su IndexOne.
- **Lock.** **Lock** nel menu More di una nota la rende di sola lettura ("Locked — read-only") finché non la disattivi. È una cosa diversa dal blocco di una cartella; vedi [Blocco app](/docs/app-lock/).
- **Front matter.** Qualsiasi front matter YAML già presente in una nota viene mantenuto così com'è.

### La barra di formattazione

La barra di formattazione ha un menu **Headings** (da Heading 1 a Heading 6), grassetto, corsivo, barrato, codice in linea, link e wikilink, elenchi puntati, numerati e di attività, citazione, blocco di codice, aumenta e riduci il rientro e un modello per una nuova sezione. **Ask Ivy** è all'estrema destra.

Scegli dove si trova in Settings › Appearance › Formatting toolbar:

- **Top bar**: sempre fissata sopra la nota.
- **Dock**: una barra mobile in fondo alla finestra.

## Il menu dei comandi di Ivy

Seleziona del testo in qualsiasi nota e accanto compare un pulsante **Ask Ivy**. Fai clic su di esso, oppure premi ⌘J. Il menu ha diciannove azioni in cinque gruppi:

| Gruppo | Azioni |
| --- | --- |
| Edit | Refine, Fix grammar, Shorten, Expand, Simplify, Change tone, Translate |
| Structure | Bullet points, Table, Key points |
| From your Ivy | Enhance context, Find related, Link entities, Fact-check, Ask about this |
| Extract | Action items, Decisions |
| Create | Draft follow-up, Spin-off note |

Oppure scrivi ciò che vuoi in **Ask Ivy to edit…** e premi Invio per eseguirlo come istruzione tua. Ivy mostra prima il risultato; puoi sceglierlo con **Accept**, **Insert** o scartarlo con **Discard**. Le azioni "From your Ivy" usano le tue riunioni e note, nello stesso modo di [Ask Ivy](/docs/ivy/).

Le azioni vengono eseguite sull'IA scelta per il workspace in Settings › AI Models. Quando quell'IA è nel cloud, i dettagli sensibili vengono rimossi prima che il testo lasci il tuo Mac. Per nascondere le azioni che non usi, apri Settings › Ivy › Note assistant e disattiva singole azioni o interi gruppi; restano disponibili dalla casella dei comandi. Maggiori dettagli su ogni azione in [Cosa può fare Ivy](/docs/ivy-tools/).

## Tag

Aggiungi dei tag a una riunione con **+ Add tag**. L'elenco Meetings si può filtrare per tag, e l'elenco delle note mostra una colonna Tags. I tag che aggiungi sono tenuti separati da quelli che suggerisce IndexOne. Sono inclusi nei backup e nel server MCP locale. I tag delle riunioni in una cartella bloccata restano nascosti finché non la sblocchi.

## Note in un'organizzazione

In uno spazio dell'organizzazione, le note provengono dal tuo account IndexOne e si aprono allo stesso modo. Se hai solo accesso in visualizzazione, l'editor lo dice. Se qualcun altro ha modificato una nota mentre la stavi modificando, IndexOne mantiene il tuo testo e ti lascia scegliere **Load the organization's version** o **Keep my version**. Una nota scritta offline viene salvata sul tuo Mac e inviata quando torni online. Vedi [Organizzazioni](/docs/organizations/).

## Portare le note con te

Il menu More di una riunione ha **Copy Markdown**, **Save Markdown…** e **Save as PDF**. Vedi [Importazione ed esportazione](/docs/imports-and-export/).
