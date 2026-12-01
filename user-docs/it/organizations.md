---
title: Organizzazioni e Personal
description: Accedi per usare Personal e le organizzazioni: creane una o unisciti, invita persone, lavora in spazi e cartelle, registra in uno spazio e lavora offline.
keywords: organizzazioni, personal, account, accesso, invito, ruoli, spazi, cartelle, registrare in un'organizzazione, invio, non ancora inviato, offline, copia in conflitto, elaborazione ia, note condivise
---

Personal e le organizzazioni sono i luoghi che vivono nel tuo account IndexOne. Personal è solo per te, mentre un'organizzazione è condivisa con un team. Sono gli stessi che vedi su IndexOne sul web, e si aprono sul tuo Mac con le stesse schermate di On this Mac.


Per i piani e le quote cloud, vedi [Plans and billing](/docs/plans-and-billing/). I contenuti cloud standard sono archiviati ed elaborati su server leggibili dall'operatore, non cifrati end-to-end. I blocchi locali del Mac non cambiano questo limite. Il mascheramento dei modelli di testo non è un'anonimizzazione completa.

## Accedere

On this Mac non richiede alcun account. Per usare Personal e le organizzazioni, accedi a un account IndexOne in Settings › Account, oppure scegli **Sign in to open your workspaces** nel selettore degli spazi. Chiunque può creare un account con un indirizzo email.

Una volta effettuato l'accesso, Settings › Account mostra l'account con **Sign out**. Le tue note in On this Mac restano su questo Mac quando esci.

## Personal e organizzazioni

Dopo l'accesso, il selettore degli spazi elenca **On this Mac**, **Personal** e ogni organizzazione di cui fai parte.

- **Personal** ("Just you") è lo spazio personale del tuo account. Solo tu lo vedi.
- Un'**organizzazione** contiene degli **spazi**. Ogni spazio è aperto a tutti i membri dell'organizzazione o solo alle persone che aggiungi. I membri vedono gli spazi che possono aprire, gli stessi che si vedono sul web.

