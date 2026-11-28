---
title: Local AI server
description: Deja que un modelo que ejecutas tú mismo en Ollama, LM Studio, oMLX o llama.cpp escriba las notas y respuestas de IndexOne, en este Mac o en tu propia red.
keywords: local ai server, ollama, lm studio, omlx, llama.cpp, compatible con openai, margen de contexto, clave de api, llavero, probar conexión, cargar modelos, servidor en red
---

Si ya ejecutas tus propios modelos, IndexOne puede usarlos. La sección Local AI server permite que Ollama, LM Studio, oMLX, llama.cpp u otro servidor compatible con OpenAI escriba tus notas y las respuestas de Ivy. Ivy sigue siendo la opción por defecto; esta es una opción avanzada que está desactivada hasta que la configuras.

## Configurarlo

1. Abre Settings › AI Models y despliega **Local AI server (advanced)** al final.
2. Escribe la **Address** del servidor. Las habituales son:

   | Servidor | Dirección |
   | --- | --- |
   | Ollama | `http://localhost:11434` |
   | LM Studio | `http://localhost:1234` |
   | oMLX | `http://localhost:8000` |

3. Si tu servidor la pide, escribe su **API key (optional)**.
4. Escribe el nombre de un **Model**, o elige **Load models** y selecciona uno de los que ofrece el servidor.
5. Define el **Context allowance**.
6. Elige **Test connection** y después **Save**.

Una vez guardado, la sección muestra **On**, y **Local AI server** pasa a ser una opción más en **AI in this workspace**. Elígelo en cada workspace donde quieras usarlo; consulta [La IA en cada workspace](/docs/ai-models/). Para dejar de usarlo, elige **Turn off**.

La transcripción sigue haciéndose en este Mac con Whisper. El servidor escribe las notas y las respuestas.

## Context allowance

El context allowance es la cantidad de texto que el modelo puede leer a la vez: su ventana de contexto, la misma idea que `num_ctx` en Ollama. El valor mínimo es 16K (16 384 tokens), para que una solicitud de nota siempre quepa; el valor por defecto es 32K.

- Ollama recibe tu context allowance con cada solicitud.
- En otros servidores, carga el modelo con una ventana de al menos ese tamaño.

Una reunión larga se condensa por partes para ajustarse al margen, en lugar de cortarse. El espacio que queda para la transcripción se calcula a partir de la solicitud real, incluidas tus notas escritas y las notas relacionadas. Si el servidor detiene una nota al llegar a su límite de longitud, IndexOne la marca como incompleta y no la guarda.

## API key

El campo API key es para servidores que piden una, como oMLX con una clave de API configurada. La clave se guarda en el llavero (Keychain) de tu Mac, nunca en los ajustes de IndexOne, y solo se envía a la dirección que escribiste. Si cambias la dirección, vuelve a escribir la clave. **Remove key** la elimina.

## Test connection

Cuando el servidor responde, Test connection muestra el modelo y el tiempo de respuesta, por ejemplo «Connected · your-model answered in 850 ms». Cuando algo falla, te dice qué pasó:

| Mensaje | Qué hacer |
| --- | --- |
| Your local AI server didn't answer. | Comprueba que está en marcha y que la dirección y el puerto son correctos. |
| Your local AI server asks for an API key. | Escríbela en el campo API key. |
| Your local AI server refused the API key. | Copia la clave de los ajustes del servidor y vuelve a escribirla. |
| Your local AI server doesn't have this model. | Pulsa Load models y elige uno de los que ofrece. |
| Your local AI server ran out of memory for this model. | Reduce el context allowance o elige un modelo más pequeño. |
| Your local AI server redirected to another address. | Escribe la dirección a la que redirige. |
| Something answers at this address, but it isn't an Ollama or OpenAI-compatible AI server. | Comprueba el puerto. |
| Your local AI server answered with an error. | Su propia ventana o su registro explica por qué. |

## Un servidor en este Mac o en tu red

A dónde va tu texto depende solo de la dirección.

- **En este Mac** (`localhost`, `127.0.0.1` o `::1`): nada sale de tu Mac. La opción del workspace dice «Nothing goes to an outside AI.»
- **En cualquier otro punto de tu red**: IndexOne lo trata como una IA externa. La sección avisa de que el texto de las reuniones se enviará a ese host, y debes marcar **Send meeting text to** ese host antes de poder guardar. Los nombres se enmascaran antes; consulta [Redacción](/docs/redaction/).

IndexOne se conecta solo a la dirección que escribiste y confirmaste. No sigue redirecciones ni usa un proxy de tu entorno, así que el texto de las reuniones y la clave de API nunca llegan a otro host.

> [!NOTE]
> Las notas antiguas escritas con el antiguo proveedor Ollama aparecen con la etiqueta «Ollama on this Mac». La sección Local AI server llegó en la versión [3.17.1](/changelog/#v3.17.1); las claves de API y los mensajes de prueba detallados, en la [3.17.2](/changelog/#v3.17.2).
