---
title: Importación y exportación
description: Trae notas de Notion, Obsidian, Apple Notes o Markdown, importa transcripciones y vídeos, mueve carpetas a la web y exporta como Markdown o PDF.
keywords: importar, transcripción, vídeo, mp4, mov, teams, zoom, google meet, vtt, srt, notion, obsidian, apple notes, markdown, copia de seguridad, restaurar, indexone en la web, indexone.tar, exportar, pdf, migrar
---

Settings › Imports trae notas desde otras aplicaciones y mueve carpetas entre tu Mac e IndexOne en la web. Una reunión también puede salir de la aplicación como Markdown o PDF.

![Settings › Imports con la sección IndexOne on the web y la sección Import from another app, con Notion seleccionado](shot:settings-imports "Settings › Imports")

## Importar desde otra aplicación

Toda importación desde otra aplicación se ejecuta en tu Mac. No se sube nada. Elige un origen a la izquierda:

| Origen | Qué hacer |
| --- | --- |
| Notion | En Notion, usa Settings › Workspace › General › Export all workspace content, con el formato **Markdown & CSV** y **Create folders for subpages** activado. Después elige **Choose export .zip…** para el archivo que Notion te envía por correo, o **Choose unpacked folder…**. |
| Obsidian | Elige la carpeta de la bóveda. Los `[[wikilinks]]` y el front matter ya tienen el formato que usa IndexOne, así que no se reescribe nada. Los ajustes de `.obsidian` y `.trash` se omiten. |
| Apple Notes | Elige **Read my Notes**. Notes no tiene exportación, así que IndexOne consulta directamente la aplicación; macOS pide tu permiso la primera vez. |
| Markdown files | Elige cualquier carpeta con archivos `.md`. Cada archivo `.md` que contiene, subcarpetas incluidas, se convierte en una nota. Las imágenes PNG y WebP a las que enlazan las notas se incluyen. |
| Meeting transcript | Consulta más abajo. |
| IndexOne backup | Restaura una copia de seguridad hecha en Settings › Backups. Consulta más abajo. |

### Revisa antes de importar

Toda importación se planifica antes de escribir nada. **What this will do** muestra cuántas notas nuevas creará, cuántas están **already here — will update** y los archivos adjuntos que trae. Elige adónde van las notas en **Import into** y activa **Mirror the source tree** para conservar la estructura original de carpetas. Después elige **Import** (para una copia de seguridad, **Restore**).

Volver a ejecutar una importación no duplica nada: las notas ya importadas se actualizan. Si detienes una importación, se conserva lo importado hasta ese momento, y al ejecutarla de nuevo continúa con el resto. IndexOne no escribe en una carpeta bloqueada; desbloquéala primero.

Las notas importadas son notas normales: están archivadas en una carpeta, se pueden buscar y enlazar, y forman parte de lo que Ivy puede leer.

### Importar la transcripción de una reunión

Si tienes una transcripción pero no la grabación, IndexOne puede convertirla en una reunión. Lee transcripciones exportadas de Teams, Zoom o Google Meet, archivos de subtítulos (`.vtt` o `.srt`) y texto sin formato.

1. En Settings › Imports, elige la importación de transcripciones y selecciona el archivo.
2. Introduce la fecha de la reunión. Si falta, IndexOne muestra un error debajo del campo.
3. Elige una carpeta, o deja la reunión sin archivar.

IndexOne abre la nueva reunión con sus marcas de tiempo y sus intervinientes, y después escribe la nota.

### Restaurar una copia de seguridad de IndexOne

Elige la carpeta `index-one.backup` (se usa la copia más reciente que contiene) o una de las carpetas con fecha que hay dentro.

- Una copia hecha con **Restorable in IndexOne** activado reconstruye tus espacios, proyectos, carpetas, notas y reuniones exactamente como estaban. Las carpetas que ya existen con el mismo nombre se reutilizan, así que no se duplica nada.
- Cualquier otra copia devuelve las notas a una carpeta nueva llamada **Restored from backup**, con las notas de reunión y las transcripciones en una carpeta **Meetings** y las imágenes de nuevo adjuntas, de modo que no se sobrescribe nada de lo que ya tienes.

Así también se pasa On this Mac a un Mac nuevo; consulta [Instalación y actualizaciones](/docs/install-and-updates/#moving-to-a-new-mac) y [Copias de seguridad](/docs/backups/).

## Importar un vídeo

En el Mac y en la web, un vídeo MP4 o MOV se convierte en una nota con transcripción, resumen y capturas de pantalla tomadas a lo largo del vídeo. Selecciona una captura para llevar el reproductor a ese momento.

- **En el Mac**, suelta el vídeo sobre la lista de reuniones. En On this Mac, IndexOne procesa el vídeo en tu Mac. Para cada vídeo eliges si Claude Code o Codex pueden ver sus imágenes. IndexOne lee los fotogramas en dos pasadas, ignora los subtítulos incrustados en la imagen y coloca hasta 45 capturas de pantalla en la nota.
- **En la web**, usa el botón de importar, suelta el archivo o impórtalo en una nota abierta. El vídeo se sube a tu espacio y se procesa en los servidores de IndexOne. Un panel de procesamiento muestra la importación en todas las pantallas hasta que termina.

Con el plugin [Study notes](/docs/plugins/) activado, un vídeo también puede convertirse en una nota de estudio con capítulos, preguntas de repaso y diagramas.

## IndexOne en la web

La sección **IndexOne on the web** mueve carpetas entre tu Mac y app.index-one.io.

### Copiar a IndexOne en la web

1. Elige **Export for the web…** y selecciona las carpetas que quieres copiar.
2. Elige **Save file…**. IndexOne las guarda en un único archivo `.indexone.tar`. Todo sigue también en tu Mac.
3. En app.index-one.io, abre Settings › Imports, elige **Import from IndexOne desktop** y selecciona el archivo.

El archivo contiene tus notas, con su historial, y tus reuniones con su transcripción y su nota de IA. El audio y las grabaciones de pantalla se quedan en tu Mac, y las tareas, los proyectos y la memoria de Ivy no se incluyen.

### Importar desde IndexOne en la web

1. Descarga una exportación desde app.index-one.io.
2. En Settings › Imports, elige **Choose file…** en **Import from IndexOne on the web** y ábrelo.
3. IndexOne comprueba todo el archivo y muestra qué contiene cada espacio y cuánto de ello ya tienes. Para cada espacio, elige una carpeta nueva o una existente.
4. Cada espacio se convierte en una carpeta de tu Mac. Los elementos que ya importaste se omiten.

La importación trae notas, reuniones con su transcripción y su nota de IA, y documentos subidos. El audio llega si la web todavía lo conserva. IndexOne rechaza un archivo dañado o alterado antes de escribir nada, y una carpeta bloqueada no puede recibir una importación.

## Exportar una reunión o tus notas

Una reunión puede salir de IndexOne por sí sola. En el menú **More** de la reunión:

- **Copy Markdown** copia la nota al portapapeles.
- **Save Markdown…** la guarda como archivo `.md`.
- **Save as PDF** la guarda como PDF.

Para exportar todas tus notas de una vez, haz una copia de seguridad: escribe las notas, las notas de reunión y las transcripciones como archivos `.md` sin formato en una carpeta que eliges. Consulta [Copias de seguridad](/docs/backups/).
