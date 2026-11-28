---
title: Copias de seguridad y Health Check
description: Haz una copia de todo lo que hay en este Mac como Markdown simple, restáurala en IndexOne en este Mac o en uno nuevo y comprueba que todo funciona.
keywords: copia de seguridad, copias de seguridad, restaurar, restaurable en indexone, markdown, front matter, index-one.backup, mac nuevo, health check, permisos, modelos, base de datos cifrada
---

Settings › Backups guarda una copia completa y legible de tus datos como archivos Markdown simples. Settings › Health Check muestra de un vistazo si todo lo que IndexOne necesita funciona.

## Copia de todo

Elige **Create backup** en Settings › Backups y selecciona una carpeta. IndexOne guarda dentro una carpeta `index-one.backup`. Cada copia es una carpeta nueva con fecha, así que las copias anteriores nunca se sobrescriben.

Una copia incluye:

- **Meetings**: todas las notas de reunión y su transcripción completa.
- **Notes**: tus notas y documentos, con su estructura de carpetas.
- **Images**: todas las imágenes, enlazadas desde las notas que las usan.

Todo se escribe como archivos `.md` simples, con el YAML front matter de la nota y los `[[wikilinks]]` entre notas, así que puedes abrirlo en cualquier app de Markdown.

La papelera, las tareas y los elementos compartidos contigo no se incluyen. Las carpetas bloqueadas siempre se dejan fuera, incluso si las has desbloqueado en esta sesión.

IndexOne muestra el progreso mientras trabaja y, al terminar, el número de archivos y dónde se guardaron, con **Show in Finder**. **Your backups** muestra la lista de tus copias anteriores.

### Restaurable en IndexOne

Deja activada la opción **Restorable in IndexOne** para que la copia se pueda restaurar. Añade un archivo `index-one-backup.json` que registra tus Spaces, proyectos, carpetas, notas y reuniones con sus transcripciones. Sin él, la copia solo tiene los archivos `.md`: se pueden leer en cualquier app, pero al importarlos recuperas las notas sin la estructura de tus workspaces ni tus reuniones.

## Restaurar una copia

Abre Settings › Imports y elige **Restore an IndexOne backup**. Selecciona la carpeta `index-one.backup` (se usa la copia más reciente que contiene) o una de las carpetas con fecha que hay dentro. Antes de escribir nada, ves lo que va a pasar.

- Una copia hecha con **Restorable in IndexOne** activado reconstruye tus Spaces, proyectos, carpetas y reuniones tal como eran, con cada transcripción en su sitio. Las carpetas que ya existen aquí con el mismo nombre se reutilizan, así que no se duplica nada.
- Cualquier otra copia se recupera dentro de una carpeta nueva llamada **Restored from backup**: las notas van a las carpetas de sus workspaces, las notas de reunión y las transcripciones a una carpeta **Meetings**, y las imágenes se vuelven a vincular. No se sobrescribe nada de lo que ya tienes.

Consulta [Importar y exportar](/docs/imports-and-export/) para ver las demás fuentes de importación.

### Cambiar a un Mac nuevo

Tu biblioteca está cifrada con una clave que se guarda en tu Mac. Para pasar a un Mac nuevo, haz una copia en el antiguo con **Restorable in IndexOne** activado y restáurala en el nuevo desde Settings › Imports. Conserva la biblioteca del Mac antiguo hasta que hayas comprobado la del nuevo.

Si IndexOne encuentra una biblioteca cifrada cuya clave no puede leer, no crea una clave nueva, así que ninguna reunión queda ilegible, y te explica estos pasos.

## Health Check

Settings › Health Check se ejecuta al abrirlo y de nuevo cuando eliges **Run again**. Un resumen en la parte superior indica si todo lo importante está conectado, si algo necesita tu atención o si algo importante no funciona. Las comprobaciones se agrupan en **Needs attention**, **Working** y **Optional**.

Comprueba:

- la base de datos cifrada y su integridad
- las claves del motor de Ivy
- el proveedor de IA para las notas
- la conexión para otras apps (el [servidor MCP local](/docs/mcp/))
- el inicio de sesión de tu cuenta
- el acceso al micrófono, la grabación de pantalla y de audio del sistema, y el acceso al calendario
- el modelo de voz a texto, el modelo de Ivy en el dispositivo, el modelo de búsqueda semántica y el modelo de ocultación de nombres

Los plugins instalados pueden añadir sus propias comprobaciones; el plugin Screen recording comprueba su permiso.

La mayoría de las filas ofrecen una solución. Si falta un permiso, hay un botón **Allow** o **Open System Settings**; si falta un modelo o un ajuste, hay un botón que abre la sección correcta de Settings. Si la comprobación de la base de datos detecta un problema, te pide hacer una copia de seguridad antes de cambiar nada más.
