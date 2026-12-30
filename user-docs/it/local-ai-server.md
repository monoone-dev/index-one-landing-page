---
title: Usare un tuo server AI
description: Collega IndexOne a un modello che esegui in Ollama, LM Studio, oMLX o un altro server compatibile con OpenAI, sul Mac o nella tua rete.
keywords: server ai locale, ollama, lm studio, omlx, compatibile openai, contesto consentito, num_ctx, chiave api, prova connessione, local ai server
---

Se esegui già un modello in Ollama, LM Studio, oMLX o un altro server compatibile con OpenAI, può scrivere le note e le risposte nell’app per Mac. La trascrizione la crea comunque il tuo Mac.

## Collegare il server

1. Avvia il server e assicurati che vi sia disponibile un modello.
2. Apri Impostazioni › Elaborazione › Altro ed espandi **Server AI locale (avanzato)**.
3. Inserisci l’**Indirizzo**. Di solito è `http://localhost:11434` per Ollama, `http://localhost:1234` per LM Studio e `http://localhost:8000` per oMLX.
4. Se il server chiede una chiave, inseriscila in **Chiave API (facoltativa)**.
5. Scegli **Carica modelli** e selezionane uno, oppure scrivine il nome.
6. Scegli **Prova connessione**. Un server funzionante risponde con il nome del modello e il tempo di risposta.
7. Scegli **Salva**.

## Usarlo in un luogo

Salvare il server non cambia ancora nulla. Vai nel luogo in cui lo vuoi, apri Impostazioni › Elaborazione, scegli **Cambia** accanto a **Chi scrive il testo** e seleziona **Server AI locale**. IndexOne controlla il server con un messaggio di prova fisso che non contiene testo di riunioni.

Se in seguito il server smette di rispondere, resta l’AI di quel luogo e nulla viene inviato altrove al suo posto. Riavvia il server, oppure [scegli un’altra AI](/docs/ai-models/).

## Impostare il contesto consentito

**Contesto consentito** è quanto testo il modello può gestire in una volta, come `num_ctx` in Ollama. Il valore predefinito è 32.768 token e il minimo 16.384.

- Ollama riceve questo valore a ogni richiesta.
- Negli altri server, carica il modello con almeno questa finestra.

Una trascrizione troppo lunga viene condensata a parti per farla rientrare. Un contesto più ampio richiede più memoria: se il server la esaurisce, abbassalo o scegli un modello più piccolo.

## Usare un server su un altro computer

Un server su `localhost` gira sul tuo Mac, quindi il testo resta lì. Con qualsiasi altro indirizzo, IndexOne tratta il server come un’AI esterna:

- Il testo delle riunioni va a quel computer. Prima di salvare devi spuntare **Invia il testo delle riunioni a** con il suo nome.
- Email, numeri di telefono, numeri di carta e numeri di conto bancario vengono prima mascherati. I nomi vengono mascherati solo quando è attivo il mascheramento dei nomi. Vedi [Oscuramento ed elaborazione cloud](/docs/redaction/).
- Una chiave API può essere inviata solo tramite HTTPS.

IndexOne contatta solo l’indirizzo che hai inserito. Se il server reindirizza a un altro indirizzo, la prova te lo dice, e inserisci tu il nuovo indirizzo.

## Rimuovere la chiave o il server

La chiave API è conservata nel Portachiavi del Mac e va solo all’indirizzo con cui l’hai salvata. **Rimuovi chiave** la elimina. **Disattiva** scollega il server, e i luoghi che lo usavano tornano alla loro AI predefinita.
