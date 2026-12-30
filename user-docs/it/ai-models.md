---
title: Scegliere la tua AI
description: Scegli quale AI scrive note e risposte in ogni luogo, da Ivy su questo Mac o sul web a Claude Code, Codex o un tuo server.
keywords: elaborazione, modelli ai, ivy su questo mac, ivy sul web, claude code, codex, elaborazione cloud, whisper, modello di trascrizione, scaricare ivy
---

Decidi quale AI scrive note e risposte e se ciò avviene sul tuo Mac. «Su questo Mac», Personale e ogni organizzazione mantengono la propria scelta.

![La pagina Elaborazione delle impostazioni: Ivy su questo Mac scrive il testo, con sotto le sezioni sul cloud e sulle immagini](shot:settings-ai "Impostazioni › Elaborazione")

## Cambiare l’AI di un luogo

1. Vai nel luogo tramite il selettore in cima alla barra laterale.
2. Apri Impostazioni › Elaborazione.
3. Accanto a **Chi scrive il testo**, scegli **Cambia**.
4. Scegli un’AI. IndexOne mostra cosa verrebbe inviato e dove, poi ti chiede di confermare.

La modifica vale dalla nota o domanda successiva. Ciò che hai già resta com’è. **Rivedi**, accanto a **Richiesta di prova**, mostra il percorso che fa ora il tuo testo.

## Cosa fa ogni scelta

| Scelta | Trascrizione | Note e risposte |
| --- | --- | --- |
| **Ivy su questo Mac** | Su questo Mac | Su questo Mac |
| **Ivy sul web** (solo Personale e organizzazioni) | Sui server di IndexOne | Sui server di IndexOne |
| **Claude Code** | Su questo Mac | Inviate a Claude Code |
| **Codex** | Su questo Mac | Inviate a Codex |
| **Server AI locale** (dopo che l’hai configurato) | Su questo Mac | Sul server che gestisci tu |

Ivy su questo Mac è la scelta predefinita. In Personale e nelle organizzazioni, un Mac senza memoria sufficiente parte con Ivy sul web.

Con Ivy su questo Mac, nulla va a un’AI esterna. In Personale o in un’organizzazione, la registrazione finita, la trascrizione e la nota vengono comunque salvate in quel luogo. [Cosa lascia il tuo Mac](/docs/data-flow/) dà il quadro completo.

## Scaricare Ivy

Ivy su questo Mac richiede un modello, che scarichi una volta. Apri Impostazioni › Elaborazione › Altro. La riga **Ivy su questo Mac** mostra la dimensione e il pulsante **Scarica**, oppure **Pronto** quando il modello è presente. Se il Mac non può eseguirlo, la riga lo dice.

## Usare Claude Code o Codex

Entrambi usano lo strumento a riga di comando installato sul tuo Mac e il tuo accesso in quello strumento.

1. Installa lo strumento e accedi. Codex deve essere la versione 0.147 o successiva.
2. Apri Impostazioni › Elaborazione › Altro e controlla la sua scheda sotto **Connessioni AI**. Se manca qualcosa, la scheda dice cosa fare.
3. Scegli lo strumento sotto **Chi scrive il testo**.
4. Se l’elaborazione cloud è disattivata, scegli **Consenti e usa**.

Questo permesso vale per entrambi gli strumenti in ogni luogo che li usa. Per ritirarlo, scegli **Disattiva** sotto **Elaborazione cloud**. Dopo, non possono scrivere nuove note o risposte finché non lo concedi di nuovo.

Email, numeri di telefono, numeri di carta e numeri di conto bancario vengono mascherati prima dell’invio. I nomi vengono mascherati solo quando è attivo il mascheramento dei nomi e il modello è già sul tuo Mac. Nella versione 3.42 questo modello non si può scaricare. Vedi [Oscuramento ed elaborazione cloud](/docs/redaction/).

## Scegliere il modello di trascrizione

Le trascrizioni create sul Mac usano Whisper. Apri Impostazioni › Audio e interlocutori per impostare la **Lingua parlata**, vedere il **Modello sul Mac** e scaricarne un altro. **File personale** permette di usare un file di modello Whisper che hai già.

## Quando un’organizzazione disattiva l’elaborazione

Proprietari e amministratori possono disattivare l’elaborazione sui server di IndexOne. Ivy sul web mostra allora «Disattivato dalla tua organizzazione» e non si può scegliere. L’elaborazione sul Mac continua a funzionare. Vedi [Personale e organizzazioni](/docs/organizations/).
