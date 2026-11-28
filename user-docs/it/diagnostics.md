---
title: Modalità sviluppatore e diagnostica
description: Attiva la modalità sviluppatore per leggere il log di IndexOne, filtrarlo e salvare un pacchetto diagnostico quando devi indagare su un problema.
keywords: modalità sviluppatore, log, log dell'app, pacchetto diagnostico, debug, crash, risoluzione dei problemi, conservazione, sessione precedente, mostra nel finder
---

La modalità sviluppatore è disattivata di default. Attivala quando qualcosa è andato storto e vuoi vedere cosa ha fatto davvero l'app. Non cambia nulla nel modo in cui IndexOne registra, trascrive o scrive le note.

## Attivare la modalità sviluppatore

In Settings › Developer, attiva **Developer mode**. Nella barra laterale compare un gruppo **Developer mode** con il log dell'app. Puoi anche scegliere **Open logs** nella riga **Logs** della stessa pagina.

## Il log dell'app

Il log è un elenco leggibile di ciò che IndexOne ha fatto mentre era in funzione: fasi, conteggi ed errori. Contiene ID e nomi delle fasi, mai il testo delle tue note, delle trascrizioni, i titoli o le chiavi.

- Passa dalla sessione **Current** a quella **Previous**. IndexOne conserva il log della sessione precedente, così un crash si può leggere dopo il riavvio, comprese le ultime parole di un'esecuzione andata in crash.
- Filtra per livello (**All**, **Errors**, **Warnings**, **Info**, **Debug**) o per testo del messaggio.
- Fai clic su una riga per vedere la voce completa, con ora, livello, destinazione, messaggio e testo grezzo, e **Copy entry**.
- Usa **Auto-refresh**, **Refresh**, **Copy**, **Reveal in Finder** o **Clear**.

## Per quanto tempo viene conservato il log

Il log resta solo su questo Mac. Il visualizzatore mostra le ultime 24 ore; le voci più vecchie restano solo nel file del log. Il file stesso elimina le voci più vecchie di sette giorni e non supera mai i 16 MB, a seconda di quale limite viene raggiunto per primo, così una sessione lunga o molto rumorosa non può riempire il disco.

## Il pacchetto diagnostico

**Save diagnostics bundle** nella pagina del log scrive un file di testo accanto ai log; **Reveal in Finder** apre quella cartella. Contiene:

- la versione dell'app, il sistema operativo e l'architettura del chip
- le impostazioni del log
- i nomi dei file dei modelli vocali presenti sul disco
- le voci del log della sessione corrente e di quella precedente

Legge solo i log e i nomi dei file dei modelli, mai le tue note, registrazioni o trascrizioni. Può comunque contenere percorsi di file del tuo Mac, che possono includere il tuo nome utente di macOS.

> [!WARNING]
> Non allegare il pacchetto diagnostico a una segnalazione o a una discussione pubblica. Descrivi lì il problema, oppure usa [Send feedback](/docs/feedback/). Se il team ha bisogno del pacchetto, te lo chiederà in privato.

Il file resta sul tuo Mac. Esce solo se scegli tu di inviarlo.
