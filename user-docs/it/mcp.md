---
title: Il server MCP locale e le app IA
description: Lascia che Claude Desktop, Claude Code e altre app IA leggano le tue riunioni di IndexOne tramite un server MCP di sola lettura che gira solo sul tuo Mac.
keywords: mcp, server locale, claude desktop, claude code, app ia, configurazione, token bearer, sola lettura, workspace, organizzazioni, guida per agenti, skill pack, vault skills
---

IndexOne può avviare sul tuo Mac un piccolo server che permette ad app IA come Claude Desktop e Claude Code di leggere le tue riunioni e le tue note. Usa MCP, il Model Context Protocol. Il server è di sola lettura, ascolta solo su questo Mac ed è spento finché non lo attivi.

## Cos'è il server

- **Solo locale.** Ascolta su `127.0.0.1:8765`. Nulla è raggiungibile da internet, e le richieste indirizzate a qualsiasi altro nome host vengono rifiutate.
- **Di sola lettura.** Un'app IA può cercare e leggere le tue riunioni, mai scriverle o modificarle.
- **Protetto da una chiave.** Ogni richiesta deve includere la chiave privata presente nella tua configurazione.
- **Rispetta i blocchi.** Le riunioni in una cartella bloccata restano nascoste alle app IA, a meno che tu non abbia sbloccato quella cartella in IndexOne, e le copie di Personal e delle tue organizzazioni non sono leggibili mentre IndexOne stesso è bloccato. Vedi [The lock model](/docs/lock-model/).

Le app IA possono cercare riunioni, trascrizioni, note e documenti importati, per parole o per significato. Possono leggere la nota, la trascrizione e gli argomenti di una riunione, elencare gli impegni aperti, creare un riepilogo di tutto ciò che riguarda una persona o un progetto, e sfogliare i tuoi workspace, le cartelle di note, i progetti e le attività dell'organizzazione.

## Attivarlo

1. Apri Settings › Connectors e trova **Local server for Claude**.
2. Attiva **Turn on the local server**. Claude Desktop e Claude Code possono collegarsi solo mentre è attivo.
3. Sotto **Config**, scegli **Copy config**.
4. Aggiungila alla configurazione di Claude, poi riavvia Claude.

La configurazione copiata ha questo aspetto, con la tua chiave al posto del segnaposto:

```json
{
  "mcpServers": {
    "index-one": {
      "type": "http",
      "url": "http://127.0.0.1:8765",
      "headers": {
        "Authorization": "Bearer <your-token>"
      }
    }
  }
}
```

> [!WARNING]
> La configurazione contiene una chiave privata del tuo server locale. Chiunque la abbia può leggere le tue riunioni, quindi tienila per te e non incollarla mai in una segnalazione o in una chat.

Se la scheda dice che un'altra app sta usando la porta, chiudi quell'app. IndexOne si collega da solo, senza bisogno di riavviare.

## Scegliere quali workspace possono leggere le app IA

Sotto **Workspaces Claude can read**, ogni workspace ha il proprio interruttore: On this Mac (note e riunioni archiviate su questo Mac), Personal e ciascuna delle tue organizzazioni.

- On this Mac e Personal sono attivi, a meno che tu non li disattivi.
- **Le organizzazioni sono disattivate** finché non le attivi.
- Un'app IA legge un'organizzazione solo quando la indica nella sua richiesta.

Se un'app IA usava un'organizzazione prima della [3.17](/changelog/#v3.17.0), attiva di nuovo quell'organizzazione.

## Programmi che IndexOne avvia

Prima che IndexOne avvii un programma per tuo conto, come un nuovo percorso verso Claude Code impostato in Settings › Connectors, ti chiede di confermare in una finestra che indica il nome del programma. Se rispondi di no, non viene eseguito nulla.

## Insegna IndexOne al tuo agente

Se usi Claude Code o un altro agente sulle tue note, dagli le due guide pubbliche del repository di IndexOne. Descrivono le convenzioni delle note di IndexOne e ogni strumento MCP, così l'agente interroga il server invece di cercare tra i file:

- La guida per agenti: [use-with-your-agent.md](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)
- Lo skill pack: [vault-skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)
