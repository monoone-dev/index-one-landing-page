---
title: El servidor MCP local y las apps de IA
description: Permite que Claude Desktop, Claude Code y otras apps de IA lean tus reuniones de IndexOne mediante un servidor MCP de solo lectura que se ejecuta solo en tu Mac.
keywords: mcp, servidor local, claude desktop, claude code, apps de ia, configuración, token bearer, solo lectura, espacios de trabajo, organizaciones, guía para agentes, paquete de skills, vault skills
---

IndexOne puede ejecutar en tu Mac un pequeño servidor que permite a apps de IA como Claude Desktop y Claude Code leer tus reuniones y notas. Usa MCP, el Model Context Protocol. El servidor es de solo lectura, escucha únicamente en este Mac y está desactivado hasta que lo actives.

## Qué es el servidor

- **Solo local.** Escucha en `127.0.0.1:8765`. Nada de lo que contiene es accesible desde internet, y se rechazan las solicitudes dirigidas a cualquier otro nombre de host.
- **Solo lectura.** Una app de IA puede buscar y leer tus reuniones, pero nunca escribirlas ni modificarlas.
- **Protegido por una clave.** Cada solicitud debe incluir la clave privada de tu configuración.
- **Respeta los bloqueos.** Las reuniones de una carpeta bloqueada permanecen ocultas para las apps de IA a menos que hayas desbloqueado esa carpeta en IndexOne, y las copias de Personal y de tus organizaciones no se pueden leer mientras el propio IndexOne está bloqueado. Consulta [El modelo de bloqueo](/docs/lock-model/).

Las apps de IA pueden buscar en reuniones, transcripciones, notas y documentos importados, por palabras o por significado; leer la nota, la transcripción y los temas de una reunión; enumerar los compromisos abiertos; crear un resumen de todo lo relativo a una persona o un proyecto; y explorar tus espacios de trabajo, carpetas de notas, proyectos y tareas de la organización.

## Actívalo

1. Abre Settings › Connectors y busca **Local server for Claude**.
2. Activa **Turn on the local server**. Claude Desktop y Claude Code solo pueden conectarse mientras esté activado.
3. En **Config**, elige **Copy config**.
4. Añádela a tu configuración de Claude y reinicia Claude.

La configuración copiada tiene este aspecto, con tu propia clave en lugar del marcador:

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
> La configuración contiene una clave privada de tu servidor local. Quien la tenga puede leer tus reuniones, así que no la compartas y no la pegues nunca en una incidencia ni en un chat.

Si la tarjeta indica que otra app está usando el puerto, cierra esa app; IndexOne se conecta por sí solo, sin necesidad de reiniciar.

## Elige qué espacios de trabajo pueden leer las apps de IA

En **Workspaces Claude can read**, cada espacio de trabajo tiene su propio interruptor: On this Mac (notas y reuniones almacenadas en este Mac), Personal y cada una de tus organizaciones.

- On this Mac y Personal están activados a menos que los desactives.
- **Las organizaciones están desactivadas** hasta que las actives.
- Una app de IA solo lee una organización cuando la nombra en su solicitud.

Si una app de IA usaba una organización antes de la [3.17](/changelog/#v3.17.0), vuelve a activar esa organización.

## Programas que inicia IndexOne

Antes de que IndexOne inicie un programa en tu nombre, por ejemplo una nueva ruta a Claude Code definida en Settings › Connectors, te pide confirmación en un cuadro de diálogo que nombra el programa. Si dices que no, no se ejecuta nada.

## Enseña IndexOne a tu agente

Si usas Claude Code u otro agente sobre tus notas, dale las dos guías públicas del repositorio de IndexOne. Describen las convenciones de notas de IndexOne y todas las herramientas MCP, de modo que el agente consulta al servidor en lugar de buscar en archivos:

- La guía para agentes: [use-with-your-agent.md](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)
- El paquete de skills: [vault-skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)