I contenuti in Personal e nelle organizzazioni sono archiviati nel tuo account IndexOne, con una copia cifrata sul tuo Mac. Chi crea lì trascrizioni, note e risposte è una scelta a parte. Vedi [AI processing](#ai-processing) più sotto.

## Creare un'organizzazione o unirsi a una

Apri il selettore degli spazi:

- **New organization** crea un'organizzazione aziendale. Il tuo spazio Personal resta separato.
- **Join organization** accetta un invito inviato all'indirizzo con cui hai effettuato l'accesso. Incolla l'email dell'invito, oppure inserisci l'ID dell'organizzazione e l'ID dell'invito.

## Membri, ruoli e inviti

Proprietari e amministratori invitano le persone in Settings › Organization › **Members**: inserisci un'email, scegli un ruolo e, sotto **Space access**, gli spazi che la persona può aprire, poi **Send invitation**.

| Ruolo | Cosa significa |
| --- | --- |
| Owner | Gestisce l'organizzazione, le sue persone e i suoi proprietari. |
| Admin | Gestisce persone e spazi. |
| Member | Vede ogni spazio aperto all'organizzazione. |
| Guest | Vede solo gli spazi che scegli. Un ospite ha bisogno di almeno uno spazio. |

I proprietari possono assegnare ogni ruolo. Gli amministratori possono invitare membri e ospiti. All'interno di uno spazio, una persona è **Viewer**, **Editor** o **Owner**. I ruoli dell'organizzazione non aggirano uno spazio riservato alle sole persone che aggiungi. Quando qualcuno se ne va, l'organizzazione conserva ogni spazio e ogni nota.

## Spazi e cartelle

Gli spazi di un'organizzazione compaiono nell'albero della barra laterale. Dalla 3.18, uno spazio può contenere cartelle, e cartelle dentro altre cartelle, come le cartelle su questo Mac:

- Crea, rinomina, sposta ed elimina cartelle dall'albero dello spazio.
- Crea una nota direttamente in una cartella, oppure sposta una nota in un'altra cartella dello stesso spazio.
- Se puoi solo visualizzare uno spazio, vedi le sue cartelle ma non puoi modificarle.

Proprietari e amministratori creano gli spazi con **+** accanto all'albero della barra laterale, oppure in Settings › Organization › **Spaces & access**. Lì, **Who sees it** rende uno spazio aperto a tutta l'organizzazione o solo alle persone che aggiungi.

Un'organizzazione ha note, riunioni, registrazione, Ask Ivy, attività, ricerca e un Cestino. Non ha progetti, promemoria, la pagina Ivy, analytics, il grafo, le persone né la coda di elaborazione. Queste voci restano nel menu Browse e lo dicono. Una nuova nota in un'organizzazione viene creata lì.

## Registrare in un'organizzazione

Nella schermata Record, la riga **Saves to** sceglie la destinazione: On this Mac, Personal o uno spazio in una delle tue organizzazioni. Il menu elenca ogni organizzazione con una riga per spazio. Un'organizzazione senza spazi in cui puoi registrare è in grigio e ne indica il motivo.

Dove vengono create trascrizione e nota dipende dalla scelta di IA di quel luogo in Settings › AI Models, e l'etichetta di elaborazione sulla riga Saves to la mostra:

- **Ivy on this Mac**: registrazione, trascrizione e nota vengono create sul tuo Mac. Poi registrazione, trascrizione e nota vengono inviate allo spazio. Non interviene alcuna IA esterna.
- **Ivy on the web**: la registrazione va allo spazio, e i server di IndexOne creano trascrizione, nota e risposte.
- **Claude Code** o **Codex**: trascrizione sul tuo Mac. Il testo oscurato va a quello strumento, che scrive la nota.

### L'invio e cosa significano gli stati

Una registrazione salvata in Personal o in un'organizzazione compare subito nel suo spazio: mentre registra, mentre il tuo Mac la elabora e mentre viene inviata. Puoi aprirla prima che arrivi. Nota, trascrizione e audio provengono dal tuo Mac finché lo spazio non li ha. Non viene mai elencata due volte.

Ogni registrazione mostra uno stato:

- **Sending…**: IndexOne la sta inviando. Non devi fare nulla.
- **Not sent yet**: aspetta te. La riunione e la sua pagina ne indicano il motivo, e compare **Send now** quando un nuovo invio può aiutare.

La maggior parte delle registrazioni viene inviata di nuovo da sola quando il problema è risolto, per esempio quando torni online, accedi di nuovo o sblocchi l'app. Quando il tuo spazio di archiviazione è pieno, libera spazio e la registrazione verrà inviata. Il selettore mostra un numero accanto a un'organizzazione con registrazioni che aspettano te.

Quando una registrazione è arrivata, la copia sul tuo Mac viene rimossa. Sul tuo Mac non resta nulla al di fuori della copia dello spazio.

Per togliere una registrazione dalla sua organizzazione, scegli **Move to On this Mac** nel menu della riunione. Da quel momento resta solo su questo Mac. Una registrazione che non puoi aprire nella sua organizzazione, per esempio perché sei uscito dall'account, resta in On this Mac con il suo stato, così non sparisce mai.

## Lavorare offline

Personal e ogni organizzazione di cui fai parte conservano una copia cifrata sul tuo Mac, quindi si aprono anche senza connessione. Il selettore indica quanto è aggiornata la copia: "Up to date", "Syncing…" oppure "Offline, showing your copy from" a una certa ora.

- Le modifiche che fai offline vengono messe in coda, e il selettore mostra quante sono in attesa. Vengono inviate quando torni online.
- Se nel frattempo qualcun altro ha modificato la stessa nota, vengono conservate entrambe le versioni: la sua nella nota, la tua in una nota contrassegnata "(conflict copy)" accanto a essa.
- Se le modifiche non possono proprio essere inviate, IndexOne le conserva in On this Mac, una nota per luogo, e ti dice dove.

Le registrazioni che riproduci restano sul tuo Mac. Per tenere disponibili offline tutte le registrazioni di un luogo, attiva **Keep recordings on this Mac** in Settings › AI Models mentre quel luogo è selezionato.

## AI processing

Ogni luogo ha un'impostazione IA in Settings › AI Models, sotto **AI in this workspace**. Per Personal e le organizzazioni le scelte sono Ivy on this Mac, Ivy on the web, Claude Code e Codex (e un Local AI server, se ne hai configurato uno). Viene usata per trascrizione, note, Ask e le altre funzioni IA di quel luogo. Vedi [AI models](/docs/ai-models/).

Un'organizzazione ha anche **AI processing for this organization**, un'unica impostazione per ogni spazio, compresi quelli nuovi. Proprietari e amministratori la modificano in Settings › Organization › General. Quando è disattivata, nulla dell'organizzazione viene elaborato sui server di IndexOne: una registrazione salvata lì con Ivy on the web non riceve trascrizione né nota, e l'etichetta dice **Server processing is off**. Le registrazioni elaborate su un Mac continuano a funzionare.

## Impostazioni dell'organizzazione

Con un'organizzazione selezionata, Settings › **Organization** (oppure **Settings** e **People** nel selettore degli spazi) apre le sue impostazioni. Le schede:

| Scheda | Cosa contiene |
| --- | --- |
| General | Il nome dell'organizzazione (proprietari e amministratori lo cambiano), AI processing e **Refresh access** |
| Members | Inviti, membri e i loro ruoli |
| Spaces & access | Gli spazi e chi può aprire ciascuno |
| Storage | Quanto spazio usa l'organizzazione. Proprietari e amministratori vedono anche chi ha caricato cosa |

Ogni plugin installato nell'organizzazione aggiunge una propria scheda. Vedi [Plugins](/docs/plugins/).

Usa **Refresh access** quando qualcuno cambia ciò che puoi vedere.

> [!NOTE]
> Le app IA collegate tramite il server MCP locale possono leggere un'organizzazione solo dopo che l'hai attivata nelle impostazioni del server MCP. Le organizzazioni sono disattivate finché non lo fai. Vedi [MCP server](/docs/mcp/).

## Che fine hanno fatto le vecchie note condivise

Prima della 3.15, IndexOne aveva la condivisione cifrata end-to-end con altre persone, link di condivisione e proprie organizzazioni cifrate. Sono state ritirate.

- Tutto ciò che era stato condiviso con te, e ogni vecchia organizzazione cifrata su questo Mac, è passato in **On this Mac › Shared**: cartelle, note, riunioni, trascrizioni, registrazioni e file. IndexOne ti dice una sola volta dove sono andati, e quante registrazioni non è stato possibile conservare, se ce ne sono.
- Settings › Account elenca i tuoi vecchi link di condivisione sotto **Old shared links**. Chiunque abbia uno di questi link può aprire la nota finché non scegli **Stop sharing** o il link scade.
- Le attività delle vecchie organizzazioni restano su questo Mac. Vedi [Tasks and reminders](/docs/tasks-and-reminders/).
