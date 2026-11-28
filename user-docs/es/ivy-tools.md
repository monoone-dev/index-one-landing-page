---
title: Qué puede hacer Ivy
description: Las herramientas de reunión, el menú de Ivy, a qué llega Ask, los conectores opcionales, y la memoria, los resúmenes programados y la auditoría del vault.
keywords: ivy, acciones de reunión, menú more, re-summarize, menú de ivy, conectores, búsqueda web, jira, slack, notion, clickup, calendario, memoria, datos, resúmenes programados, auditoría del vault, fuentes de conocimiento
---

Ivy trabaja en varios lugares: en una reunión, en el editor de notas, en Ask y en su propia página de Ivy. Esta página enumera lo que puede hacer en cada uno, a qué puede acceder y qué necesita tu consentimiento antes. Para lo básico, empieza por [Conoce a Ivy](/docs/ivy/).

## En una reunión

El menú **More** de una reunión contiene las herramientas de reunión de Ivy y las acciones de la reunión:

- **Action items**, **Smart reminders** y **Live context**: paneles que se abren junto a la nota.
- **Re-summarize**: vuelve a escribir la nota a partir de la transcripción.
- **Choose note template**: la plantilla por defecto, una estructura integrada o una de tus propias plantillas de Settings › Notes.
- **Convert to note**: convierte la reunión en una nota independiente enlazada.
- **New reminder**, **Edit**, **Rename**, **Move…**, **Protect…** y **Link people & projects**.
- **Copy Markdown**, **Save Markdown…**, **Save as PDF**, **Save audio…**, **Save video…** (con una grabación de pantalla) y **Export master (mic)…** / **Export master (system)…** (si se conservan los másteres de alta fidelidad).

