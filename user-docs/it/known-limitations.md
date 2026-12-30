---
title: Limiti noti
description: Cosa richiede IndexOne e dove si ferma, tra versioni di Mac e macOS, durata delle registrazioni, mascheramento dei nomi, blocchi e uso offline.
keywords: limiti noti, requisiti, apple silicon, macos, limite di registrazione, durata video, memoria, offline, mascheramento dei nomi, backup
---

Controlla questa pagina prima di affidarti a IndexOne per qualcosa di importante, o quando sul tuo Mac manca una funzione.

## Mac e macOS

- IndexOne richiede un Mac con Apple Silicon (M1 o successivo) e macOS 13.4 o successivo. Non funziona sui Mac Intel.
- La [registrazione dello schermo](/docs/screen-recording/) richiede macOS 14 o successivo.
- Ivy su questo Mac richiede memoria sufficiente. Se la tua non basta, Impostazioni › Elaborazione › Altro dice **Questo Mac non ha memoria sufficiente per Ivy.** Lì puoi scegliere un’altra AI. Vedi [Scegliere la tua AI](/docs/ai-models/).

## Durata delle registrazioni

| Cosa registri o importi | Durata massima |
| --- | --- |
| Una registrazione in «Su questo Mac», o in Personale quando la trascrizione la crea il Mac | 4 ore |
| Una registrazione elaborata sui server di IndexOne | 2 ore |
| Una registrazione salvata in un’organizzazione | 2 ore |
| Un video importato | 2 ore |

IndexOne ti avvisa 10 minuti prima che una registrazione raggiunga il limite. Per una riunione più lunga, termina la registrazione e avviane un’altra. Poco spazio nell’account può ridurre ancora il tempo.

## Privacy

- **I nomi vengono inviati all’AI esterna.** Nella versione 3.42 il modello di mascheramento dei nomi non si può scaricare, quindi il mascheramento funziona solo sui Mac che lo hanno già. Anche lì può non riconoscere dei nomi. Vedi [Oscuramento ed elaborazione cloud](/docs/redaction/).
- **Le immagini non si possono mascherare.** Se consenti l’invio di immagini, volti, grafia e testo al loro interno vanno così come sono.
- **I contenuti dell’account non sono cifrati end-to-end.** Vedi [Cosa lascia il tuo Mac](/docs/data-flow/).

## Blocchi

- Le cartelle protette funzionano solo in «Su questo Mac».
- Bloccare l’app non ferma una registrazione in corso.
- La condivisione dello schermo viene rilevata dalle finestre di app note, quindi può sfuggire.
- Una cartella protetta si apre solo con la chiave nel Portachiavi di quel Mac. Se la chiave va persa, il contenuto non si può recuperare. Vedi [Bloccare l’app e le cartelle](/docs/app-lock/).

## Backup

- I backup escludono audio, registrazioni dello schermo, attività, cestino e cartelle protette.
- I file di backup non sono cifrati.
- Non ci sono backup pianificati. Vedi [Backup](/docs/backups/).

## Lavorare offline

- «Su questo Mac» funziona offline una volta scaricati i modelli, purché usi Ivy su questo Mac.
- Personale e le organizzazioni richiedono una connessione la prima volta. Dopo puoi aprire offline la copia sul Mac, e le modifiche vengono inviate quando torni online.
- Claude Code, Codex, Ivy sul web e i servizi collegati richiedono una connessione.

## Luoghi con account

- Quando lo spazio dell’account è pieno, le nuove registrazioni e i caricamenti sull’account vengono sospesi. Vedi [Spazio di archiviazione](/docs/storage/).
- Le fonti nelle risposte di Ivy mostrano l’orario nella registrazione solo in Personale e nelle organizzazioni. In «Su questo Mac» una fonte apre la registrazione senza orario.
