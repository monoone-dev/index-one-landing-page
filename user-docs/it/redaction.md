---
title: Oscuramento ed elaborazione cloud
description: Consenti o ferma l’elaborazione cloud, scopri cosa IndexOne rimuove dal testo prima che vada a un’AI esterna e cosa non può nascondere.
keywords: oscuramento, redaction, elaborazione cloud, mascheramento dei nomi, email, numeri di telefono, carte, iban, claude code, codex, immagini, chiamate ai modelli
---

Quando usi un’AI fuori dal tuo Mac, IndexOne rimuove prima dal testo certi dati personali. Questa pagina mostra come consentire o fermare quel traffico e cosa sfugge all’oscuramento.

![La pagina Elaborazione con l’AI attuale, l’elaborazione cloud e le impostazioni delle immagini](shot:settings-ai "Impostazioni › Elaborazione")

## Consentire o fermare l’elaborazione cloud

Claude Code e Codex non funzionano finché non consenti l’elaborazione cloud.

1. Apri Impostazioni › Elaborazione.
2. Accanto a **Chi scrive il testo**, scegli **Cambia** e seleziona un’AI.
3. Leggi dove sono conservate le note, cosa riceve l’AI e cosa viene rimosso.
4. Scegli **Consenti e usa**.

Il permesso copre Claude Code e Codex in ogni luogo che li usa. Per ritirarlo, scegli **Disattiva** sotto **Elaborazione cloud**. Non si possono creare nuove note e risposte con loro finché non lo concedi di nuovo. Puoi invece passare a **Ivy su questo Mac**.

**Rivedi** accanto a **Richiesta di prova** mostra in qualsiasi momento il percorso attuale.

## Cosa viene sempre rimosso

IndexOne cerca questi schemi e li sostituisce prima dell’invio:

- indirizzi email
- numeri di telefono
- numeri di carta
- numeri di conto bancario

I valori veri vengono reinseriti nella nota o nella risposta sul tuo Mac. Date e importi vengono inviati, perché servono a un riepilogo.

Vale per Claude Code, Codex, [un tuo server AI](/docs/local-ai-server/) su un altro computer e le ricerche nei servizi collegati. Con Ivy su questo Mac non viene inviato nulla, quindi non viene rimosso nulla.

Ivy sul web funziona diversamente: le registrazioni vanno ai server di IndexOne così come sono. Vedi [Cosa lascia il tuo Mac](/docs/data-flow/).

## I nomi

> [!WARNING]
> Nella versione 3.42 il modello di mascheramento dei nomi non si può scaricare, quindi non puoi attivarlo per la prima volta. Aspettati che i nomi vengano inviati a un’AI esterna. Se un nome non deve lasciare il tuo Mac, usa Ivy su questo Mac.

Il mascheramento dei nomi funziona ancora sui Mac che hanno già il modello. Trova i nomi nei testi in polacco e in inglese e può non riconoscerne alcuni. L’interruttore è **Nascondi e-mail e nomi prima dell’invio** in Impostazioni › Elaborazione. Le email vengono rimosse sia che sia attivo sia che non lo sia.

Su quei Mac il mascheramento si sospende durante una registrazione. Una domanda fatta in quel momento viene trattenuta. Scegli **Invia senza mascheramento dei nomi** per inviarla comunque, oppure tienila fino alla fine della registrazione.

## Le immagini

Il testo nelle immagini viene letto sul Mac e inviato con il testo della nota, dopo la rimozione degli stessi schemi.

Le immagini restano sul Mac, salvo che tu attivi **Invia le immagini delle note al modello AI**, che funziona con Claude Code, oppure consenta le immagini di un video che importi. Nulla all’interno di un’immagine può essere mascherato, compresi volti, grafia e nomi su una slide.

## Controllare cosa è stato rimosso

Passa a **Su questo Mac** e apri Impostazioni › Chiamate ai modelli. **Schemi rimossi** mostra il totale. **Dettagli** accanto a una chiamata elenca quante email, numeri di telefono, carte e nomi sono stati rimossi, e indica quando i nomi non sono stati mascherati.

## Cosa non può fare l’oscuramento

L’oscuramento nasconde degli schemi. Non rende anonimo un testo: ruoli, nomi di aziende, progetti e il racconto stesso possono ancora identificare qualcuno. Anche un modo insolito di scrivere un numero può sfuggire. Per le riunioni delicate, tieni il lavoro in «Su questo Mac» con Ivy su questo Mac.
