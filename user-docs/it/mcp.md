---
title: Collegare app AI con MCP
description: Fai leggere a Claude, Codex o un’altra app AI le riunioni e le note di IndexOne, tramite un server sul Mac o un token per gli spazi cloud.
keywords: mcp, i miei agenti, server mcp locale, mcp remoto, claude desktop, claude code, codex, cursor, token, bearer, ambito di lettura, accesso agenti
---

Claude, Codex, Cursor e altre app che supportano MCP possono cercare e leggere le riunioni e le note in IndexOne. Non possono modificare nulla. Usa il server locale per ciò che è sul tuo Mac e un token per Personale e le organizzazioni nel cloud.

## Collegare un’app sul Mac

1. Nell’app per Mac, apri Impostazioni › I miei agenti.
2. Sotto **Server MCP locale**, scegli **Avvia**. In una nuova installazione il server è spento.
3. Scegli **Copia la configurazione**.
4. Incollala nella configurazione MCP della tua app AI e riavvia quell’app.

> [!WARNING]
> Un’app collegata può inviare ciò che legge al proprio fornitore di AI. Collega solo app a cui affideresti le tue riunioni.

La configurazione copiata contiene la tua chiave al posto di `<your-token>`:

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

La chiave apre le tue riunioni a qualsiasi programma sul Mac che la possieda, quindi tienila riservata. Il server ascolta solo sul tuo Mac e non è raggiungibile da internet. Funziona mentre IndexOne è in esecuzione.

Se la scheda dice che un’altra app usa la porta, chiudi quell’app. IndexOne si collega poi da solo.

## Scegliere cosa può leggere l’app

**Ambito di lettura** nella stessa scheda ha due opzioni:

- **Su questo Mac** limita le app a ciò che conservi su questo Mac.
- **Luoghi scelti** dà a ogni luogo il suo interruttore.

«Su questo Mac» e Personale sono attivi finché non li cambi. Le organizzazioni sono disattivate finché non le attivi, e un’app ne legge una solo quando la richiede per nome.

Cartelle, note e riunioni bloccate restano nascoste alle app finché non le sblocchi. Mentre IndexOne è bloccato, le app non possono leggere nulla. Vedi [Bloccare l’app e le cartelle](/docs/app-lock/).

## Collegare un’app ai luoghi cloud

Funziona anche senza l’app per Mac. L’indirizzo del server è `https://api.index-one.io/mcp`.

1. Nell’[app web](https://app.index-one.io/), apri Impostazioni › I miei agenti e scegli **New token**.
2. Dagli un nome, scegli quali luoghi può leggere e quando scade, poi scegli **Create token**.
3. Copia la configurazione per **Claude Code**, **Codex** o **Cursor & others**. Il token viene mostrato una sola volta.

Per Claude Code, il comando è questo:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

L’app vede solo gli spazi che puoi aprire. **Cambia** modifica nome e luoghi del token, **Renew** sostituisce il token e **Revoca** esclude subito ogni app che lo usa.

## Consentire gli agenti in un’organizzazione

Proprietari e amministratori decidono se i token possono leggere un’organizzazione. Apri Impostazioni › Agenti dell’organizzazione e usa **Attiva** o **Disattiva** accanto a **MCP remoto**. **Letture recenti**, nella stessa pagina, mostra chi ha letto l’organizzazione tramite un agente, con quale strumento e quando. Questa impostazione non cambia il server locale sui Mac delle persone.

## Insegnare IndexOne al tuo agente

La [guida per agenti](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md) e lo [skill pack](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills) descrivono gli strumenti disponibili, così il tuo agente sa quando chiedere a IndexOne.

Per far leggere a Ivy da altri servizi, vedi [Cosa può usare e ricordare Ivy](/docs/ivy-tools/).
