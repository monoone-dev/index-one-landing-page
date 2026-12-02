---
title: Benvenuto in IndexOne
description: Cos'è IndexOne, dove vivono le tue note (On this Mac, Personal, organizzazioni), cosa resta in locale e il Mac che serve per usarlo.
keywords: benvenuto, panoramica, per iniziare, local-first, on this mac, personal, organizzazioni, requisiti di sistema, apple silicon
---

IndexOne registra le tue riunioni, le trascrive e scrive da ciascuna una nota pulita. Appena installato, tutto questo avviene sul tuo Mac, e le tue note possono uscire dall'app come semplice Markdown ogni volta che vuoi.


Per i piani e le quote cloud, vedi [Plans and billing](/docs/plans-and-billing/). I contenuti cloud standard sono archiviati ed elaborati su server leggibili dall'operatore, non cifrati end-to-end. I blocchi locali del Mac non cambiano questo limite. Il mascheramento dei modelli di testo non è un'anonimizzazione completa.

## Tre luoghi in cui vive il tuo lavoro

Il selettore degli spazi in cima alla barra laterale sceglie dove lavori. Ci sono tre tipi di luogo, e ciascuno dice in una riga dove vivono le sue note.

| Luogo | Chi lo vede | Dove è archiviato |
| --- | --- | --- |
| **On this Mac** | Solo tu | In una libreria cifrata su questo Mac. Nessun account necessario. |
| **Personal** | Solo tu | Nel tuo account IndexOne, con una copia cifrata su questo Mac. |
| Un'**organizzazione** | I membri di ciascuno spazio | Nell'organizzazione, nel tuo account IndexOne, con una copia cifrata su questo Mac. |

On this Mac è da dove inizi. Funziona senza account e senza connessione di rete. Personal e le organizzazioni compaiono dopo che accedi a un account IndexOne. Il loro contenuto è archiviato nell'account, quindi le altre persone di un'organizzazione, e IndexOne sul web, vedono gli stessi spazi che vedi tu. La copia sul tuo Mac permette di aprirli anche offline. Vedi [Organizations and Personal](/docs/organizations/).

## Local-first

- **On this Mac resta su questo Mac.** Registrazione e trascrizione avvengono sul tuo Mac. Per impostazione predefinita, Ivy, l'assistente IA, scrive note e risposte con un modello che gira anch'esso sul tuo Mac (Ivy on this Mac).
- **L'IA cloud è una scelta.** Ogni luogo ha un'impostazione IA in Settings › AI Models. Claude Code, Codex e, per Personal e le organizzazioni, Ivy on the web vanno attivati di proposito. Prima che il testo vada a Claude Code o a Codex, IndexOne rimuove email, numeri di telefono e numeri di carta, e può mascherare i nomi. Vedi [AI models](/docs/ai-models/).
- **Un solo archivio.** In On this Mac, un database cifrato contiene la tua libreria. L'app e il server MCP locale leggono lo stesso archivio, quindi non esiste mai una seconda copia che si possa disallineare.
- **Tuo da conservare.** Una riunione può essere copiata o salvata come Markdown o PDF, e un backup scrive le tue note e trascrizioni come semplici file `.md`.

> [!NOTE]
> Alcune cose usano la rete. IndexOne controlla GitHub per una nuova versione all'avvio e invia ogni giorno un piccolo messaggio di utilizzo (senza note, registrazioni o nomi; anonimo solo mentre non hai effettuato l'accesso), ed entrambe le cose si possono disattivare in Settings › Privacy & Security. I contenuti di Personal e delle organizzazioni vivono nel tuo account IndexOne. Plugin e skill di Ivy richiedono che tu abbia effettuato l'accesso, e una segnalazione di feedback che invii va al team di IndexOne. [Data flow](/docs/data-flow/) elenca tutto ciò che lascia il tuo Mac.

## Requisiti di sistema

- Un Mac con Apple Silicon (M1 o successivo). I Mac Intel non sono supportati dalla 3.19.
- macOS 13.4 o successivo.
- Spazio su disco per il modello vocale che scegli e per le tue registrazioni.

## Dove andare ora

- [Your first recording](/docs/first-recording/): dall'avvio alla nota finita.
- [Workspaces and folders](/docs/workspaces/): come è organizzato On this Mac.
- [Organizations and Personal](/docs/organizations/): accedi, condividi il lavoro con un team.
- [Ivy](/docs/ivy/): fai domande sulle tue riunioni e note.
- [AI models](/docs/ai-models/): scegli chi scrive le tue trascrizioni, note e risposte.
- [Data flow](/docs/data-flow/): cosa resta sul tuo Mac e cosa lo lascia.
