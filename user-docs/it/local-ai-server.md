---
title: Local AI server
description: Fai scrivere note e risposte di IndexOne a un modello che gestisci tu in Ollama, LM Studio, oMLX o llama.cpp, su questo Mac o sulla tua rete.
keywords: local ai server, ollama, lm studio, omlx, llama.cpp, compatibile con openai, limite di contesto, chiave api, keychain, prova la connessione, carica i modelli, server di rete
---

Se usi già modelli tuoi, IndexOne può usarli. La sezione Local AI server permette a Ollama, LM Studio, oMLX, llama.cpp o a un altro server compatibile con OpenAI di scrivere le tue note e le risposte di Ivy. Ivy resta la scelta predefinita; questa è un'opzione avanzata, disattivata finché non la configuri.

## Configurazione

1. Apri Settings › AI Models ed espandi **Local AI server (advanced)** in fondo.
2. Inserisci l'**Address** del server. Quelli più comuni sono:

   | Server | Indirizzo |
   | --- | --- |
   | Ollama | `http://localhost:11434` |
   | LM Studio | `http://localhost:1234` |
   | oMLX | `http://localhost:8000` |

3. Se il tuo server ne richiede una, inserisci la sua **API key (optional)**.
4. Scrivi il nome di un **Model**, oppure scegli **Load models** e seleziona uno di quelli offerti dal server.
5. Imposta il **Context allowance**.
6. Scegli **Test connection**, poi **Save**.

Una volta salvata, la sezione mostra **On**, e **Local AI server** diventa una scelta in più in **AI in this workspace**. Sceglilo per ogni workspace in cui lo vuoi; vedi [IA in ogni workspace](/docs/ai-models/). Per smettere di usarlo, scegli **Turn off**.

La trascrizione continua a essere eseguita su questo Mac con Whisper. Il server scrive le note e le risposte.

## Context allowance

Il context allowance è la quantità di testo che il modello può leggere in una volta: la sua finestra di contesto, la stessa idea di `num_ctx` in Ollama. Il valore minimo è 16K (16.384 token), così una richiesta di nota ci sta sempre; il valore predefinito è 32K.

- Ollama riceve il tuo context allowance a ogni richiesta.
- Per gli altri server, carica il modello con una finestra di almeno questa dimensione.

Una riunione lunga viene condensata parte per parte per rientrare nel limite, invece di essere tagliata. Lo spazio rimasto per la trascrizione viene misurato sulla richiesta reale, comprese le note che hai scritto e le note collegate. Se il server interrompe una nota al suo limite di lunghezza, IndexOne segnala la nota come incompleta e non la salva.

## API key

Il campo API key serve per i server che ne richiedono una, come oMLX con una chiave API impostata. La chiave è conservata nel Keychain del tuo Mac, mai nelle impostazioni di IndexOne, e viene inviata solo all'indirizzo che hai inserito. Se cambi l'indirizzo, inserisci di nuovo la chiave. **Remove key** la elimina.

## Test connection

Quando il server risponde, Test connection mostra il modello e il tempo di risposta, per esempio "Connected · your-model answered in 850 ms". Quando qualcosa va storto, dice cosa è successo:

| Messaggio | Cosa fare |
| --- | --- |
| Your local AI server didn't answer. | Controlla che sia in esecuzione e che indirizzo e porta siano corretti. |
| Your local AI server asks for an API key. | Inseriscila nel campo API key. |
| Your local AI server refused the API key. | Copia la chiave dalle impostazioni del server e inseriscila di nuovo. |
| Your local AI server doesn't have this model. | Premi Load models e scegli uno di quelli che offre. |
| Your local AI server ran out of memory for this model. | Abbassa il context allowance o scegli un modello più piccolo. |
| Your local AI server redirected to another address. | Inserisci l'indirizzo a cui reindirizza. |
| Something answers at this address, but it isn't an Ollama or OpenAI-compatible AI server. | Controlla la porta. |
| Your local AI server answered with an error. | La sua finestra o il suo log spiegano il motivo. |

## Un server su questo Mac o sulla tua rete

Dove va il tuo testo dipende solo dall'indirizzo.

- **Su questo Mac** (`localhost`, `127.0.0.1` o `::1`): nulla lascia il tuo Mac. La scelta del workspace dice "Nothing goes to an outside AI."
- **Altrove sulla tua rete**: IndexOne lo tratta come un'IA esterna. La sezione avverte che il testo delle riunioni sarà inviato a quell'host, e devi spuntare **Send meeting text to** quell'host prima di poter salvare. I nomi vengono prima mascherati; vedi [Oscuramento](/docs/redaction/).

IndexOne contatta solo l'indirizzo che hai inserito e confermato. Non segue i reindirizzamenti e non usa un proxy del tuo ambiente, quindi il testo delle riunioni e la chiave API non arrivano mai a un altro host.

> [!NOTE]
> Le note più vecchie scritte con il precedente provider Ollama hanno l'etichetta "Ollama on this Mac". La sezione Local AI server è arrivata nella [3.17.1](/changelog/#v3.17.1); le chiavi API e i messaggi di test dettagliati nella [3.17.2](/changelog/#v3.17.2).
