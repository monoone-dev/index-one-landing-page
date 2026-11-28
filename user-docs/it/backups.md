---
title: Backup e Health Check
description: Fai il backup di tutto ciò che è su questo Mac in Markdown semplice, ripristinalo su questo Mac o su uno nuovo e controlla che tutto funzioni.
keywords: backup, ripristino, ripristinabile in indexone, markdown, front matter, index-one.backup, nuovo mac, health check, permessi, modelli, database cifrato
---

Settings › Backups conserva una copia completa e leggibile dei tuoi dati come semplici file Markdown. Settings › Health Check mostra a colpo d'occhio se tutto ciò che serve a IndexOne funziona.

## Fare il backup di tutto

Scegli **Create backup** in Settings › Backups e seleziona una cartella. IndexOne salva al suo interno una cartella `index-one.backup`. Ogni backup è una nuova cartella con la data, quindi i backup precedenti non vengono mai sovrascritti.

Un backup contiene:

- **Meetings**: ogni nota di riunione e la sua trascrizione completa.
- **Notes**: le tue note e i tuoi documenti, con la struttura delle cartelle.
- **Images**: tutte le immagini, collegate dalle note che le usano.

Tutto viene scritto come semplici file `.md`, con il front matter YAML della nota e i `[[wikilinks]]` tra le note, così puoi aprirlo con qualsiasi app Markdown.

Il cestino, le attività e gli elementi condivisi con te non sono inclusi. Le cartelle bloccate vengono sempre escluse, anche se le hai sbloccate per la sessione in corso.

Durante l'operazione IndexOne mostra l'avanzamento, poi il numero di file e il punto in cui sono stati salvati, con **Show in Finder**. **Your backups** elenca i backup precedenti.

### Ripristinabile in IndexOne

Lascia attivo **Restorable in IndexOne** per rendere il backup ripristinabile. Viene aggiunto un file `index-one-backup.json` che registra i tuoi Spaces, progetti, cartelle, note e riunioni con le relative trascrizioni. Senza di esso, il backup contiene solo i file `.md`: leggibili in qualsiasi app, ma importandoli le note tornano senza la struttura dei workspace e senza le riunioni.

## Ripristinare un backup

Apri Settings › Imports e scegli **Restore an IndexOne backup**. Seleziona la cartella `index-one.backup` (viene usato il backup più recente al suo interno) oppure una singola cartella con la data. Prima che venga scritto qualsiasi cosa, vedi cosa succederà.

- Un backup fatto con **Restorable in IndexOne** attivo ricostruisce esattamente i tuoi Spaces, progetti, cartelle e riunioni, con ogni trascrizione al suo posto. Le cartelle già presenti qui con lo stesso nome vengono riutilizzate, quindi nulla viene duplicato.
- Qualsiasi altro backup torna in una nuova cartella **Restored from backup**: le note vanno nelle cartelle dei rispettivi workspace, le note di riunione e le trascrizioni in una cartella **Meetings**, e le immagini vengono ricollegate. Nulla di ciò che hai già viene sovrascritto.

Per le altre fonti di importazione, vedi [Importazione ed esportazione](/docs/imports-and-export/).

### Passare a un nuovo Mac

La tua libreria è cifrata con una chiave conservata sul tuo Mac. Per passare a un nuovo Mac, crea un backup sul vecchio con **Restorable in IndexOne** attivo, poi ripristinalo sul nuovo da Settings › Imports. Tieni la libreria del vecchio Mac finché non hai controllato quella del nuovo.

Se IndexOne trova una libreria cifrata la cui chiave non riesce a leggere, non crea una nuova chiave, così nessuna riunione diventa illeggibile, e ti spiega questi passaggi.

## Health Check

Settings › Health Check parte quando lo apri e di nuovo quando scegli **Run again**. Un riepilogo in alto dice se tutto ciò che conta è collegato, se qualcosa richiede la tua attenzione o se qualcosa di importante non funziona. I controlli sono raggruppati in **Needs attention**, **Working** e **Optional**.

Controlla:

- il database cifrato e la sua integrità
- le chiavi del motore Ivy
- il fornitore di IA per le note
- la connessione per le altre app (il [server MCP locale](/docs/mcp/))
- l'accesso al tuo account
- l'accesso al microfono, la registrazione dello schermo e dell'audio di sistema e l'accesso al calendario
- il modello di trascrizione vocale, il modello Ivy sul dispositivo, il modello di ricerca semantica e il modello per mascherare i nomi

I plugin installati possono aggiungere i propri controlli; il plugin Screen recording controlla il suo permesso.

Per la maggior parte delle righe è disponibile una soluzione. Per un permesso mancante ci sono **Allow** oppure **Open System Settings**, mentre per un modello o un'impostazione mancante c'è un pulsante che apre la sezione giusta di Settings. Se il controllo del database trova un problema, ti chiede di fare un backup prima che cambi qualsiasi altra cosa.
