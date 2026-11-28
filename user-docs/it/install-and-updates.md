---
title: Installazione e aggiornamenti
description: Scarica e verifica il DMG di IndexOne, installalo, tienilo aggiornato con gli aggiornamenti nell'app e sposta la libreria su un nuovo Mac.
keywords: installazione, download, dmg, sha256, checksum, aggiornamento, aggiornamento software, intel, apple silicon, nuovo mac, migrare, ripristino, murmur
---

IndexOne arriva come DMG firmato e, dalla versione 3.8, si aggiorna da solo dall'interno dell'app. Questa pagina spiega la prima installazione, gli aggiornamenti e il passaggio a un nuovo Mac.

## Download

Scarica l'ultimo DMG e `SHA256SUMS.txt` dall'[ultima release](https://github.com/monoone-dev/index-one-landing-page/releases/latest). Il DMG è firmato e notarizzato da Apple.

IndexOne 3.31 funziona sui Mac Apple Silicon (M1 o successivi) con macOS 13.4 o successivo.

### Verificare il download

Metti il DMG e `SHA256SUMS.txt` nella stessa cartella, apri Terminale in quella cartella ed esegui:

```
shasum -a 256 -c SHA256SUMS.txt
```

La riga del DMG deve terminare con `OK`. Se non è così, elimina il file e scaricalo di nuovo.

## Installazione

1. Apri il DMG. Si apre come finestra di installazione.
2. Trascina IndexOne su Applicazioni.
3. Apri IndexOne da Applicazioni.

Il primo avvio mostra una breve configurazione. Scegli il modello vocale e l'IA per On this Mac e puoi attivare i modelli di Ivy sul dispositivo. [La tua prima registrazione](/docs/first-recording/) ti guida passo dopo passo.

## Aggiornamenti

Dalla versione 3.8, IndexOne si aggiorna dall'interno dell'app. Non devi più scaricare a mano ogni release.

- **Settings › About › Software update** ha **Check for updates**. Quando esiste una nuova versione, lo dice, con un link alle note di rilascio.
- **Download** scarica l'aggiornamento e ne controlla la firma. Quando compare "Signature verified. Ready to install.", scegli **Install update**.
- Quando l'aggiornamento è installato, scegli **Restart now**, oppure riavvia più tardi.

IndexOne ti avvisa anche quando un aggiornamento è consigliato o obbligatorio.

Prima termina qualsiasi registrazione o elaborazione. IndexOne non installa né si riavvia mentre una è in corso.

IndexOne chiede inoltre a GitHub, una volta all'avvio, se esiste una versione più recente. La richiesta non invia note, riunioni né nulla di ciò che hai scritto, ma indica il nome dell'app e la versione che usi. Disattivala con **Check for updates on launch** in Settings › Privacy & Security. **Check for updates** in Settings › About continua a funzionare in ogni caso.

> [!NOTE]
> Se usi una versione precedente alla 3.8, scarica a mano il DMG attuale una sola volta. Le versioni successive arrivano nell'app.

### Mac Intel

Dalla versione 3.19, IndexOne funziona solo su Apple Silicon (M1 o successivi). I Mac Intel non sono più supportati. La versione 3.18.0 è stata l'ultima a funzionare sui Mac Intel, e l'aggiornamento nell'app propone nuove versioni solo su un Mac supportato.

### Aggiornare da Murmur

Prima della versione 3.0, IndexOne si chiamava Murmur. Se hai ancora Murmur.app, IndexOne si installa accanto e apre la stessa libreria: note, registrazioni, cartelle, impostazioni e chiavi del Keychain restano dove sono. Le due app non possono essere in esecuzione insieme. Una volta avviato IndexOne, puoi eliminare Murmur.app.

Una libreria più vecchia può richiedere anche una **Ivy engine migration** una tantum. IndexOne mostra un avviso quando serve, e la migrazione si trova anche in Settings › About.

## Passare a un nuovo Mac

Ciò che si sposta dipende da dove vive il tuo lavoro.

- **Personal e organizzazioni** vivono nel tuo account IndexOne. Accedi sul nuovo Mac e si aprono lì, con una copia nuova su quel Mac.
- **On this Mac** vive solo sul tuo Mac precedente. Spostalo con un backup ripristinabile.

Per spostare On this Mac:

1. Sul tuo Mac precedente, apri Settings › Backups e crea un backup con **Restorable in IndexOne** attivo.
2. Copia la cartella `index-one.backup` sul nuovo Mac.
3. Sul nuovo Mac, apri Settings › Imports › IndexOne backup e scegli quella cartella. Un backup ripristinabile ricostruisce spazi, progetti, cartelle, note e riunioni com'erano.
4. Tieni la libreria del Mac precedente finché non hai controllato che sia arrivato tutto.

> [!WARNING]
> Un backup esclude le cartelle bloccate, il Cestino, le attività e gli elementi condivisi con te. Se vuoi spostare una cartella, togline il blocco prima del backup. Vedi [Backup](/docs/backups/).

Se IndexOne trova una libreria cifrata di cui non riesce a leggere la chiave, cosa che di solito succede dopo aver copiato una libreria su un nuovo Mac, si rifiuta di creare una nuova chiave, così nessuna riunione diventa illeggibile. In quel caso ripristina da un backup come descritto sopra.
