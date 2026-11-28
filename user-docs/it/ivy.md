---
title: Conosci Ivy
description: Ivy è l'assistente IA di IndexOne. Fagli domande su riunioni e note, vedi le fonti di ogni risposta e usalo durante una registrazione.
keywords: ivy, ask ivy, assistente, domande, fonti, cronologia delle conversazioni, note fissate, ambito, spazi, modello, qwen, finestra di contesto, live, durante le riunioni, frase di attivazione, suggerimenti proattivi
---

Ivy è l'assistente IA di IndexOne. Scrive le note delle tue riunioni, risponde alle domande su tutto ciò che hai registrato e scritto e lavora dentro l'editor delle note. Ogni risposta si basa sulle tue riunioni e sulle tue note e mostra da dove viene.

![Ask Ivy con una risposta, le sue Sources e la cronologia delle conversazioni a destra](shot:ask "Ask Ivy: la risposta, le sue fonti e le tue conversazioni precedenti affiancate")

## Quale IA esegue Ivy

Ogni luogo (On this Mac, Personal o un'organizzazione) ha un'unica impostazione per l'IA in Settings › AI Models, usata per le note, Ask, la traduzione e tutto il resto che Ivy fa lì:

- **Ivy on this Mac**: un modello che gira sul tuo Mac. Nulla ne esce. È l'impostazione predefinita.
- **Ivy on the web**: per Personal e le organizzazioni, Ivy gira sul server di IndexOne.
- **Claude Code** o **Codex**: il tuo strumento di IA nel cloud. Il testo viene oscurato sul tuo Mac prima di uscire.
- **Local AI server**: un modello che gestisci tu, per esempio in Ollama o LM Studio.

Settings › AI Models mostra esattamente quale modello scrive le note e le risposte, per esempio "Notes and answers: Qwen3 4B Instruct 2507 · Q4_K_M · 32K context": il modello, la sua quantizzazione e quanto testo riesce a leggere in una volta. Se Ivy on this Mac non è ancora stato scaricato, o il tuo Mac non ha abbastanza memoria per usarlo, IndexOne te lo dice e propone un'altra scelta. Vedi [Modelli di IA](/docs/ai-models/) e [Local AI server](/docs/local-ai-server/).

## Ask Ivy

**Ask Ivy** nella barra a sinistra apre una chat a pagina intera su tutta la tua libreria. Chiedi di decisioni, responsabili, azioni successive o qualsiasi altra cosa nelle tue riunioni e note.

- **Risponde un'IA.** Il campo del messaggio avverte che le risposte vengono da un sistema di IA, quindi controlla con le fonti tutto ciò che è importante.
- **Sources.** Sotto ogni risposta, **Sources** elenca le riunioni e le note usate, con le relative date. Fai clic su una per aprirla.
- **Cronologia.** Le tue conversazioni sono elencate accanto alla chat, dalla più recente, con **New chat** e un campo di ricerca. Trascina il bordo della cronologia per ridimensionarla; la larghezza viene ricordata su questo Mac.
- **Ambito.** Usa **Sources** nel campo della domanda (**Scope to a note or meeting…**) per fissare una nota o una riunione, così Ivy risponde solo in base a quella.
- **Spazi.** Dove puoi aprire più spazi, scegli **All workspaces** oppure un solo spazio. Quando Ivy legge contenuti di Personal o di un'organizzazione, ogni risposta indica da quale spazio proviene.

Ask legge solo ciò che puoi aprire. I contenuti di una cartella bloccata restano fuori dalle risposte finché non la sblocchi.

### Quando una nota fissata è vuota

Se tutte le note che hai fissato sono vuote, Ivy cerca nelle altre note come per una domanda normale, con le stesse cartelle bloccate e la stessa scelta di cartella. Se non trova nulla, dice che la nota fissata è vuota. Se fai la domanda da una nota condivisa che è vuota o non è più disponibile per te, Ivy lo dice invece di rispondere in base alle tue note.

### Fare domande su una riunione o una nota

Una riunione ha il suo pulsante **Ask Ivy**. Risponde su quella riunione e su tutto ciò che è collegato, con le fonti, e suggerisce domande come "What did we decide?" o "Draft a follow-up message". **Add to note** inserisce una risposta direttamente nella nota della riunione. Una nota ha **Ask about this note** allo stesso modo.

### Fare domande in un'organizzazione

In Personal e nelle organizzazioni, Ask cerca negli spazi che puoi aprire e le conversazioni vengono salvate, così puoi riprenderle. Con Ivy on the web, Ivy gira nel cloud e prima chiede il tuo permesso per l'elaborazione nel cloud. Mentre IndexOne sta ancora preparando un'organizzazione su questo Mac, Ask lo dice e mostra l'avanzamento. Vedi [Organizzazioni](/docs/organizations/).

## Ivy mentre registri

Ivy continua a lavorare durante una registrazione:

- **Chiedi durante la riunione.** Il pulsante **Ask Ivy** nella schermata Record fa domande sulla riunione finora e su tutto ciò che è collegato. Una risposta può essere aggiunta alla tua nota.
- **Due alla volta.** Per tenere aggiornata la trascrizione, durante una registrazione Ivy gestisce al massimo due richieste. Se ne fai una terza, ti chiede di riprovare tra un momento.
- **Lavori in pausa.** Alcune elaborazioni sul dispositivo, come il mascheramento dei nomi, si mettono in pausa mentre registri, così la trascrizione resta veloce. Se una domanda a un'IA nel cloud ne avesse bisogno, Ivy si ferma prima di inviare qualsiasi cosa e propone **Send without name masking** per quella sola domanda, oppure **Ask after the recording**. Nulla viene inviato senza mascheramento senza una tua scelta.

Settings › Ivy › Live during meetings ha altre due opzioni:

- **In-meeting voice assistant**: Ivy ascolta la tua frase di attivazione e risponde in diretta a domande fondate sui tuoi contenuti, con le fonti. È disattivato di default e funziona solo con Ivy on this Mac; nulla lascia il tuo Mac.
- **Proactive Ivy hints**: mentre registri, Ivy mostra una scheda di richiamo che puoi chiudere quando la conversazione tocca una riunione passata, un impegno aperto o un fatto noto. Funziona interamente sul tuo Mac e mostra al massimo una scheda ogni due minuti.

La trascrizione in diretta segna anche le possibili domande dell'altra parte, così puoi rispondere prima che il momento passi.

## Ivy nelle tue note

Seleziona del testo in una nota e **Ask Ivy** (⌘J) offre diciannove azioni, da Refine a Draft follow-up. Vedi [Note ed editor](/docs/notes/#the-ivy-command-menu).

## Altro su Ivy

- [Cosa può fare Ivy](/docs/ivy-tools/): gli strumenti per le riunioni, i connettori, la memoria, i riepiloghi e il controllo dell'archivio.
- [Skill di Ivy](/docs/ivy-skills/): dai forma al modo in cui Ivy scrive le note e risponde.
- [Ricevute](/docs/receipts/): come le affermazioni delle note rimandano alla registrazione.
- [Oscuramento](/docs/redaction/): cosa viene rimosso prima che il testo lasci il tuo Mac.
