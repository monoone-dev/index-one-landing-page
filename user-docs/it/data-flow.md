---
title: Cosa lascia il tuo Mac
description: Cosa IndexOne conserva sul Mac, cosa invia per impostazione predefinita e come disattivarlo, e cosa esce solo quando lo scegli tu.
keywords: privacy, flusso dei dati, rete, controllo aggiornamenti, statistiche di utilizzo, rapporti di errore, telemetria, elaborazione cloud, account, offline
---

Usa questa pagina per decidere cosa lasciare che IndexOne invii: cosa resta sul Mac, cosa esce per impostazione predefinita e cosa esce solo dopo una tua scelta.

## Cosa resta su questo Mac

Se lavori in **Su questo Mac** e il testo lo scrive **Ivy su questo Mac**, i tuoi contenuti vengono creati e conservati sul computer:

- registrazioni audio e dello schermo
- trascrizioni, create da un modello vocale sul tuo Mac
- note, attività, promemoria, persone e argomenti
- domande a Ivy, le sue risposte e l’indice di ricerca
- chiavi di cifratura, conservate nel Portachiavi di macOS

Non serve un account. Una volta scaricati i modelli, funziona senza connessione di rete.

## Cosa IndexOne invia per impostazione predefinita

Nessuno di questi messaggi contiene riunioni, note, trascrizioni o nomi di file.

| Cosa | Cosa contiene | Come disattivarlo |
| --- | --- | --- |
| Controllo aggiornamenti, una volta a ogni avvio | Una richiesta a GitHub per la versione più recente, con nome e versione dell’app | Impostazioni › Aggiornamenti › Altro › **Verifica gli aggiornamenti all’avvio** |
| Controllo della versione, all’avvio e poi ogni ora | La versione della tua app, inviata a IndexOne per sapere se è ancora supportata | Lo stesso interruttore, se su questo Mac non è mai stato usato un account |
| Statistiche di utilizzo, al massimo una volta al giorno | Un ID di installazione casuale, versione dell’app, versione di macOS, tipo di processore, lingua e regione del sistema | Impostazioni › Segnala un problema › **Invia statistiche di utilizzo** |
| Modelli di supporto vocale, la prima volta che una registrazione ne ha bisogno | Una richiesta di download a Hugging Face | Impostazioni › Audio e interlocutori › **Salta i silenzi** e **Distingui le voci nella registrazione**, prima della prima registrazione |

Dopo che su questo Mac è stato usato un account, il controllo della versione viene eseguito anche con l’interruttore disattivato. Le statistiche di utilizzo vengono inviate senza il tuo account.

## Cosa esce solo quando lo scegli

### Segnalazioni a IndexOne

- **Rapporti di errore.** IndexOne chiede una volta se inviarli. Se accetti, un rapporto contiene tipo e codice dell’errore, il punto nel codice dell’app, le versioni dell’app e di macOS, l’orario, il tipo di schermata e un ID casuale del rapporto. Esclude il testo dell’errore, i tuoi contenuti e il tuo account. Cambi la scelta in Impostazioni › Segnala un problema › **Invia rapporti di errore**.
- **Feedback.** Una segnalazione che scrivi va a IndexOne con le immagini e i dettagli tecnici che lasci allegati. Poi IndexOne controlla se ci sono risposte. Vedi [Ottenere assistenza](/docs/diagnostics/).

### Il tuo account

- **L’accesso** invia i tuoi dati di accesso a IndexOne, oppure usa Apple, Google o GitHub.
- **Personale e le organizzazioni** conservano i contenuti sui server di IndexOne: note, trascrizioni e registrazioni. Comprese le riunioni trascritte sul Mac. Una copia cifrata resta sul Mac per aprirli offline.
- **Ivy sul web** invia le registrazioni così come sono, e le tue domande, ai server di IndexOne. Questi creano trascrizione, nota e risposte con l’aiuto di fornitori di AI esterni.
- Finché hai effettuato l’accesso, IndexOne contatta regolarmente i suoi server per sincronizzare, controllare il piano e cercare risposte alle tue segnalazioni.

> [!IMPORTANT]
> I contenuti di Personale e delle organizzazioni non sono cifrati end-to-end. IndexOne, come gestore del servizio, può leggerli sui propri server. I blocchi sul tuo Mac non cambiano questo fatto.

L’[informativa sulla privacy](https://app.index-one.io/legal/en/privacy-policy.html) elenca i fornitori, la posizione dei server e per quanto tempo vengono conservati i dati.

### AI fuori da questo Mac

Prima IndexOne rimuove dal testo email, numeri di telefono, numeri di carta e di conto bancario. Le immagini vanno così come sono. I nomi restano, a meno che il mascheramento dei nomi funzioni sul tuo Mac. Vedi [Oscuramento ed elaborazione cloud](/docs/redaction/).

| Cosa attivi | Cosa viene inviato | Dove va |
| --- | --- | --- |
| Claude Code | Trascrizioni, domande e i passaggi trovati da Ivy | Anthropic |
| Codex | Lo stesso testo | OpenAI |
| Server AI locale su un altro computer | Lo stesso testo, mai immagini | L’indirizzo che hai confermato |
| **Invia le immagini delle note al modello AI** | Fino a quattro immagini di note con una domanda, o fino a 36 fotogrammi di una registrazione dello schermo con una riunione | Anthropic, tramite Claude Code |
| Immagini di un video che importi | Fotogrammi di quel solo video; IndexOne chiede ogni volta | Anthropic o OpenAI |
| **Regole, poi chiedi al modello** nell’archiviazione automatica | La tua istruzione, titoli, nomi delle cartelle, mese e tipo di ogni elemento, fino a tre etichette (persone, argomenti, tag) e la prima riga di una nota senza titolo | L’AI che usi |

Claude Code e Codex restano spenti finché non consenti l’elaborazione cloud. Per fermarli, scegli **Disattiva** sotto **Elaborazione cloud** in Impostazioni › Elaborazione. Un server AI locale su questo Mac non invia nulla all’esterno.

### Servizi e altre app

- **I servizi collegati** sono disattivati finché non accetti ciascuno. Brave (ricerca web), Jira, Slack e Notion ricevono una ricerca con gli stessi dati rimossi. Per ClickUp, IndexOne legge le attività modificate di recente e non invia ricerche.
- **I server MCP che aggiungi** ricevono le ricerche di Ivy dopo il tuo consenso.
- **I miei agenti** permette alle app AI su questo Mac di leggere le tue note. La connessione resta sul Mac, ma l’app che legge una nota può inviarla al proprio fornitore. Vedi [Collegare app AI con MCP](/docs/mcp/).
- **Plugin e skill di Ivy** del catalogo online vengono caricati tramite il tuo account.
- **I modelli vocali, di Ivy e di ricerca** arrivano da Hugging Face quando li scarichi.

## Controllare cosa è stato inviato all’AI

1. Passa a **Su questo Mac**.
2. Apri Impostazioni › Chiamate ai modelli.
3. Scegli gli ultimi 7, 30 o 90 giorni.
4. Sotto **Chiamate recenti**, scegli **Dettagli** per vedere destinazione, modello, orario e quanti dati sono stati rimossi.

L’elenco registra le chiamate, non il testo che contengono.
