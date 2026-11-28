---
title: Grafo, persone e analisi
description: Le persone e i progetti che IndexOne trova nelle tue riunioni, il grafo completo di Ivy e Analytics, con il registro di tutto ciò che ha lasciato il tuo Mac.
keywords: grafo, grafo della conoscenza, persone, progetti, entità, scheda persona, impegni, fatti, registro delle decisioni, grafo completo di ivy, analytics, statistiche, filoni di argomenti, riepilogo settimanale, cosa lascia questo mac, chiamate cloud, token
---

Mentre registri e scrivi, IndexOne riconosce le persone e i progetti di cui parli e li collega in un grafo, sul tuo Mac. Browse › Graph e Browse › People ti permettono di esplorarlo, la pagina Ivy disegna tutto come un'unica mappa, e Browse › Analytics mostra quanto sei in riunione e cosa ha lasciato esattamente il tuo Mac.

## Il grafo si costruisce da solo

Ogni nota di riunione indica le persone e i progetti che cita. IndexOne li collega automaticamente tra le riunioni, senza alcuna configurazione: apri una persona o un progetto e vedi tutte le riunioni in cui è comparso. **Link people & projects**, nel menu More di una riunione, collega le persone e i progetti della sua nota.

Il grafo mostra solo ciò che puoi aprire. Gli elementi in una cartella bloccata restano nascosti finché non la sblocchi, e la pagina ti dice quando qualcosa è nascosto. On this Mac mostra solo le riunioni che non sono in un'organizzazione.

## Graph

Browse › **Graph** elenca le persone e i progetti presenti nelle tue riunioni, con quante volte ciascuno viene citato.

![La pagina Graph con People e Projects, ciascuno con il numero di citazioni](shot:graph "Browse › Graph")

- **Search people and projects…** restringe l'elenco.
- **All**, **People** e **Projects** filtrano per tipo.
- **Sort** per **Most mentioned** o **Name**.

Aprine uno per vedere i dettagli: le riunioni in cui è **Mentioned in**, le entità con cui compare e un registro delle decisioni con i **Changes** degli ultimi 90 giorni o di sempre. Ogni voce rimanda alla riunione di origine. Vedi [Receipts](/docs/receipts/).

## People

Browse › **People** elenca tutte le persone presenti nelle tue riunioni: da quanto tempo non parli con loro, quanti impegni aperti e fatti noti hanno. Apri una persona per vedere la sua scheda:

- **Timeline**: le riunioni che la citano.
- **Who owes what**: gli impegni aperti, con le scadenze.
- **Facts**: ciò che IndexOne sa di quella persona adesso e **What changed** nel tempo.
- **Also appears with**: le persone e i progetti con cui compare più spesso.

## Il grafo completo di Ivy

Nella pagina Ivy (Browse › Ivy), **Full Ivy graph** disegna tutto, cioè riunioni, note, documenti, persone e progetti, come un'unica mappa.

![Il grafo completo di Ivy con gruppi di riunioni, note, documenti e persone](shot:ivy-graph "Il grafo completo di Ivy nella disposizione Clusters")

- **Layers** o **Clusters** dispone la mappa.
- **Nodes** mostra o nasconde People & projects, Meetings, Notes e Documents.
- **Links** mostra o nasconde ogni tipo di collegamento: Co-occurrence, Mentions, Wikilinks, Companion, Manual e Semantic, più i collegamenti **Suggested**.
- La dimensione indica quanto un elemento è collegato e lo spessore della linea indica quanto è forte un collegamento. Trascina per spostarti, scorri per ingrandire, fai clic per mettere a fuoco e doppio clic per aprire. **List** mostra gli stessi elementi come elenco e **Fit** adatta la mappa alla finestra.

Il grafo si può usare anche con la tastiera: i tasti freccia passano all'elemento più vicino, Pagina su e Pagina giù scorrono tutti gli elementi, Invio apre quello selezionato ed Esc annulla la selezione.

## Analytics

Browse › **Analytics** riassume le tue riunioni:

- **Total meetings**, **Total time**, **This week** e **Avg length**.
- **Activity**: riunioni al giorno negli ultimi 30 giorni.
- **By status**, **Longest session**, **Notes created** e **Recording since**.
- **Topic threads**: argomenti che ritornano nelle varie riunioni.

### Weekly digest

Scegli 7 o 30 giorni e premi **Generate digest** per un riepilogo scritto di quel periodo. Lo crea l'IA scelta per il workspace, con la consueta oscuratura dei dati.

### What leaves this Mac

È il registro che sta dietro all'oscuratura: ogni chiamata fatta da IndexOne a un'IA cloud, su 7, 30 o 90 giorni.

- **Cloud calls** e **Tokens sent** (un token è circa ¾ di parola).
- **Emails, phones and cards removed** prima dell'invio e ripristinati nelle tue note, più quanti nomi sono stati mascherati quando il mascheramento dei nomi è attivo.
- Dettagli **By model** e **By day**, e le **Recent calls**, comprese le eventuali immagini inviate.
- Una chiamata inviata senza mascheramento dei nomi è contrassegnata da **Names not masked**. Una chiamata inviata durante una registrazione segnala che è stata applicata solo l'oscuratura dei modelli di testo, perché il modello dei nomi sul dispositivo era in pausa.

Quando non è stato inviato nulla, lo dice: tutto è rimasto su questo Mac. Vedi [Redaction](/docs/redaction/) e [Data flow](/docs/data-flow/).
