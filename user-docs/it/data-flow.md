---
title: Cosa esce dal tuo Mac
description: Cosa IndexOne tiene sul tuo Mac, i tre piccoli messaggi che invia di default e cosa esce solo se lo scegli tu, con come disattivare ogni cosa.
keywords: privacy, flusso dei dati, rete, controllo aggiornamenti, statistiche d'uso, telemetria, accesso, cloud, offline, cosa esce da questo mac
---

IndexOne è pensato per funzionare prima di tutto sul tuo Mac. Questa pagina elenca ogni tipo di traffico di rete di IndexOne: cosa non esce mai, i tre piccoli messaggi inviati di default e tutto ciò che esce solo dopo una tua scelta.


Per i piani e le quote cloud, vedi [Piani e fatturazione](/docs/plans-and-billing/). I contenuti cloud standard sono archiviati ed elaborati su server leggibili dall'operatore, non cifrati end-to-end. I blocchi locali del Mac non cambiano questo limite. Il mascheramento dei dati tramite schemi non è un'anonimizzazione completa.

## Resta su questo Mac

Finché lavori in **On this Mac** con **Ivy on this Mac** come IA, i tuoi contenuti non lasciano il Mac:

- L'audio delle tue registrazioni e il video dello schermo, se registri lo schermo.
- Le trascrizioni. Whisper trascrive su questo Mac.
- Note, riunioni, attività, promemoria e le persone e gli argomenti che IndexOne trova al loro interno.
- Le risposte di Ivy on this Mac e l'indice di ricerca che sta dietro ad Ask.
- Le chiavi che cifrano la tua libreria e le tue cartelle bloccate.

Anche il server MCP locale, che permette alle app di IA sul tuo Mac di leggere IndexOne, funziona su questo Mac. Vedi [MCP](/docs/mcp/).

## Esce di default

Tre piccoli messaggi vengono inviati senza che tu faccia nulla. Nessuno di loro contiene riunioni, note, trascrizioni o registrazioni, e puoi disattivare il controllo degli aggiornamenti e le statistiche d'uso. Il controllo della versione si ferma insieme al controllo degli aggiornamenti, a meno che su questo Mac non sia mai stato fatto l'accesso a un account.

| Cosa | Dove va | Cosa invia | Come disattivarlo |
| --- | --- | --- | --- |
| Controllo aggiornamenti | GitHub, dove viene pubblicato IndexOne | Una richiesta dell'ultima versione di IndexOne. Nessuna riunione, nota o dato dell'account | Settings › Privacy & Security › Update check › **Check for updates on launch** |
| Controllo versione | Server di IndexOne | All'avvio e poi ogni ora: una domanda per sapere se la tua versione è ancora supportata, con la versione dell'app. Nessuna riunione, nota o dato dell'account | Resta attivo finché **Check for updates on launch** è attivo. Se su questo Mac è mai stato fatto l'accesso a un account, continua a funzionare anche con l'interruttore disattivato |
| Statistiche d'uso | Server di IndexOne | Una volta al giorno: un ID di installazione casuale, la versione dell'app, la versione di macOS, il tipo di processore, la lingua del sistema e se hai fatto l'accesso | Settings › Privacy & Security › Usage statistics › **Send anonymous usage statistics** |

Il controllo degli aggiornamenti viene eseguito una volta all'avvio. Il controllo della versione viene eseguito all'avvio e poi ogni ora, e chiede al server di IndexOne soltanto se la versione che stai usando è ancora supportata. Con il controllo degli aggiornamenti disattivato, **Check for updates** in Settings › About funziona comunque, perché sei tu a chiederlo premendolo. Quando accetti un aggiornamento, IndexOne lo scarica dalla pagina pubblica delle release su GitHub e ne controlla la firma prima di installarlo. Vedi [Installazione e aggiornamenti](/docs/install-and-updates/).

Le statistiche d'uso vengono inviate per la prima volta poco dopo l'avvio, poi al massimo una volta al giorno. Quando l'interruttore è disattivato, non viene inviato nulla.

> [!NOTE]
> Se hai fatto l'accesso al tuo account IndexOne, il messaggio giornaliero sull'uso viene inviato con l'accesso del tuo account, come le altre richieste al tuo account. Disattiva l'interruttore se non vuoi che venga inviato.

## Esce solo se lo scegli tu

Tutto ciò che segue avviene solo dopo che lo attivi, fai l'accesso o premi un pulsante.

| Cosa scegli | Cosa lascia il tuo Mac | Dove va |
| --- | --- | --- |
| Accedere | I tuoi dati di accesso, oppure un accesso con Apple, Google o GitHub | Server di IndexOne |
| Salvare in Personal o in uno spazio dell'organizzazione | La riunione o la nota, con registrazione, trascrizione, nota e file | Il tuo account IndexOne |
| Ivy on the web | Registrazioni e domande, per ottenere trascrizione, nota e risposte; per Study notes e per le domande sulle immagini, anche immagini o fotogrammi video selezionati | Server di IndexOne e il suo fornitore di modelli di IA |
| Claude Code o Codex | Trascrizioni, note e domande, con i dati personali rimossi prima | Anthropic (Claude Code) o OpenAI (Codex), tramite il programma sul tuo Mac |
| Local AI server su un'altra macchina | Testo delle riunioni, con i dati personali rimossi prima | Solo l'indirizzo che hai inserito e confermato |
| Immagini nelle note | Fino a quattro immagini per domanda, o fino a 36 fotogrammi di una registrazione dello schermo per nota | Claude Code |
| Immagini di un video importato | Fotogrammi del video, letti per inserire fino a 45 screenshot nella nota, solo se lo consenti per quel video | Claude Code o Codex |
| Connettori | La tua query di ricerca, con i dati personali rimossi prima | Brave, Jira, Slack, Notion o ClickUp |
| Plugin e skill di Ivy | La tua richiesta di sfogliarli, installarli o attivarli | Il tuo account IndexOne |
| Feedback | La tua segnalazione, e lo screenshot, le immagini e i dettagli tecnici che lasci allegati | Server di IndexOne |
| Segnalazioni di errori | Solo se acconsenti: il tipo di errore, il punto nel codice, la versione dell'app e del sistema, il modello di schermata e un numero di segnalazione casuale. Nessuna riunione, nota, testo dell'errore, account o e-mail. Si disattiva in Settings › Privacy & Security | Il server di IndexOne |
| Download dei modelli | Una richiesta di download. Nessun contenuto delle riunioni | Hugging Face |

