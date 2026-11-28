---
title: Notas y el editor
description: Escribe notas independientes y de reunión en el editor Markdown de IndexOne, añade archivos, usa la barra de formato y las etiquetas, y edita con Ivy.
keywords: notas, editor, markdown, nota independiente, nota de reunión, archivos, adjuntos, barra de formato, barra de herramientas, dock, menú de ivy, ask ivy, etiquetas, enlaces, bloqueo, vista previa, wikilinks
---

Cada reunión tiene una nota, y también puedes escribir las tuyas. Ambas usan el mismo editor Markdown, viven en las mismas carpetas y Ivy las lee de la misma manera. Esta página trata de escribir y editar; cómo Ivy escribe la nota de la reunión está en [Grabación y transcripción](/docs/recording/).

![El editor de notas con el menú de comandos de Ivy abierto sobre un pasaje seleccionado](shot:notes-editor-ivy-menu "Selecciona texto y Ask Ivy ofrece sus acciones")

## Notas de reunión

Cuando se procesa una grabación, Ivy escribe una nota estructurada a partir de la transcripción: un resumen, decisiones, tareas y citas destacadas. La nota de una reunión está junto a su transcripción y, si la hay, a su grabación.

- **Escribir durante la reunión.** Todo lo que escribes en la nota mientras grabas da forma al resumen. En Settings › Notes › Your typed notes, **Enhance** (recomendado) usa tus notas como esquema y las completa con la transcripción; **Append** las conserva palabra por palabra al final.
- **Plantillas.** Settings › Notes define la estructura por defecto, y puedes añadir tus propias plantillas. Para una sola reunión, elige **Choose note template** en su menú More.
- **Reescritura.** **Re-summarize** en el menú More vuelve a escribir la nota a partir de la transcripción. En el Mac, el panel de la nota muestra el progreso mientras trabaja y mantiene legible la nota actual. Si falla, ves el motivo y puedes intentarlo de nuevo.
- **Afirmaciones sin respaldo.** Con **Flag potentially unsupported claims** activado en Settings › Notes, IndexOne compara la nota con la transcripción después de escribirla y marca las líneas que quizá merezcan una segunda revisión. Se ejecuta en tu Mac. Una marca es una invitación a comprobar, no una prueba en un sentido ni en otro.
- **Convert to note.** **Convert to note** en el menú More convierte una reunión en una nota independiente enlazada.

## Notas independientes

Crea una nota con **New note** (⌘T), **Quick note** en la barra lateral, o desde una carpeta. Browse › Notes las enumera, y **All notes** muestra todo lo que puedes abrir en el lugar actual. Una nota que escribes pasa a formar parte de lo que Ivy puede leer, junto a tus grabaciones.

### Archivos en las notas

Una nota puede contener cualquier archivo: imágenes, PDF, grabaciones, documentos. Usa **Add file**, pega con ⌘V o suelta un archivo sobre la nota. Las imágenes y los enlaces a archivos aparecen dentro del texto, con vistas previas de imágenes, PDF, audio, vídeo y texto. Una nota admite hasta 100 archivos de hasta 2 GB cada uno.

## Escribir

El editor escribe Markdown y lo muestra con formato mientras escribes.

- **Bloques.** Escribe `/` para ver los bloques: encabezados, listas, listas de comprobación, citas, bloques de código, tablas, separadores, avisos, imágenes y **Link to note**.
- **Pegar.** El texto enriquecido que pegas, incluidas tablas e imágenes, se convierte en Markdown.
- **Tab** sangra los elementos de lista y se mueve entre las celdas de una tabla.
- **Write / Preview.** Cambia entre la edición y una vista previa de solo lectura.
- **Enlaces.** Los `[[wikilinks]]` enlazan notas, reuniones y personas. Los enlaces web se abren en tu navegador; la ventana de IndexOne se queda en IndexOne.
- **Lock.** **Lock** en el menú More de una nota la deja en solo lectura («Locked — read-only») hasta que lo desactives. Es independiente del bloqueo de una carpeta; consulta [Bloqueo de la app](/docs/app-lock/).
- **Front matter.** Cualquier YAML front matter que ya tenga una nota se conserva tal cual.

### La barra de formato

La barra de formato tiene un menú **Headings** (Heading 1 a Heading 6), negrita, cursiva, tachado, código en línea, enlace y wikilink, listas con viñetas, numeradas y de tareas, cita, bloque de código, aumentar y reducir sangría, y una plantilla de sección nueva. **Ask Ivy** está en el extremo derecho.

Elige dónde se coloca en Settings › Appearance › Formatting toolbar:

- **Top bar**: siempre fija encima de la nota.
- **Dock**: una barra flotante en la parte inferior de la ventana.

## El menú de comandos de Ivy

Selecciona texto en cualquier nota y aparece un botón **Ask Ivy** a su lado. Haz clic en él o pulsa ⌘J. El menú tiene diecinueve acciones en cinco grupos:

| Grupo | Acciones |
| --- | --- |
| Edit | Refine, Fix grammar, Shorten, Expand, Simplify, Change tone, Translate |
| Structure | Bullet points, Table, Key points |
| From your Ivy | Enhance context, Find related, Link entities, Fact-check, Ask about this |
| Extract | Action items, Decisions |
| Create | Draft follow-up, Spin-off note |

También puedes escribir lo que quieres en **Ask Ivy to edit…** y pulsar Return para ejecutarlo como tu propia instrucción. Ivy muestra primero el resultado; puedes elegir **Accept**, **Insert** o **Discard**. Las acciones de «From your Ivy» usan tus propias reuniones y notas, igual que [Ask Ivy](/docs/ivy/).

Las acciones se ejecutan con la IA elegida para el workspace en Settings › AI Models. Cuando esa IA está en la nube, los datos sensibles se eliminan antes de que el texto salga de tu Mac. Para ocultar las acciones que no usas, abre Settings › Ivy › Note assistant y desactiva acciones sueltas o grupos enteros; siguen disponibles desde el cuadro de comandos. Encontrarás más sobre cada acción en [Qué puede hacer Ivy](/docs/ivy-tools/).

## Etiquetas

Añade etiquetas a una reunión con **+ Add tag**. La lista de Meetings se puede filtrar por etiqueta, y la lista de notas muestra una columna Tags. Las etiquetas que añades se mantienen aparte de las que sugiere IndexOne. Se incluyen en las copias de seguridad y en el servidor MCP local. Las etiquetas de las reuniones de una carpeta bloqueada permanecen ocultas hasta que la desbloqueas.

## Notas en una organización

En un espacio de organización, las notas vienen de tu cuenta de IndexOne y se abren de la misma manera. Si solo tienes acceso de lectura, el editor lo indica. Si otra persona cambió una nota mientras la editabas, IndexOne conserva tu texto y te deja elegir **Load the organization's version** o **Keep my version**. Una nota escrita sin conexión se guarda en tu Mac y se envía cuando vuelves a estar en línea. Consulta [Organizaciones](/docs/organizations/).

## Llevarte tus notas

El menú More de una reunión tiene **Copy Markdown**, **Save Markdown…** y **Save as PDF**. Consulta [Importar y exportar](/docs/imports-and-export/).
