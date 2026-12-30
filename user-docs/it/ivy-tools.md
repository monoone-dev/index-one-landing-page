---
title: Cosa può usare e ricordare Ivy
description: Collega ricerca web, Jira, Slack, Notion o ClickUp a Ivy, gestisci ciò che ricorda di te e imposta brief e una revisione delle tue note.
keywords: memoria di ivy, servizi collegati, ricerca web, brave, jira, slack, notion, clickup, su di me, risultanze, fonti, brief, revisione conoscenze, contraddizioni
---

Ivy risponde in base a riunioni, note e documenti. Puoi anche collegare altri servizi, controllare cosa ricorda, farle preparare brief e controllare le tue note.

## Collegare un servizio

I servizi collegati funzionano nell’app per Mac e restano disattivati finché non li configuri.

1. Apri Impostazioni › Servizi collegati.
2. Scegli **Collega** accanto a un servizio.
3. Leggi cosa lascia il tuo Mac, poi salva la tua chiave o il tuo token. Viene conservato nel Portachiavi di macOS.
4. Dai il consenso una volta, per esempio **Consenti la ricerca web**.

| Servizio | Cosa può leggere Ivy | Cosa ti serve |
| --- | --- | --- |
| Brave | Risultati di ricerca web | Chiave API di Brave Search |
| Jira | Ticket | Indirizzo del sito, email dell’account, token API |
| Slack | Messaggi che puoi aprire | Token utente con accesso alla ricerca |
| Notion | Pagine e database condivisi con l’integrazione | Token dell’integrazione |
| ClickUp | Attività modificate di recente | ID del workspace, token API |

Per Brave, Jira, Slack e Notion, al servizio va la tua ricerca, dopo l’oscuramento dei dati. Per ClickUp, IndexOne legge le tue attività recenti. Note e trascrizioni non vengono inviate a nessuno di questi servizi. Ciò che Ivy trova in Jira e Slack passa anche attraverso l’AI scelta in Impostazioni › Elaborazione.

**Disattiva** impedisce a Ivy di leggere un servizio. La chiave resta nel Portachiavi finché non scegli **Rimuovi chiave**.

Per collegare un altro strumento, usa **Server MCP** nella stessa pagina. Per far leggere le tue riunioni ad app AI, vedi [Collegare app AI con MCP](/docs/mcp/).

## Gestire cosa ricorda Ivy

Apri **Chiedi a Ivy** e scegli **Memoria**. Ha tre schede:

- **Risultanze**: decisioni e altre affermazioni dai tuoi materiali, ciascuna con la sua fonte. Su questo Mac puoi scegliere **Accetta**, **Modifica** o **Rifiuta** per una proposta.
- **Su di me**: fatti su di te, per esempio come ti piace lavorare.
- **Fonti**: le riunioni, note e documenti che Ivy può leggere. **Aggiungi materiale** aggiunge un documento.

![La memoria di Ivy con le schede Risultanze, Su di me e Fonti](shot:ivy "La memoria di Ivy su questo Mac")

Su questo Mac, **Importa** in **Su di me** prende testo incollato da ChatGPT o Claude ed estrae i fatti. Per impedire a Ivy di imparare cose su di te, disattiva **Ricorda informazioni su di te** in Impostazioni › Memoria e indice di Ivy, sotto **Altro**.

In un account, **Aggiungi voce** permette di aggiungere un fatto a mano, fino a 100. Questa memoria la vedi solo tu. Le risultanze appartengono a uno spazio, e il tuo ruolo lì decide se le modifichi o proponi una modifica.

> [!WARNING]
> Su questo Mac, dimenticare un fatto o cancellarli tutti elimina anche la cronologia di Chiedi a Ivy su questo Mac, comprese conversazioni non collegate. Riunioni, trascrizioni e note restano.

## Ricevere un brief periodico

I brief riassumono il materiale recente secondo una pianificazione. Funzionano in «Su questo Mac».

1. Apri Altro › **Brief** e scegli **Aggiungi una pianificazione**.
2. Inserisci un nome, un giorno o ogni giorno, un orario e quanti giorni coprire, da 1 a 90. L’argomento è facoltativo.
3. Scegli **Salva**.

Quando un brief attende la revisione, scegli **Salva in Note** o **Ignora**. Puoi sospendere una pianificazione o scegliere **Aggiorna ora**. Un brief non viene mostrato finché una delle sue fonti è bloccata.

## Cercare problemi nelle note

Altro › **Revisione delle conoscenze** cerca contraddizioni, riferimenti non aggiornati, note vecchie, menzioni non collegate e note a cui nulla rimanda. Funziona in «Su questo Mac».

1. Scegli **Controlla ora**, oppure spunta **Controlla ogni settimana**.
2. Scegli **Rivedi** accanto a una segnalazione. **Spiega** chiede all’AI scelta perché conta.
3. Applica la correzione suggerita, se c’è, oppure scegli **Ignora**.

Non cambia nulla finché non confermi. Le cartelle con un blocco sono escluse.

## Pagine correlate

- [Chiedi a Ivy](/docs/ivy/)
- [Mappa, persone e statistiche](/docs/graph-and-analytics/)
- [Cosa lascia il tuo Mac](/docs/data-flow/)
