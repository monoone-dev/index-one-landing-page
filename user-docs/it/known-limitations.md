---
title: Limitazioni note
description: Cosa IndexOne non fa o richiede per funzionare, dai requisiti di Mac e macOS alla durata delle registrazioni, memoria, account e controlli sulla privacy.
keywords: limitazioni note, requisiti, apple silicon, intel, macos, limite di registrazione, memoria, offline, mascheramento dei nomi, limiti
---

Questa pagina elenca, in modo chiaro, i limiti di IndexOne in cui potresti imbatterti. Ognuno è vero per l'app rilasciata.

## Mac e macOS

- IndexOne funziona sui Mac Apple Silicon (M1 o successivi) con macOS 13.4 o successivo. I Mac Intel non sono più supportati dalla 3.19. Vedi [Install and updates](/docs/install-and-updates/).
- Registrare lo schermo richiede macOS 14 o successivo e il plugin Screen recording. Sui sistemi più vecchi l'opzione è nascosta. Vedi [Screen recording](/docs/screen-recording/).

## Registrazione

- Una registrazione elaborata su questo Mac si ferma a 4 ore. IndexOne ti avvisa prima che raggiunga il limite.
- Una registrazione elaborata sui server di IndexOne, con Ivy on the web, si ferma a 2 ore.
- Quando lo spazio del tuo account IndexOne è pieno, i nuovi caricamenti e le nuove registrazioni nel tuo account si fermano finché non liberi spazio. Vedi [Storage](/docs/storage/).
- Se un'organizzazione disattiva l'elaborazione sui server di IndexOne, una registrazione salvata lì non riceve dal server né trascrizione né nota finché un proprietario o un amministratore non la riattiva.

## Ivy su questo Mac

- Ogni modello di Ivy richiede una quantità minima di memoria. Se il tuo Mac ne ha meno di quanta ne serve al modello, Settings › AI Models dice "This Mac doesn't have enough memory for Ivy". IndexOne sceglie un modello adatto alla memoria del tuo Mac. Vedi [AI models](/docs/ai-models/).
- I modelli vanno scaricati una volta prima di poter funzionare. Fino ad allora, Ivy on this Mac non è disponibile.

## Account e internet

- Gli spazi Personal e quelli delle organizzazioni richiedono l'accesso e una connessione la prima volta che si caricano. Dopo, la loro copia su questo Mac si apre offline, e le modifiche vengono inviate quando torni online.
- Ivy on the web richiede una connessione.
- Sfogliare e installare plugin e skill di Ivy richiede il tuo account IndexOne. I plugin installati continuano a funzionare offline.

## Controlli sulla privacy

- Il mascheramento dei nomi è disattivato finché non scarichi il suo modello, e copre solo i nomi in polacco e in inglese. Non può funzionare durante una registrazione. Vedi [Redaction and cloud processing](/docs/redaction/).
- Volti, scrittura a mano e qualsiasi altra cosa visibile in un'immagine non possono essere mascherati. Le immagini lasciano il Mac solo se attivi **Send note images to the AI model**, oppure se consenti a Claude Code o Codex di guardare le immagini di un video che importi. Negli spazi Personal e delle organizzazioni, Study notes e le domande sulle immagini inviano immagini o fotogrammi video selezionati al fornitore di IA nel cloud.
- Una volta consentita l'elaborazione cloud, in Settings non c'è un interruttore per tornare indietro. Per smettere, scegli Ivy on this Mac per ogni workspace.
- Il blocco dell'app non ferma la registrazione né le app collegate. Un'app IA collegata tramite il server MCP locale può comunque leggere i workspace che hai consentito mentre l'app è bloccata. Vedi [App lock and Touch ID](/docs/app-lock/).
- Blocchi e protezione sono disponibili solo in On this Mac, non negli spazi Personal o delle organizzazioni.

## Backup e passaggio a un nuovo Mac

- I backup escludono le cartelle bloccate, anche quando sono sbloccate per questa sessione. Cestino, attività ed elementi condivisi con te non sono inclusi. Tutto il resto viene salvato senza cifratura nella cartella che scegli. Vedi [Backups](/docs/backups/).
- La chiave che cifra la tua libreria resta nel Portachiavi del tuo vecchio Mac. Per passare a un nuovo Mac, crea un backup con **Restorable in IndexOne** attivo, poi ripristinalo sul nuovo Mac da Settings › Imports.
