---
title: Conoce a Ivy
description: Ivy es el asistente de IA de IndexOne. Pregúntale por tus reuniones y notas, mira las fuentes de cada respuesta y úsalo durante una grabación.
keywords: ivy, preguntar a ivy, asistente, preguntas, fuentes, historial de conversaciones, notas fijadas, ámbito, espacios, modelo, qwen, ventana de contexto, en directo, durante las reuniones, frase de activación, sugerencias proactivas
---

Ivy es el asistente de IA de IndexOne. Escribe tus notas de reunión, responde preguntas sobre todo lo que has grabado y escrito, y trabaja dentro del editor de notas. Cada respuesta se basa en tus propias reuniones y notas y muestra de dónde viene.

![Ask Ivy con una respuesta, sus Sources y el historial de conversaciones a la derecha](shot:ask "Ask Ivy: la respuesta, sus fuentes y tus conversaciones anteriores, lado a lado")

## Qué IA ejecuta a Ivy

Cada lugar (On this Mac, Personal o una organización) tiene un ajuste de IA en Settings › AI Models, que se usa para las notas, Ask, la traducción y todo lo demás que Ivy hace allí:

- **Ivy on this Mac**: un modelo que se ejecuta en tu Mac. Nada sale de él. Es la opción por defecto.
- **Ivy on the web**: para Personal y las organizaciones, Ivy se ejecuta en el servidor de IndexOne.
- **Claude Code** o **Codex**: tu propia herramienta de IA en la nube. El texto se redacta en tu Mac antes de salir.
- **Local AI server**: un modelo que ejecutas tú mismo, por ejemplo en Ollama o LM Studio.

Settings › AI Models muestra exactamente qué modelo escribe las notas y las respuestas, por ejemplo «Notes and answers: Qwen3 4B Instruct 2507 · Q4_K_M · 32K context»: el modelo, su cuantización y cuánto texto puede leer a la vez. Si Ivy on this Mac aún no está descargado, o tu Mac no tiene memoria suficiente para él, IndexOne te lo dice y ofrece otra opción. Consulta [Modelos de IA](/docs/ai-models/) y [Local AI server](/docs/local-ai-server/).

## Ask Ivy

**Ask Ivy** en la barra izquierda abre un chat a pantalla completa sobre toda tu biblioteca. Pregunta por decisiones, responsables, seguimientos o cualquier otra cosa de tus reuniones y notas.

- **Responde una IA.** El cuadro de mensaje indica que las respuestas vienen de un sistema de IA, así que contrasta con las fuentes todo lo que sea importante.
- **Sources.** Bajo cada respuesta, **Sources** enumera las reuniones y notas que usó, con sus fechas. Haz clic en una para abrirla.
- **History.** Tus conversaciones aparecen junto al chat, de la más reciente a la más antigua, con **New chat** y un campo de búsqueda. Arrastra el borde del historial para cambiar su tamaño; el ancho se recuerda en este Mac.
- **Scope.** Usa **Sources** en el campo de la pregunta (**Scope to a note or meeting…**) para fijar una nota o una reunión, de modo que Ivy responda solo a partir de ella.
- **Spaces.** Donde puedes abrir varios espacios, elige **All workspaces** o un solo espacio. Cuando Ivy lee contenido de Personal o de una organización, cada respuesta indica de qué espacio procede.

Ask solo lee lo que puedes abrir. El contenido de una carpeta bloqueada queda fuera de las respuestas hasta que la desbloqueas.

### Cuando una nota fijada está vacía

Si todas las notas que fijaste están vacías, Ivy busca en tus demás notas como lo haría con una pregunta normal, con las mismas carpetas bloqueadas y la misma elección de carpeta. Si nada coincide, dice que la nota fijada está vacía. Si preguntas desde una nota compartida que está vacía o que ya no está disponible para ti, Ivy lo dice en lugar de responder a partir de tus propias notas.

### Preguntar por una reunión o una nota

Una reunión tiene su propio botón **Ask Ivy**. Responde sobre esa reunión y todo lo relacionado, con fuentes, y sugiere preguntas como «What did we decide?» o «Draft a follow-up message». **Add to note** pone una respuesta directamente en la nota de la reunión. Una nota tiene **Ask about this note** de la misma manera.

### Preguntar en una organización

En Personal y en las organizaciones, Ask busca en los espacios que puedes abrir, y las conversaciones se guardan para que puedas volver a ellas. Con Ivy on the web, Ivy se ejecuta en la nube y antes te pide permiso para el procesamiento en la nube. Mientras IndexOne aún está preparando una organización en este Mac, Ask lo indica y muestra su progreso. Consulta [Organizaciones](/docs/organizations/).

## Ivy mientras grabas

Ivy sigue trabajando durante una grabación:

- **Pregunta durante la reunión.** El botón **Ask Ivy** de la pantalla Record pregunta por la reunión hasta ahora y todo lo relacionado. Una respuesta se puede añadir a tu nota.
- **De dos en dos.** Para mantener la transcripción al día, Ivy atiende como máximo dos solicitudes durante una grabación. Si haces una tercera, te pide que lo intentes de nuevo en un momento.
- **Trabajo en pausa.** Algunas tareas en el dispositivo, como la ocultación de nombres, se pausan mientras grabas para que la transcripción siga siendo rápida. Si una pregunta a una IA en la nube las necesitara, Ivy se detiene antes de enviar nada y ofrece **Send without name masking** para esa única pregunta, o **Ask after the recording**. No se envía nada sin ocultar los nombres si tú no lo decides.

Settings › Ivy › Live during meetings tiene dos opciones más:

- **In-meeting voice assistant**: Ivy escucha tu frase de activación y responde en directo, con fuentes, a preguntas basadas en tu contenido. Está desactivado por defecto y funciona solo con Ivy on this Mac; nada sale de tu Mac.
- **Proactive Ivy hints**: mientras grabas, Ivy muestra una tarjeta de recuerdo que puedes descartar cuando la conversación toca una reunión pasada, un compromiso abierto o un dato conocido. Funciona por completo en tu Mac y muestra como máximo una tarjeta cada dos minutos.

La transcripción en directo también marca posibles preguntas de la otra parte, para que puedas responderlas antes de que pase el momento.

## Ivy en tus notas

Selecciona texto en una nota y **Ask Ivy** (⌘J) ofrece diecinueve acciones, desde Refine hasta Draft follow-up. Consulta [Notas y el editor](/docs/notes/#the-ivy-command-menu).

## Más sobre Ivy

- [Qué puede hacer Ivy](/docs/ivy-tools/): las herramientas de reunión, los conectores, la memoria, los resúmenes y la auditoría del vault.
- [Skills de Ivy](/docs/ivy-skills/): dan forma a cómo Ivy escribe las notas y las respuestas.
- [Receipts](/docs/receipts/): cómo las afirmaciones de las notas enlazan con la grabación.
- [Redacción](/docs/redaction/): qué se elimina antes de que el texto salga de tu Mac.
