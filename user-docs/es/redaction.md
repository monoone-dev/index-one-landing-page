---
title: Redacción y procesamiento en la nube
description: Qué elimina IndexOne del texto antes de enviarlo a Claude Code, Codex o un servidor de IA en red, cómo funciona el enmascaramiento de nombres y qué se envió.
keywords: redacción, procesamiento en la nube, consentimiento, enmascaramiento de nombres, correos electrónicos, números de teléfono, números de tarjeta, claude code, codex, qué sale de este mac
---

Antes de que un texto vaya a una IA en la nube, IndexOne le quita los datos personales y después los vuelve a poner en tus notas. No se envía nada a Claude Code ni a Codex hasta que permites el procesamiento en la nube una vez, y cada llamada queda registrada en Analytics.


Para los planes y las cuotas en la nube, consulta [Planes y facturación](/docs/plans-and-billing/). El contenido estándar en la nube se guarda y se procesa en servidores que el operador puede leer, sin cifrado de extremo a extremo. Los bloqueos locales del Mac no cambian ese límite. El enmascaramiento por patrones no es una anonimización completa.

## Cuándo se aplica la redacción

La redacción se ejecuta en este Mac antes de enviar texto a:

- **Claude Code**, a través del programa `claude` de tu Mac, que lo envía a Anthropic;
- **Codex**, a través del programa `codex` de tu Mac, que lo envía a OpenAI;
- un **Local AI server** en una dirección que no está en este Mac.

Cubre las transcripciones, las notas, tus preguntas, el glosario y el contexto que se envía con ellos. Las búsquedas de los conectores (búsqueda web, Jira, Slack, Notion, ClickUp) envían solo tu consulta, redactada de la misma manera.

**Ivy on this Mac** y un Local AI server en este Mac mantienen todo aquí, así que no hace falta eliminar nada. **Ivy on the web** funciona de otra forma: tus grabaciones van a los servidores de IndexOne, que generan la transcripción y la nota. Consulta [Qué sale de tu Mac](/docs/data-flow/).

## Qué se elimina

IndexOne sustituye lo siguiente por marcadores de posición antes de que el texto salga:

- direcciones de correo electrónico;
- números de tarjeta y de cuenta bancaria;
- números de teléfono.

Cuando vuelve la respuesta o la nota, IndexOne pone otra vez los valores reales, así que tus notas se leen con normalidad.

Las fechas y los importes se conservan, de modo que una nota sigue indicando cuándo vence algo y cuánto cuesta.

## Enmascaramiento de nombres

Por defecto, los nombres de las personas **no** se eliminan. La búsqueda por patrones no puede encontrar nombres de forma fiable, así que sin el enmascaramiento de nombres salen del Mac junto con la transcripción.

Para enmascarar también los nombres, abre Settings › Privacy & Security y elige **Turn on name masking (download model)**. IndexOne descarga una sola vez un modelo pequeño; la descarga no envía contenido de reuniones. El modelo se ejecuta en este Mac y sustituye los nombres de personas, en polaco y en inglés, antes de que salga cualquier texto. Cuando está listo, la página muestra **Name masking on**.

![La página de ajustes Privacy & Security con las secciones sobre lo que se elimina antes de que salga el texto y el procesamiento en la nube](shot:settings-privacy "Lo que se elimina antes de que salga el texto, el enmascaramiento de nombres y el procesamiento en la nube")

### Durante una grabación

El modelo de enmascaramiento de nombres no puede ejecutarse mientras grabas. Si le preguntas algo a una IA en la nube durante una grabación, IndexOne no envía la pregunta y te lo dice. Puedes volver a preguntar después de la grabación, o elegir **Send without name masking** para esa única pregunta. Una llamada así se marca como **Names not masked** en Analytics.

## Permiso de procesamiento en la nube

Claude Code y Codex permanecen desactivados hasta que permites el procesamiento en la nube una vez. Elige **Allow cloud processing** en Settings › Privacy & Security › Cloud processing, o en el aviso que IndexOne muestra la primera vez que hace falta una IA en la nube. Entonces la página muestra **Cloud processing allowed**. Preguntarle a Ivy on the web requiere el mismo permiso.

Puedes seguir usando Ivy on this Mac sin nada de nube.

### Detener el procesamiento en la nube

IndexOne 3.19 no tiene un interruptor para retirar el permiso. Para dejar de enviar texto a una IA en la nube, elige **Ivy on this Mac** en Settings › AI Models › AI in this workspace, en cada workspace que use Claude Code, Codex o Ivy on the web. Consulta [Modelos de IA](/docs/ai-models/).

Una solicitud que ya esté en camino puede completarse igualmente.

## Imágenes en las notas

IndexOne lee en este Mac el texto que hay dentro de las imágenes de tus notas. Ese texto viaja con la nota como el resto de su texto y se redacta de la misma manera.

Las imágenes en sí se quedan en este Mac, salvo que actives **Send note images to the AI model** en Settings › Privacy & Security › Images in notes. Está desactivado por defecto. Cuando está activado, las imágenes van a Claude Code:

- en Ask, hasta cuatro imágenes de las notas por las que preguntas, como copias más pequeñas sin metadatos;
- en las notas de reunión, hasta 36 fotogramas de la grabación de pantalla de la reunión.

Los rostros, la escritura a mano y cualquier otra cosa visible en una imagen no se pueden enmascarar como el texto. Codex e Ivy on this Mac reciben solo el texto reconocido en este Mac.

## Archivado automático

Cuando una IA en la nube archiva una nota por ti, recibe tu instrucción, el título del elemento, hasta tres etiquetas, su mes y su tipo, y los nombres de tus carpetas. Nunca recibe transcripciones, notas completas ni audio.

## Ver lo que se envió

Analytics tiene un panel **What leaves this Mac**. Para los últimos 7, 30 o 90 días muestra:

- **Cloud calls** y **Tokens sent**;
- cuántos correos electrónicos, números de teléfono, tarjetas y nombres se eliminaron;
- los tokens **By model** y **By day**;
- **Recent calls**, con el destino, el workspace, el modelo, las imágenes enviadas y la marca **Names not masked**.

El panel registra recuentos, tamaños y destinos, nunca el texto que se envió. Consulta [Gráfico y analíticas](/docs/graph-and-analytics/).
