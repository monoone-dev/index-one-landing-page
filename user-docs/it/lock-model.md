---
title: Il modello di blocco
description: Come IndexOne cifra la tua libreria, come una cartella bloccata aggiunge una seconda chiave, cosa mostra ancora un elemento bloccato e cosa resta nascosto finché non lo sblocchi.
keywords: modello di blocco, cifratura, cartella bloccata, protetto, portachiavi, touch id, sqlcipher, aes-256-gcm, condivisione schermo, nascosto
---

Tutto ciò che si trova in On this Mac è cifrato quando è a riposo. Un Workspace, una cartella, una nota o una riunione bloccati aggiungono un secondo livello con una chiave propria, che viene rilasciata solo con Touch ID o con la password del Mac. Questa pagina spiega entrambi i livelli e cosa mostra ancora un elemento bloccato.

![La barra laterale con un Workspace bloccato chiamato Personal, che mostra solo il suo nome e un pulsante Unlock](shot:spaces-locked "Un Workspace bloccato mostra il suo nome e nient'altro")

## Due livelli di cifratura

**La libreria.** IndexOne conserva la tua libreria in un database cifrato con SQLCipher. La sua chiave è custodita nel Portachiavi del tuo Mac e viene letta all'avvio di IndexOne, senza richiesta di Touch ID.

**Gli elementi bloccati.** Quando proteggi un Workspace, una cartella, una nota o una riunione, il suo contenuto viene cifrato di nuovo con AES-256-GCM, usando una chiave per quella cartella o quell'elemento. Quella chiave è a sua volta protetta da una chiave nel tuo Portachiavi che viene rilasciata solo con Touch ID o con la password del Mac. Come proteggere e sbloccare gli elementi è spiegato in [App lock and Touch ID](/docs/app-lock/).

Ogni parte cifrata è legata alla cartella e alla riunione a cui appartiene, quindi non può essere spostata in un altro posto e letta lì.

## Cosa viene cifrato in un elemento bloccato

- Le note e il loro testo.
- Le trascrizioni e le cronologie delle riunioni.
- L'audio registrato.
- Il video dello schermo, con la cronologia dei titoli delle finestre, se hai registrato lo schermo.
- I file e le immagini allegati alle note.

Prima di eliminare la copia leggibile, IndexOne decifra ciò che ha appena scritto e verifica che corrisponda. Se il Mac si blocca mentre sta bloccando, il tuo contenuto non va perso.

## Cosa mostra un elemento bloccato

- Un Workspace o una cartella bloccati mostrano il loro nome nella barra laterale e nient'altro. Aprirli ti dice che sono bloccati e propone **Unlock**.
- Una nota o una riunione bloccate compaiono come **Protected** al posto del titolo, e anche una scheda aperta ne nasconde il titolo.
- I tag delle riunioni in una cartella bloccata restano nascosti finché non la sblocchi.
- Il Cestino indica quanti dei suoi elementi appartengono a una cartella bloccata, ma non quali sono.

## Cosa resta nascosto finché non sblocchi

Finché un elemento è bloccato, il suo contenuto viene escluso da:

- ricerca e Ask;
- Ivy;
- il grafo e le persone e gli argomenti che IndexOne trova;
- le app IA collegate tramite il server MCP locale;
- i backup. Le cartelle bloccate sono sempre escluse da un backup, anche quando sono sbloccate per questa sessione.

IndexOne non scrive note in una cartella bloccata. Una registrazione la cui cartella è bloccata aspetta che tu la sblocchi prima di essere elaborata.

## Lo sblocco vale per questa sessione

Lo sblocco decifra l'elemento solo per questa sessione. Si blocca di nuovo quando lo blocchi a mano, dopo il tempo di inattività che hai scelto, quando l'app si blocca e quando chiudi la finestra o esci da IndexOne. Il blocco elimina le copie leggibili. Il contenuto cifrato sottostante non cambia.

Quando IndexOne rileva che è iniziata una condivisione dello schermo, blocca di nuovo ogni cartella ed elemento sbloccato, così lo schermo condiviso non li mostra.

## Se una chiave va persa

Se la chiave di una cartella bloccata non può essere letta, la cartella propone **Can't unlock? Reset this folder…**. Il ripristino elimina definitivamente le note, le trascrizioni e gli audio bloccati della cartella, e IndexOne procede solo se la chiave non può davvero essere recuperata.

Quando passi a un nuovo Mac, la chiave della libreria non viene trasferita. Crea un backup con **Restorable in IndexOne** attivo in Settings › Backups sul tuo vecchio Mac, poi ripristinalo da Settings › Imports sul nuovo. Vedi [Backups](/docs/backups/).

## Dove si applica il modello di blocco

Blocchi e protezione si applicano a On this Mac. Gli spazi Personal e quelli delle organizzazioni sono archiviati nel tuo account IndexOne, e chi può aprirli si stabilisce lì. La loro copia su questo Mac è cifrata. Vedi [What leaves your Mac](/docs/data-flow/).
