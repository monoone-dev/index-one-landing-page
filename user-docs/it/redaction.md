---
title: Oscuramento ed elaborazione nel cloud
description: Cosa IndexOne rimuove dal testo prima che vada a Claude Code, Codex o a un server di IA in rete, come funziona il mascheramento dei nomi.
keywords: oscuramento, elaborazione nel cloud, consenso, mascheramento dei nomi, email, numeri di telefono, numeri di carta, claude code, codex, cosa esce da questo mac
---

Prima che il testo vada a un'IA nel cloud, IndexOne ne rimuove i dati personali e poi li rimette nelle tue note. Nulla va a Claude Code o a Codex finché non consenti una volta l'elaborazione nel cloud, e ogni chiamata è elencata in Analytics.


Per i piani e le quote cloud, vedi [Piani e fatturazione](/docs/plans-and-billing/). I contenuti cloud standard sono archiviati ed elaborati su server leggibili dall'operatore, non cifrati end-to-end. I blocchi locali del Mac non cambiano questo limite. Il mascheramento dei dati tramite schemi non è un'anonimizzazione completa.

## Quando si applica l'oscuramento

L'oscuramento viene eseguito su questo Mac prima che il testo sia inviato a:

- **Claude Code**, tramite il programma `claude` sul tuo Mac, che lo invia ad Anthropic;
- **Codex**, tramite il programma `codex` sul tuo Mac, che lo invia a OpenAI;
- un **Local AI server** a un indirizzo che non è su questo Mac.

Riguarda le trascrizioni, le note, le tue domande, il glossario e il contesto inviato con essi. Le ricerche dei connettori (web search, Jira, Slack, Notion, ClickUp) inviano solo la tua query, oscurata allo stesso modo.

**Ivy on this Mac** e un Local AI server su questo Mac tengono tutto qui, quindi non serve rimuovere nulla. **Ivy on the web** funziona in modo diverso: le tue registrazioni vanno ai server di IndexOne, che producono la trascrizione e la nota. Vedi [Cosa esce dal tuo Mac](/docs/data-flow/).

## Cosa viene rimosso

IndexOne sostituisce questi dati con segnaposto prima che il testo esca:

- indirizzi email;
- numeri di carta e di conto bancario;
- numeri di telefono.

Quando la risposta o la nota torna indietro, IndexOne rimette i valori reali, così le tue note si leggono normalmente.

Date e importi vengono mantenuti, quindi una nota dice ancora quando scade qualcosa e quanto costa.

## Mascheramento dei nomi

Di default, i nomi delle persone **non** vengono rimossi. Il riconoscimento tramite schemi non riesce a trovare i nomi in modo affidabile, quindi senza il mascheramento dei nomi questi lasciano il Mac insieme alla trascrizione.

Per mascherare anche i nomi, apri Settings › Privacy & Security e scegli **Turn on name masking (download model)**. IndexOne scarica una volta un piccolo modello; il download non invia alcun contenuto delle riunioni. Il modello funziona su questo Mac e sostituisce i nomi delle persone, in polacco e inglese, prima che qualsiasi testo esca. Quando è pronto, la pagina mostra **Name masking on**.

![La pagina delle impostazioni Privacy & Security con le sezioni su cosa viene rimosso prima che il testo esca e sull'elaborazione nel cloud](shot:settings-privacy "Cosa viene rimosso prima che il testo esca, mascheramento dei nomi ed elaborazione nel cloud")

### Durante una registrazione

Il modello di mascheramento dei nomi non può funzionare mentre registri. Se durante una registrazione fai una domanda a un'IA nel cloud, IndexOne non invia la domanda e te lo dice. Puoi chiedere di nuovo dopo la registrazione, oppure scegliere **Send without name masking** per quella sola domanda. Una chiamata del genere è contrassegnata come **Names not masked** in Analytics.

## Permesso per l'elaborazione nel cloud

Claude Code e Codex restano disattivati finché non consenti una volta l'elaborazione nel cloud. Scegli **Allow cloud processing** in Settings › Privacy & Security › Cloud processing, oppure nella richiesta che IndexOne mostra la prima volta che serve un'IA nel cloud. La pagina mostra poi **Cloud processing allowed**. Anche per interrogare Ivy on the web serve lo stesso permesso.

Puoi continuare a usare Ivy on this Mac senza alcun cloud.

### Interrompere l'elaborazione nel cloud

IndexOne 3.19 non ha un interruttore per revocare il permesso. Per smettere di inviare testo a un'IA nel cloud, scegli **Ivy on this Mac** in Settings › AI Models › AI in this workspace per ogni workspace che usa Claude Code, Codex o Ivy on the web. Vedi [Modelli di IA](/docs/ai-models/).

Una richiesta già in viaggio potrebbe comunque concludersi.

## Immagini nelle note

IndexOne legge su questo Mac il testo contenuto nelle immagini delle tue note. Quel testo viaggia con la nota come il resto del suo testo ed è oscurato allo stesso modo.

Le immagini stesse restano su questo Mac a meno che tu non attivi **Send note images to the AI model** in Settings › Privacy & Security › Images in notes. È disattivato di default. Quando è attivo, le immagini vanno a Claude Code:

- in Ask, fino a quattro immagini delle note su cui fai la domanda, come copie più piccole senza metadati;
- nelle note di riunione, fino a 36 fotogrammi della registrazione dello schermo della riunione.

Volti, scrittura a mano e qualsiasi altra cosa visibile in un'immagine non si possono mascherare come il testo. Codex e Ivy on this Mac ricevono solo il testo riconosciuto su questo Mac.

## Archiviazione automatica

Quando un'IA nel cloud archivia una nota per te, riceve la tua istruzione, il titolo dell'elemento, fino a tre etichette, il suo mese e tipo, e i nomi delle tue cartelle. Non riceve mai trascrizioni, note complete o audio.

## Vedere cosa è stato inviato

Analytics ha un pannello **What leaves this Mac**. Per gli ultimi 7, 30 o 90 giorni mostra:

- **Cloud calls** e **Tokens sent**;
- quante email, numeri di telefono, carte e nomi sono stati rimossi;
- i token **By model** e **By day**;
- **Recent calls**, con la destinazione, il workspace, il modello, le eventuali immagini inviate e il contrassegno **Names not masked**.

Il pannello registra conteggi, dimensioni e destinazioni, mai il testo che è stato inviato. Vedi [Grafo e analisi](/docs/graph-and-analytics/).
