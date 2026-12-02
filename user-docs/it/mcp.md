---
title: Il server MCP locale e le app IA
description: Lascia che Claude e altre app IA leggano le tue riunioni: un server MCP di sola lettura sul Mac e uno remoto per gli spazi cloud, con un token personale.
keywords: mcp, server locale, mcp remoto, token mcp, claude desktop, claude code, app ia, configurazione, token bearer, sola lettura, workspace, organizzazioni, guida per agenti, skill pack, vault skills
---

IndexOne può avviare sul tuo Mac un piccolo server che permette ad app IA come Claude Desktop e Claude Code di leggere le tue riunioni e le tue note. Usa MCP, il Model Context Protocol. Il server è di sola lettura, ascolta solo su questo Mac ed è spento finché non lo attivi.

## Cos'è il server

- **Solo locale.** Ascolta su `127.0.0.1:8765`. Nulla è raggiungibile da internet, e le richieste indirizzate a qualsiasi altro nome host vengono rifiutate.
- **Di sola lettura.** Un'app IA può cercare e leggere le tue riunioni, mai scriverle o modificarle.
- **Protetto da una chiave.** Ogni richiesta deve includere la chiave privata presente nella tua configurazione.
- **Cosa succede dopo lo decide l'app che colleghi.** Il server risponde solo su questo Mac, ma un'app IA che legge le tue riunioni può inviare ciò che legge al proprio modello nel cloud. Collega solo app a cui affideresti quei contenuti.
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

## MCP remoto per i tuoi spazi cloud

Gli spazi Personal e delle organizzazioni vivono su IndexOne sul web e hanno un proprio server MCP di sola lettura su `https://api.index-one.io/mcp`. Funziona senza l'app per Mac.

1. In IndexOne sul web, apri Settings › Connectors e crea un token MCP personale. Scegli quali organizzazioni può leggere e quando scade.
2. Copia il token. Viene mostrato una sola volta.
3. Aggiungi il server alla tua app IA con il token. In Claude Code, per esempio:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

- Legge le riunioni, le trascrizioni, le note, i documenti, le persone e gli impegni che puoi leggere in quegli spazi, e non scrive mai.
- I contenuti che non puoi aprire e gli spazi con l'elaborazione IA disattivata restano invisibili.
- Un'organizzazione è leggibile solo finché i suoi proprietari e amministratori consentono l'accesso MCP. Per una nuova organizzazione è disattivato.
- Elimina o rigenera un token in Settings › Connectors per escludere subito un'app.

> [!WARNING]
> Chiunque abbia il token può leggere i contenuti che consente. Tienilo per te e non incollarlo mai in una issue o in una chat.

## Insegna IndexOne al tuo agente

Se usi Claude Code o un altro agente sulle tue note, dagli le due guide pubbliche del repository di IndexOne. Descrivono le convenzioni delle note di IndexOne e ogni strumento MCP, così l'agente interroga il server invece di cercare tra i file:

- La guida per agenti: [use-with-your-agent.md](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)
- Lo skill pack: [vault-skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)
