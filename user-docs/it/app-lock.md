---
title: Blocco app e Touch ID
description: Blocca IndexOne con Touch ID o la password del Mac, scegli quando si blocca, bloccalo se condividi lo schermo e proteggi cartelle, note o riunioni.
keywords: blocco app, touch id, password del mac, blocca dopo, condivisione schermo, proteggere, protezione, blocca tutto, sblocca, inattività
---

IndexOne può chiedere Touch ID o la password del Mac prima di aprirsi e bloccarsi da solo quando ti allontani o condividi lo schermo. Puoi anche proteggere un singolo Workspace, una cartella, una nota o una riunione, in modo che il contenuto resti cifrato finché non lo sblocchi.

![La pagina delle impostazioni Privacy & Security con la sezione App lock in alto](shot:settings-privacy "Settings › Privacy & Security")

## Bloccare l'intera app

Apri Settings › Privacy & Security › App lock.

- **Require Touch ID or your Mac password to open IndexOne** attiva il blocco. IndexOne chiede Touch ID o la password prima di salvare questa scelta, così non rischi di chiuderti fuori da un'app che non riesci più ad aprire.
- **Lock after** stabilisce quando avviene il blocco: **Immediately**, oppure dopo **1 minute**, **5 minutes** (il valore predefinito), **15 minutes** o **1 hour** senza attività. **Immediately** blocca l'app appena passi a un'altra app o nascondi la finestra.
- **Lock when screen sharing starts** blocca IndexOne quando rileva Zoom, Teams, Meet, Webex, Slack o un'altra app di condivisione dello schermo. È attivo per impostazione predefinita.
- **Lock now** compare quando il blocco è attivo e blocca subito l'app.

Anche per disattivare il blocco, scegliere un ritardo più lungo o disattivare **Lock when screen sharing starts** servono Touch ID o la password.

Con il blocco attivo, IndexOne si avvia già bloccato. Un'app bloccata mostra solo "IndexOne is locked". Scegli **Unlock**, poi usa Touch ID o la password del Mac.

Bloccare l'app blocca anche tutte le cartelle, le note e le riunioni protette che avevi sbloccato.

> [!NOTE]
> La registrazione e le app collegate continuano a funzionare mentre IndexOne è bloccato. Un'app di IA collegata tramite il server MCP locale può comunque leggere i workspace a cui le hai dato accesso. Per tenere qualcosa fuori dalla portata delle app collegate, proteggilo (vedi sotto) oppure disattiva il suo workspace nelle impostazioni MCP. Vedi [MCP](/docs/mcp/).

## Proteggere un Workspace, una cartella, una nota o una riunione

In On this Mac puoi proteggere un singolo elemento:

- un Workspace o una cartella: scegli **Protect…** nel suo menu nella barra laterale;
- una nota o una riunione: scegli **Protect…** nel suo menu.

Si apre il pannello laterale **Protect**. Attiva **Require Touch ID or your Mac password**. L'elemento, o tutto il contenuto di un Workspace o di una cartella, viene cifrato e nascosto a ricerca, Ivy e app collegate finché non lo sblocchi.

**Lock again after inactivity** stabilisce per quanto tempo un elemento sbloccato resta aperto senza attività: **Never**, **1 minute**, **5 minutes**, **15 minutes** o **1 hour**. **Lock now** lo blocca subito.

Alcune regole:

- Una nota che appartiene a una riunione è protetta tramite la riunione.
- Una nota o una riunione dentro una cartella bloccata è già protetta dal blocco di quella cartella.
- Per togliere la protezione, apri **Protection…** e disattiva l'interruttore. IndexOne ti chiede di confermare e di usare Touch ID o la password. Tutto viene decifrato e torna visibile.
- Un elemento protetto non si può eliminare né spostare finché non ne rimuovi la protezione.

La protezione è disponibile in On this Mac. Gli spazi Personal e quelli dell'organizzazione risiedono nel tuo account IndexOne e usano invece le regole di accesso dell'account. Vedi [Organizzazioni](/docs/organizations/).

## Sbloccare e bloccare di nuovo

Seleziona un elemento bloccato e scegli **Unlock**, poi usa Touch ID o la password del Mac. Un elemento resta sbloccato solo per la sessione in corso.

La barra laterale mostra quanti elementi protetti sono sbloccati, con **Lock all**. Bloccare una cartella blocca anche tutto ciò che contiene.

Le cartelle e gli elementi sbloccati si bloccano di nuovo da soli anche quando IndexOne rileva l'inizio di una condivisione dello schermo, anche se App lock è disattivato.

## Non è il Lock di una nota

Il lucchetto dell'editor, che rende una nota di sola lettura, è un'altra cosa. Non cifra nulla. Per cifrare una nota, proteggila come descritto sopra.

Per capire come funziona la protezione, vedi [Il modello di blocco](/docs/lock-model/).
