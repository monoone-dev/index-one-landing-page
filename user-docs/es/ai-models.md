---
title: La IA en cada espacio de trabajo
description: Elige una IA por espacio de trabajo en Settings › AI Models: Ivy en este Mac, Ivy en la web, Claude Code, Codex o tu propio servidor de IA local.
keywords: modelos de ia, ia en este espacio de trabajo, ivy en este mac, ivy en la web, claude code, codex, servidor de ia local, whisper, transcripción, descargar ivy, procesamiento de ia de la organización
---

Cada espacio de trabajo de IndexOne tiene un único ajuste de IA. Esa elección decide quién genera la transcripción, la nota y las respuestas de Ivy para todo lo que hay en ese espacio. Se configura en Settings › AI Models.

## Una elección por espacio de trabajo

Settings › AI Models empieza con **AI in this workspace**. Su subtítulo indica a qué espacio se aplica, por ejemplo "Applies only to On this Mac." Cambia de espacio en el selector de espacios para configurar los demás: On this Mac, Personal y cada una de tus organizaciones conservan su propia elección.

La elección se usa para la transcripción, las notas, Ask Ivy, las personas y los temas, los datos, la traducción y el asistente durante la reunión.

![La página de ajustes AI Models con Ivy on this Mac seleccionado para On this Mac, la fila de descarga de Ivy on this Mac y la sección Local AI server contraída](shot:settings-models "Settings › AI Models para On this Mac")

## Las opciones y adónde va tu texto

Cada opción lleva una insignia que indica dónde se hace el trabajo.

| Opción | Dónde se ofrece | Qué ocurre |
| --- | --- | --- |
| Ivy on this Mac | Todos los espacios | Se genera en este Mac. En On this Mac, nada sale hacia una IA externa. En Personal o en una organización, la grabación, la transcripción y la nota se guardan después en ese espacio, sin IA externa. |
| Ivy on the web | Personal y organizaciones | Las grabaciones se envían a los servidores de IndexOne, que generan la transcripción, la nota y las respuestas. |
| Claude Code | Todos los espacios | Se transcribe en este Mac. Las notas y las respuestas se envían a Claude Code, con los datos censurados antes. |
| Codex | Todos los espacios | Se transcribe en este Mac. Las notas y las respuestas se envían a Codex, con los datos censurados antes. |
| Local AI server | Todos los espacios, una vez configurado | Se transcribe en este Mac. Un modelo que ejecutas tú mismo escribe las notas y las respuestas. Consulta [Servidor de IA local](/docs/local-ai-server/). |

Ivy on this Mac es la opción predeterminada. En Personal o en una organización, un Mac sin memoria suficiente para Ivy empieza con Ivy on the web.

Claude Code y Codex se configuran una sola vez en Settings › Connectors, en **AI connections**, y después puedes elegirlos en cualquier espacio. Una opción que aún no está lista muestra **Needs setup**. Antes de que la primera solicitud salga de este Mac, IndexOne te pide tu permiso una sola vez, y todas las solicitudes se censuran antes. Consulta [Censura de datos](/docs/redaction/) y [Qué sale de tu Mac](/docs/data-flow/).

- **Claude Code** usa la herramienta de línea de comandos de Claude instalada en tu Mac. En Connectors puedes indicar a IndexOne otro binario de Claude; IndexOne te pide confirmación antes de usar un programa nuevo.
- **Codex** usa la herramienta de línea de comandos de Codex que tienes instalada. Si su tarjeta indica que falta configuración, ejecuta `codex login` en Terminal. Cada solicitud es efímera, y las herramientas de Codex, la lectura del espacio de trabajo, la búsqueda web y los conectores están desactivados.

> [!NOTE]
> Ollama, la API de Anthropic, la pasarela de IA y la transcripción con Parakeet se eliminaron como proveedores independientes en la [3.15](/changelog/#v3.15.0). Ollama y servidores similares volvieron mediante la sección Local AI server en la [3.17.1](/changelog/#v3.17.1). Si un espacio usaba alguno de los proveedores eliminados, ahora usa Ivy on this Mac, e IndexOne te lo avisa una vez.

## Descargar Ivy

Ivy on this Mac necesita su modelo en tu Mac. La aplicación no incluye nada. Debajo de las opciones del espacio, la fila **Ivy on this Mac** muestra su estado:

- **Not downloaded**, con el tamaño y un botón **Download**.
- Una barra de progreso mientras se descarga.
- **Ready**, con el tamaño en disco, cuando ya está instalado.
- "This Mac doesn't have enough memory for Ivy." en un Mac que no puede ejecutarlo.

Cuando Ivy está listo, la fila también indica el modelo que usa para las notas y las respuestas, con su cuantización y su ventana de contexto. Después de la descarga, Ivy on this Mac funciona sin conexión a la red.

## Transcripción con Whisper

Cuando un espacio genera sus transcripciones en este Mac (todas las opciones excepto Ivy on the web), Whisper transcribe la voz en tu Mac. Elige el idioma y el modelo de transcripción en Settings › Transcription. El modelo se descarga una vez y se reutiliza en todas las grabaciones. También puedes indicar a IndexOne tu propio archivo de modelo Whisper en **Custom model file**.

Con Ivy on the web, es el servidor de IndexOne quien genera la transcripción.

## Procesamiento de IA en una organización

Una organización tiene un único ajuste **AI processing** para todos sus espacios, incluidos los nuevos. Los propietarios y los administradores lo cambian en Settings › Organization › General.

Cuando una organización desactiva el procesamiento en los servidores de IndexOne:

- Ivy on the web muestra "Turned off by your organization" y no se puede elegir.
- Un espacio que usaba Ivy on the web pasa a Ivy on this Mac, e IndexOne te lo avisa una vez.
- Una grabación guardada en un espacio que se procesa en el servidor no recibe transcripción ni nota hasta que un propietario o administrador vuelva a activar el procesamiento.

Consulta [Organizaciones](/docs/organizations/) para el resto de los ajustes de la organización.
