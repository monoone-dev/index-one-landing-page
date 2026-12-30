---
title: Installare e aggiornare IndexOne
description: Installa IndexOne sul Mac, verifica il download, tieni aggiornata l’app e sposta note e riunioni da un vecchio Mac a uno nuovo.
keywords: installare, download, dmg, checksum, aggiornamento, controlla versione, riavvio, aggiornamento obbligatorio, nuovo mac, backup, ripristino, apple silicon
---

Questa pagina mostra come installare IndexOne, tenerlo aggiornato e spostare il lavoro su un nuovo Mac. Serve un Mac con chip Apple silicon (M1 o successivo) e macOS 13.4 o successivo. Non esiste una versione per Mac con chip Intel.

## Installazione

1. Scarica il file `.dmg` dall’[ultima versione](https://github.com/monoone-dev/index-one-landing-page/releases/latest).
2. Apri il file e trascina IndexOne nella cartella **Applicazioni**.
3. Apri IndexOne da Applicazioni.
4. Segui la configurazione. Vedi [La tua prima registrazione](/docs/first-recording/).

### Verifica il download

Questo passaggio è facoltativo. Ogni versione include un file chiamato `SHA256SUMS.txt`. Salvalo nella stessa cartella del `.dmg`, apri Terminale in quella cartella ed esegui:

```bash
shasum -a 256 --ignore-missing -c SHA256SUMS.txt
```

La riga del `.dmg` deve terminare con `OK`. In caso contrario, elimina il file e scaricalo di nuovo.

## Aggiornamento

1. Apri Impostazioni › Aggiornamenti.
2. Scegli **Controlla versione**.
3. Se c’è una versione più recente, scegli **Scarica**. IndexOne controlla la firma del file.
4. Scegli **Installa aggiornamento**.
5. Quando sei pronto, scegli **Riavvia ora**.

Prima porta a termine eventuali registrazioni o elaborazioni. IndexOne non installa e non si riavvia mentre una è in corso. Per leggere cosa è cambiato, scegli **Novità** nella stessa pagina.

### Controllo all’avvio dell’app

Vai in Impostazioni › Aggiornamenti › **Altro** e usa **Verifica gli aggiornamenti all’avvio**. Quando è attivo, IndexOne chiede a GitHub a ogni avvio, una volta, se c’è una nuova versione. La richiesta identifica l’app e la sua versione. Non contiene nessuno dei tuoi contenuti.

### Quando IndexOne ti chiede di aggiornare

A volte una fascia in alto dice che è disponibile una nuova versione. Scegli **Aggiorna e riavvia** per fare tutto in un solo passaggio.

Se la tua versione non funziona più con IndexOne, vedi **Aggiorna IndexOne per continuare**. Anche lì scegli **Aggiorna e riavvia**. Le tue note restano sul Mac. Una registrazione in corso non viene interrotta: il messaggio aspetta che tu la termini.

Se l’aggiornamento non riesce, scarica l’ultima versione e installala sopra quella vecchia.

## Passare a un nuovo Mac

Il lavoro in Personale e nelle organizzazioni è nel tuo account. Accedi sul nuovo Mac per vederlo. Per il lavoro in **Su questo Mac**, fai una copia e ripristinala.

Sul vecchio Mac:

1. Apri Impostazioni › Copie ed esportazione.
2. Scegli una cartella che puoi spostare sul nuovo Mac, per esempio su un disco esterno.
3. Imposta il formato **Markdown + struttura**. Gli altri formati non possono ricostruire le cartelle.
4. Scegli **Salva una copia**.

Sul nuovo Mac:

1. Installa IndexOne e completa la configurazione.
2. Apri Impostazioni › Importa dati e scegli **Backup di IndexOne**.
3. Scegli **Scegli e analizza** e seleziona la cartella con la copia.
4. Controlla il riepilogo, poi avvia il ripristino.

> [!WARNING]
> La copia esclude le registrazioni audio e dello schermo, le attività, il cestino e le cartelle protette. Prima di crearla, esporta le registrazioni che vuoi conservare e rimuovi la protezione dalle cartelle che vuoi portare con te. Controlla il nuovo Mac prima di cancellare quello vecchio.

Vedi [Backup](/docs/backups/) per saperne di più su copie e formati.

## Eseguire di nuovo la configurazione

Per ripetere la configurazione del primo avvio, apri Impostazioni › Aggiornamenti › **Altro** e scegli **Esegui di nuovo la configurazione**.