El botón **Ask Ivy** junto al menú More pregunta sobre esta reunión. Consulta [Conoce a Ivy](/docs/ivy/#asking-about-one-meeting-or-note).

## En el editor de notas

Selecciona texto y elige **Ask Ivy** (o pulsa ⌘J) para ver diecinueve acciones:

| Grupo | Acción | Qué hace |
| --- | --- | --- |
| Edit | Refine | Claridad, gramática y fluidez, con el mismo significado |
| | Fix grammar | Solo ortografía y gramática |
| | Shorten | Aproximadamente la mitad de largo, conservando todos los datos |
| | Expand | Notas escuetas convertidas en prosa completa |
| | Simplify | Lenguaje sencillo, sin jerga |
| | Change tone | Professional, Casual, Confident, Friendly o Direct |
| | Translate | A otro idioma |
| Structure | Bullet points | De prosa a una lista limpia |
| | Table | De filas a una tabla en Markdown |
| | Key points | Un resumen breve |
| From your Ivy | Enhance context | Añade un pasaje fundamentado en tus reuniones y notas |
| | Find related | Notas, reuniones y personas que coinciden |
| | Link entities | Convierte los nombres conocidos en `[[wikilinks]]` |
| | Fact-check | Señala afirmaciones que chocan con tus notas |
| | Ask about this | Le pregunta a Ivy sobre la selección |
| Extract | Action items | Extrae las tareas pendientes en una lista de comprobación |
| | Decisions | Extrae las decisiones tomadas |
| Create | Draft follow-up | Un correo o mensaje listo para enviar |
| | Spin-off note | Una nota nueva enlazada a partir de la selección |

También puedes escribir tu propia instrucción. Activa o desactiva acciones en Settings › Ivy › Note assistant. Consulta [Notas y el editor](/docs/notes/#the-ivy-command-menu).

## A qué llega Ask

Cuando Ivy responde una pregunta, decide cuáles de sus herramientas usar y basa la respuesta en lo que estas devuelven. Sus herramientas se dividen en tres niveles, y qué niveles puede usar una pregunta lo controla la app, no se deja al criterio del modelo:

| Nivel | Qué puede leer Ivy |
| --- | --- |
| Reunión actual | Solo la reunión que se está grabando |
| Tu biblioteca | Tus reuniones, notas, documentos, proyectos, compromisos abiertos y las personas y proyectos de tu grafo |
| Conectores | Los conectores que has activado, más abajo |

La página Ask puede usar los tres. Durante una grabación, Ivy empieza por la reunión actual y accede a tu biblioteca y a los conectores solo cuando la pregunta lo necesita.

Ivy también puede preparar una nota por ti. Un borrador es solo una propuesta: se muestra como borrador con **Add to note** y **Dismiss**, y no se escribe nada hasta que lo aceptes. Ivy escribe una nota o crea un recordatorio por sí misma solo donde esa superficie lo permite de forma explícita.

## Conectores

Los conectores permiten a Ivy mirar más allá de tus notas. Configúralos en Settings › Connectors. Están **desactivados por defecto**, y cada uno que envía algo fuera de tu Mac pide antes un consentimiento explícito y único.

| Conector | Qué puede buscar Ivy | Qué necesita |
| --- | --- | --- |
| Web search | La web, a través de Brave Search | Tu propia clave de API de Brave Search |
| Jira | Tus incidencias de Jira | Sitio, correo electrónico y token de API |
| Slack | Tus mensajes de Slack | Un token de usuario |
| Notion | Tus páginas y bases de datos de Notion | Un token de integración |
| ClickUp | Tus tareas de ClickUp actualizadas recientemente | ID del workspace y token de API |

- Las respuestas se basan primero en tus notas. Los resultados de los conectores se añaden como fuentes adicionales, con etiquetas como «via web» o «via Jira».
- Solo la consulta de búsqueda sale de tu Mac, nunca tus notas ni tu transcripción, y se redacta antes.
- Las claves y los tokens se guardan en el llavero (Keychain) de macOS.
- Notion y ClickUp son de solo lectura: IndexOne nunca crea ni edita nada allí.

Tu Calendario de macOS funciona de otra manera. Cuando permites el acceso al Calendario, Ivy puede consultar tu calendario en tu Mac, y las reuniones obtienen de él sus títulos y asistentes. Nada de eso sale de tu Mac.

Settings › Connectors también conecta Claude Code y Codex, y activa el servidor local que permite a otras apps de IA leer tus reuniones. Consulta [Modelos de IA](/docs/ai-models/) y [MCP](/docs/mcp/).

## La página de Ivy

Browse › Ivy muestra todo lo sobre lo que Ivy puede razonar y el trabajo que hace por ti.

![La página de Ivy con Knowledge sources y las secciones de conexiones, el grafo, la memoria, los resúmenes y la auditoría del vault](shot:ivy "Browse › Ivy")

### Fuentes de conocimiento

La parte superior de la página cuenta las reuniones, los documentos y las notas que Ivy puede leer, y enlaza con Ask. Elige una carpeta y usa **Add document** (archivos Markdown o de texto) o **Add note** para darle más material a Ivy. **Connections** muestra cómo se enlazan las personas y los proyectos en tu biblioteca, y **Full Ivy graph** dibuja todo como un único mapa; consulta [Grafo, personas y analíticas](/docs/graph-and-analytics/).

### Lo que Ivy sabe de ti

Con **Cross-meeting memory** activada (Settings › Ivy), Ivy guarda datos breves sobre ti que aprende a lo largo de las reuniones, como tu forma de trabajar y de qué eres responsable, para que sus respuestas tengan contexto. Cada dato aparece con el lugar donde Ivy lo aprendió y **Forget**; **Forget all** lo borra todo. Los datos se guardan en tu Mac y respetan las carpetas bloqueadas. También puedes importar recuerdos exportados desde otro asistente. Si desactivas la memoria, no se guarda nada nuevo.

La memoria también guarda **observaciones** útiles, como decisiones y compromisos, junto a citas de las reuniones de donde proceden. Revísalas y corrige o cierra una cuando las cosas cambien. Dale a las personas **alias** y relaciones para que Ivy sepa que dos nombres son una misma persona. Los resúmenes se pueden actualizar cuando cambian sus fuentes, y tus propias notas se mantienen separadas del texto que genera Ivy. Lo que ves siempre se comprueba con la fuente actual y con tus ajustes de privacidad. En la web, un Space tiene la misma memoria personal con la evidencia de su fuente.

### Resúmenes programados

Un resumen (brief) es un compendio periódico de tus reuniones recientes, de las tareas abiertas y de lo que IndexOne sabe, que se te propone para que lo revises. Ponle un **Name**, un **Day** (Daily o un día de la semana), una **Time**, hasta dónde **Look back** (de 1 a 90 días) y un **Focus** opcional, y elige **Schedule brief**. Cada programación se puede pausar, reanudar o eliminar.

Un resumen terminado espera hasta que lo guardes con **Save as note** o lo descartes con **Dismiss**. Los resúmenes solo leen contenido que no está bloqueado.

### Auditoría del vault

**Audit now** revisa tus notas en busca de cinco tipos de problemas: contradicciones, notas obsoletas, enlaces rotos, menciones sin enlazar y notas huérfanas. Cada hallazgo espera tu revisión:

- **Explain (AI)** le pregunta a la IA del workspace por qué importa. Las IA en la nube solo ven texto redactado.
- **Accept** aplica la corrección sugerida. **Dismiss** oculta el hallazgo.

No cambia nada hasta que aceptes. Para ejecutar la auditoría cada semana en tu Mac, activa **Weekly vault audit** en Settings › Ivy.
