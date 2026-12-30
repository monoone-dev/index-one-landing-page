---
title: Conectar apps de IA con MCP
description: Deja que Claude, Codex u otra app de IA lean tus reuniones y notas de IndexOne, con un servidor en tu Mac o un token para tus espacios en la nube.
keywords: mcp, mis agentes, servidor mcp local, mcp remoto, claude desktop, claude code, codex, cursor, token, bearer, alcance de lectura, acceso de agentes, agents
---

Claude, Codex, Cursor y otras apps compatibles con MCP pueden buscar y leer tus reuniones y notas de IndexOne. No pueden cambiar nada. Usa el servidor local para lo que está en tu Mac y un token para Personal y las organizaciones en la nube.

## Conectar una app en tu Mac

1. En la app para Mac, abre Ajustes › Mis agentes.
2. En **Servidor MCP local**, elige **Iniciar**. En una instalación nueva, el servidor está apagado.
3. Elige **Copiar configuración**.
4. Pégala en la configuración de MCP de tu app de IA y reinicia esa app.

> [!WARNING]
> Una app conectada puede enviar lo que lee a su propio proveedor de IA. Conecta solo apps a las que confíes tus reuniones.

La configuración copiada lleva tu propia clave en lugar de `<your-token>`:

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

La clave abre tus reuniones a cualquier programa de tu Mac que la tenga, así que no la compartas. El servidor solo escucha en tu Mac y no se puede acceder a él desde internet. Funciona mientras IndexOne está abierto.

Si la tarjeta dice que otra app está usando el puerto, cierra esa app. IndexOne se conectará solo.

## Elegir qué puede leer la app

**Alcance de lectura**, en la misma tarjeta, tiene dos opciones:

- **En este Mac** limita las apps a lo que guardas en este Mac.
- **Lugares elegidos** da a cada lugar su propio interruptor.

«En este Mac» y Personal están activados hasta que los cambies. Las organizaciones están desactivadas hasta que las actives, y una app solo lee una cuando la pide por su nombre.

Las carpetas, notas y reuniones bloqueadas permanecen ocultas a las apps hasta que las desbloqueas. Mientras IndexOne está bloqueado, las apps no pueden leer nada. Consulta [Bloquear la app y las carpetas](/docs/app-lock/).

## Conectar una app a tus lugares en la nube

Esto funciona sin la app para Mac. La dirección del servidor es `https://api.index-one.io/mcp`.

1. En la [app web](https://app.index-one.io/), abre Ajustes › Mis agentes y elige **Nuevo token**.
2. Ponle un nombre, escoge qué lugares puede leer y cuándo caduca, y elige **Crear token**.
3. Copia la configuración para **Claude Code**, **Codex** o **Cursor & others**. El token solo se muestra una vez.

En Claude Code, el comando es así:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

La app solo ve los espacios que tú puedes abrir. **Cambiar** edita el nombre y los lugares del token, **Renovar** sustituye el token y **Revocar** corta de inmediato todas las apps que lo usan.

## Permitir agentes en una organización

Los propietarios y administradores deciden si los tokens pueden leer una organización. Abre Ajustes › Agentes de la organización y usa **Activar** o **Desactivar** junto a **MCP remoto**. **Lecturas recientes**, en la misma página, muestra quién leyó la organización mediante un agente, con qué herramienta y cuándo. Este ajuste no cambia el servidor local del Mac de nadie.

## Enseñar IndexOne a tu agente

La [guía para agentes](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md) y el [paquete de skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills) describen las herramientas disponibles, para que tu agente sepa cuándo preguntar a IndexOne.

Para que sea Ivy quien lea de otros servicios, consulta [Qué puede usar y recordar Ivy](/docs/ivy-tools/).
