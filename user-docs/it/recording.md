---
title: Registrazione e trascrizione
description: Come IndexOne registra il microfono e, con la cattura dell'audio di sistema attiva e il permesso di macOS concesso, l'altro lato di una chiamata, trascrive con Whisper sul tuo Mac in modalità locale o sui server di IndexOne in modalità server, mostra i sottotitoli in tempo reale e recupera una registrazione non riuscita.
keywords: registrazione, trascrizione, whisper, sottotitoli in tempo reale, audio di sistema, microfono, me others, elabora dopo, recupera registrazione, rigenera la nota, limite di quattro ore, eco, interlocutori
---

IndexOne registra il tuo microfono e, con la cattura dell'audio di sistema attiva e il permesso di macOS concesso, l'altro lato della chiamata, li trasforma in un'unica trascrizione e poi fa scrivere la nota a Ivy. In modalità locale, IndexOne trascrive la registrazione sul tuo Mac con Whisper. In modalità di elaborazione sui server (Ivy on the web), la trascrizione viene creata sui server di IndexOne. Questa pagina spiega cosa succede mentre registri, quali impostazioni lo influenzano e cosa fare quando una registrazione non diventa una nota.

![Una registrazione in corso con Ivy che risponde a una domanda accanto alla trascrizione in tempo reale](shot:record-ivy "Registrazione con la trascrizione in tempo reale a destra e Ask Ivy aperto sopra la nota")

## Due flussi, una trascrizione

IndexOne registra separatamente due fonti:

- **Me**: il tuo microfono. Scegli quale in Settings › Audio & Capture › Microphone. "System default" segue l'ingresso di macOS. Un dispositivo scelto torna a quello predefinito se viene scollegato.
- **Others**: il suono della chiamata sul tuo Mac, da Zoom, Meet, Teams o qualsiasi altra app. Attivalo o disattivalo con **Capture system audio** in Settings › Audio & Capture. La prima volta, macOS ti chiede di consentire IndexOne in Screen & System Audio Recording.

Ogni flusso viene trascritto da solo e i due vengono uniti in base al tempo in un'unica trascrizione Me / Others.

> [!TIP]
> Usa le cuffie quando catturi l'audio di sistema. Con gli altoparlanti, anche le voci degli altri partecipanti arrivano al tuo microfono. Se registri comunque con gli altoparlanti, **Remove speaker echo from recordings** in Settings › Audio & Capture elimina le loro voci dalla traccia del tuo microfono dopo ogni registrazione, sul tuo Mac.

## Avviare e fermare

Avvia una registrazione dalla schermata Record, dalla barra di registrazione mobile o dall'icona di IndexOne nella barra dei menu. La barra può essere staccata dalla finestra principale, così resta sopra la tua chiamata.

