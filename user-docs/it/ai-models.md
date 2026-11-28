---
title: L'IA in ogni workspace
description: Scegli una sola IA per workspace in Settings › AI Models: Ivy su questo Mac, Ivy sul web, Claude Code, Codex o il tuo server IA locale.
keywords: modelli ia, ia in questo workspace, ivy su questo mac, ivy sul web, claude code, codex, server ia locale, whisper, trascrizione, scaricare ivy, elaborazione ia organizzazione
---

Ogni workspace di IndexOne ha un'unica impostazione per l'IA. Questa scelta decide chi crea la trascrizione, la nota e le risposte di Ivy per tutto ciò che si trova in quel workspace. La imposti in Settings › AI Models.

## Una scelta per workspace

Settings › AI Models inizia con **AI in this workspace**. Il sottotitolo indica il workspace a cui si applica, per esempio "Applies only to On this Mac." Per impostare gli altri, cambia workspace nel selettore degli spazi: On this Mac, Personal e ciascuna delle tue organizzazioni hanno ognuno la propria scelta.

La scelta vale per trascrizione, note, Ask Ivy, persone e argomenti, fatti, traduzione e assistente durante la riunione.

![La pagina delle impostazioni AI Models con Ivy on this Mac selezionata per On this Mac, la riga di download di Ivy on this Mac e la sezione Local AI server chiusa](shot:settings-models "Settings › AI Models per On this Mac")

## Le scelte e dove vanno i tuoi testi

Ogni scelta ha un'etichetta che indica dove avviene l'elaborazione.

| Scelta | Dove è disponibile | Cosa succede |
| --- | --- | --- |
| Ivy on this Mac | Ogni workspace | Tutto viene creato su questo Mac. In On this Mac nulla va a un'IA esterna. In Personal o in un'organizzazione, registrazione, trascrizione e nota vengono poi salvate in quel workspace, senza alcuna IA esterna. |
| Ivy on the web | Personal e organizzazioni | Le registrazioni vanno ai server di IndexOne, che creano trascrizione, nota e risposte. |
| Claude Code | Ogni workspace | Trascrizione su questo Mac. Note e risposte vanno a Claude Code, prima oscurate. |
| Codex | Ogni workspace | Trascrizione su questo Mac. Note e risposte vanno a Codex, prima oscurate. |
| Local AI server | Ogni workspace, dopo che ne hai configurato uno | Trascrizione su questo Mac. Un modello che esegui tu stesso scrive note e risposte. Vedi [Local AI server](/docs/local-ai-server/). |

Ivy on this Mac è la scelta predefinita. In Personal o in un'organizzazione, un Mac che non ha abbastanza memoria per Ivy parte invece con Ivy on the web.

Claude Code e Codex si configurano una sola volta in Settings › Connectors, sotto **AI connections**, e poi puoi sceglierli in qualsiasi workspace. Una scelta non ancora pronta mostra **Needs setup**. Prima che la prima richiesta lasci questo Mac, IndexOne ti chiede il permesso una tantum, e ogni richiesta viene prima oscurata. Vedi [Redaction](/docs/redaction/) e [What leaves your Mac](/docs/data-flow/).

- **Claude Code** usa lo strumento da riga di comando di Claude installato sul tuo Mac. In Connectors puoi indicare a IndexOne un altro file eseguibile di Claude. IndexOne ti chiede di confermare prima di usare un nuovo programma.
- **Codex** usa lo strumento da riga di comando di Codex che hai installato. Se la sua scheda dice che serve la configurazione, esegui `codex login` nel Terminale. Ogni richiesta è effimera, e gli strumenti di Codex, la lettura del workspace, la ricerca web e i connettori sono disattivati.

> [!NOTE]
> Ollama, l'API di Anthropic, l'AI gateway e la trascrizione Parakeet sono stati rimossi come provider separati nella [3.15](/changelog/#v3.15.0). Ollama e server simili sono tornati con la sezione Local AI server nella [3.17.1](/changelog/#v3.17.1). Se un workspace usava uno dei provider rimossi, ora usa Ivy on this Mac, e IndexOne te lo comunica una sola volta.

## Scaricare Ivy

Ivy on this Mac ha bisogno del suo modello sul tuo Mac. Nell'app non è incluso nulla. Sotto le scelte del workspace, la riga **Ivy on this Mac** mostra il suo stato:

- **Not downloaded**, con la dimensione e un pulsante **Download**.
- Una barra di avanzamento durante il download.
- **Ready**, con lo spazio occupato su disco, quando è tutto a posto.
- "This Mac doesn't have enough memory for Ivy." su un Mac che non può eseguirlo.

Quando Ivy è pronta, la riga indica anche il modello usato per note e risposte, con la sua quantizzazione e la finestra di contesto. Dopo il download, Ivy on this Mac funziona anche senza rete.

## Trascrizione con Whisper

Quando un workspace crea le trascrizioni su questo Mac (ogni scelta tranne Ivy on the web), la voce viene trascritta da Whisper, sul tuo Mac. Scegli la lingua e il modello di trascrizione in Settings › Transcription. Il modello viene scaricato una volta sola e riutilizzato per ogni registrazione. Puoi anche indicare a IndexOne un tuo file di modello Whisper in **Custom model file**.

Con Ivy on the web, la trascrizione la crea invece il server di IndexOne.

## Elaborazione IA in un'organizzazione

Un'organizzazione ha un'unica impostazione **AI processing** per tutti i suoi spazi, compresi quelli nuovi. Proprietari e amministratori la modificano in Settings › Organization › General.

Quando un'organizzazione disattiva l'elaborazione sui server di IndexOne:

- Ivy on the web mostra "Turned off by your organization" e non si può scegliere.
- Un workspace che usava Ivy on the web passa a Ivy on this Mac, e IndexOne te lo comunica una sola volta.
- Una registrazione salvata in uno spazio elaborato sul server non riceve trascrizione né nota finché un proprietario o un amministratore non riattiva l'elaborazione.

Per le altre impostazioni dell'organizzazione, vedi [Organizations](/docs/organizations/).