### Spazi Personal e dell'organizzazione

Il selettore di spazio in cima alla barra laterale offre **On this Mac**, **Personal** e le tue organizzazioni. On this Mac vive solo sul tuo Mac. Gli spazi Personal e quelli dell'organizzazione vivono nel tuo account IndexOne, quindi il loro contenuto è archiviato sui server di IndexOne. Vedi [Organizzazioni](/docs/organizations/).

Personal e ogni organizzazione di cui fai parte conservano anche una copia cifrata su questo Mac, così si aprono senza connessione. Le modifiche fatte offline vengono inviate quando torni online. Per togliere una registrazione dalla sua organizzazione, scegli **Move to On this Mac** nel menu della riunione; da quel momento resta solo su questo Mac.

### Dove girano gli spazi cloud

Ospitiamo i server e il database di IndexOne nell'Unione Europea (AWS, Svezia). Nella modalità Ivy cloud predefinita, il testo necessario per un'attività va ad Anthropic, che può elaborarlo fuori dallo SEE. Per Study notes e per le domande sulle immagini, vi vengono inviati anche immagini o fotogrammi video selezionati. Per i dettagli, vedi l'[Informativa sulla privacy](https://app.index-one.io/legal/en/privacy-policy.html).

### IA nel cloud

Ogni workspace ha un'unica impostazione per l'IA in Settings › AI Models › AI in this workspace. **Ivy on this Mac** e un Local AI server su questo Mac tengono tutto qui. Queste scelte invece inviano contenuti fuori dal Mac:

- **Ivy on the web** (Personal e organizzazioni): le registrazioni vanno ai server di IndexOne, che producono trascrizione, nota e risposte. Per Study notes e per le domande sulle immagini, anche immagini o fotogrammi video selezionati vanno al fornitore di modelli di IA.
- **Claude Code** e **Codex**: le registrazioni vengono trascritte su questo Mac. La trascrizione, le note e le domande vanno ad Anthropic o a OpenAI tramite il programma `claude` o `codex` sul tuo Mac. Prima vengono rimossi email, numeri di carta e di conto bancario e numeri di telefono, e anche i nomi se attivi il mascheramento dei nomi.

Claude Code e Codex restano disattivati finché non consenti una volta l'elaborazione nel cloud, in Settings › Privacy & Security › Cloud processing. Anche per interrogare Ivy on the web serve lo stesso permesso. Vedi [Oscuramento ed elaborazione nel cloud](/docs/redaction/) per sapere cosa viene rimosso e come vedere cosa è stato inviato.

### Local AI server

Un Local AI server su `localhost` di questo Mac tiene tutto qui. Un server a qualsiasi altro indirizzo viene usato solo dopo che confermi quell'indirizzo esatto, riceve lo stesso oscuramento di un fornitore cloud, e IndexOne contatta solo l'indirizzo che hai inserito. Vedi [Local AI server](/docs/local-ai-server/).

### Connettori

Web search, Jira, Slack, Notion e ClickUp in Settings › Connectors sono disattivati di default. Ognuno chiede un consenso una tantum prima di inviare qualsiasi cosa, e invia solo la tua query di ricerca, prima oscurata, mai le tue note o trascrizioni. Le loro chiavi e i loro token restano nel Keychain del tuo Mac.

### Plugin e skill di Ivy

Per sfogliare, installare e attivare plugin e skill di Ivy serve il tuo account IndexOne. Una volta installati, i plugin continuano a funzionare anche quando il Mac è offline. Vedi [Plugin](/docs/plugins/) e [Skill di Ivy](/docs/ivy-skills/).

### Feedback

**Send feedback** invia il titolo e il testo al team di IndexOne. Le tue note, registrazioni e trascrizioni non vengono mai allegate. Uno screenshot della finestra, le immagini che aggiungi e i dettagli tecnici (la versione dell'app e del sistema, la schermata in cui ti trovavi, la lingua ed eventuali codici di errore) vengono inviati solo se li lasci nella segnalazione. Uno screenshot mostra tutto ciò che c'è nella finestra, quindi controllalo prima di inviare. Vedi [Feedback](/docs/feedback/).

### Download dei modelli

I modelli Whisper, Ivy, di riconoscimento dei parlanti, di ricerca semantica e di mascheramento dei nomi vengono scaricati da Hugging Face quando li configuri, o la prima volta che una funzione ne ha bisogno. Un download non invia alcun contenuto delle riunioni.

## Vedere cosa è stato inviato

Analytics ha un pannello **What leaves this Mac**. Per gli ultimi 7, 30 o 90 giorni mostra le chiamate al cloud, i token inviati, cosa è stato rimosso prima dell'invio e ogni chiamata recente con la sua destinazione e il suo modello. Vedi [Grafo e analisi](/docs/graph-and-analytics/).