Prima di iniziare, la riga **Saves to** nella schermata Record mostra dove va la registrazione (On this Mac, Personal o uno spazio in un'organizzazione), un'etichetta che indica dove vengono create trascrizione e nota e per quanto tempo puoi registrare. La prima volta che registri, IndexOne ti ricorda di avvisare tutti i partecipanti alla riunione che viene registrata. Per registrare in uno spazio, vedi [Organizations](/docs/organizations/).

Quando fermi la registrazione, scegli:

- **Stop and create the note now**: IndexOne completa la trascrizione e Ivy scrive la nota.
- **Process later**: la registrazione aspetta su questo Mac nella Processing queue (Browse › Processing queue). Usa **Process now** per una registrazione o **Process all** per tutte. Non viene scritto né inviato nulla finché non la elabori.

Puoi continuare a lavorare mentre una registrazione lunga viene trascritta.

> [!NOTE]
> Nello spazio «Su questo Mac» (On this Mac) una singola registrazione è limitata a 4 ore. Una registrazione elaborata sui server di IndexOne si ferma dopo 2 ore, e una salvata in un'organizzazione dopo 2 ore per impostazione predefinita. IndexOne ti avvisa qualche minuto prima del limite, poi ferma la registrazione e scrive la nota. Quando registri nel tuo account, il tempo rimasto può essere limitato anche dal tuo spazio di archiviazione.

### Avvio a mani libere

Con **Voice trigger** attivo (Settings › Audio & Capture), di' "start recording" e IndexOne parte. Quando è inattivo, ascolta con il tuo modello Whisper, sul tuo Mac.

## Trascrizione

In modalità locale, IndexOne trascrive la registrazione sul tuo Mac con Whisper. In modalità di elaborazione sui server (Ivy on the web), la trascrizione viene creata sui server di IndexOne. Per la trascrizione sul tuo Mac, in Settings › Transcription:

- **Language**: Auto-detect, oppure una sola lingua forzata. Forzarla aiuta quando parli quasi sempre una sola lingua, perché il rilevamento automatico può sbagliare sulle clip brevi.
- **Model**: IndexOne consiglia una dimensione adatta al tuo Mac e la scarica una sola volta. **Show every size** elenca le altre. I modelli più grandi sono più precisi e più lenti.
- **Custom model file**: indica a IndexOne un tuo file di modello Whisper.

Extra facoltativi in Settings › Audio & Capture:

- **Smart speech detection** salta i silenzi per trascrizioni più pulite e rapide. Consigliato.
- **Keep high-fidelity masters** conserva un file separato a qualità piena per il microfono e per l'audio di sistema. Circa raddoppia lo spazio su disco che occupa una riunione. Esportali dal menu More della riunione con **Export master (mic)…** e **Export master (system)…**.
- **Split "Others" into individual speakers** etichetta le persone dall'altra parte come Speaker 1, 2, 3. È sperimentale, richiede l'audio di sistema e la prima volta scarica circa 40 MB di modelli.
- **Recognise speakers across meetings** riconosce lo stesso interlocutore nelle riunioni successive, sul tuo Mac. È sperimentale e va attivato di proposito, e conserva l'impronta vocale dei partecipanti remoti. **Forget** ne elimina una, **Forget all** le elimina tutte.

## Sottotitoli in tempo reale

Mentre registri, il pannello **Live transcript** mostra i sottotitoli mentre le persone parlano. Provengono da un piccolo modello di sottotitoli sul dispositivo che IndexOne scarica insieme al tuo modello di trascrizione. IndexOne non esegue mai un modello grande in tempo reale, per tenere fresco il tuo Mac. Lo stato del pannello mostra di chi può seguire la voce, per esempio **Me + Others** o **Me only**.

I sottotitoli sono solo un'anteprima. La trascrizione salvata viene creata dalla registrazione completa dopo che hai fermato. Se i sottotitoli si fermano, vanno in pausa per far raffreddare il Mac o vengono nascosti perché una cartella è bloccata, la registrazione stessa continua. **Restart captions** riprova.

Il pannello può anche tradurre i sottotitoli man mano che arrivano. Scegli una lingua nel menu **Translate** in alto nel pannello. Vedi [Languages and translation](/docs/languages/).

Ivy può rispondere alle domande durante la riunione. Vedi [Meet Ivy](/docs/ivy/#ivy-while-you-record).

## Quando la cattura va storta

IndexOne te lo dice sullo schermo invece di andare avanti in silenzio:

- Se l'audio di sistema si interrompe inaspettatamente, IndexOne lo dice e continua a registrare il tuo microfono, così sai che l'altro lato potrebbe mancare.
- Se un problema di dispositivo o di archiviazione ferma l'audio, IndexOne conserva ciò che è stato registrato e scrive la nota a partire da quello.
- Una registrazione senza voce dice "Nothing to send — no speech was recorded" e resta su questo Mac.

### Una registrazione che non è diventata una nota

Il tuo audio non viene eliminato quando qualcosa va storto. Viene rimosso solo dopo che è stata creata una nota.

- **Transcribe again**: la trascrizione non è stata completata, ma la registrazione è ancora sul disco. Eseguila di nuovo per ottenere trascrizione e nota.
- **Recover recording**: la riunione è finita con un errore ma ha ancora il suo audio. IndexOne lo trascrive e scrive la nota. Se fallisce di nuovo, mostra il motivo, e **Copy error** lo copia per una segnalazione.
- **Generate note again**: la trascrizione è pronta ma la nota non è riuscita. Scrive la nota a partire dalla trascrizione salvata senza trascrivere di nuovo la registrazione.

**Settings › Storage › Recordings to recover** elenca le registrazioni conservate che non hanno una riunione. **Recover** ne trasforma una in una riunione con trascrizione e nota. **Export as WAV** salva una copia nella cartella Download e non modifica mai l'originale. L'elenco compare solo quando c'è qualcosa da recuperare.

## Pagine correlate

- [Your first recording](/docs/first-recording/)
- [The Screen recording plugin](/docs/screen-recording/)
- [Storage](/docs/storage/): limiti sullo spazio usato dalle registrazioni.
- [Shortcuts](/docs/shortcuts/)
