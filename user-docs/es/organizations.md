---
title: Organizaciones y Personal
description: Inicia sesión para usar Personal y las organizaciones: crea una o únete, invita a personas, trabaja en espacios y carpetas, graba en un espacio y trabaja sin conexión.
keywords: organizaciones, personal, cuenta, iniciar sesión, invitar, roles, espacios, carpetas, grabar en organización, enviando, aún no enviado, sin conexión, copia en conflicto, procesamiento de ia, notas compartidas
---

Personal y las organizaciones son los lugares que viven en tu cuenta de IndexOne. Personal es solo para ti; una organización se comparte con un equipo. Ambos son los mismos que ves en IndexOne en la web, y ambos se abren en tu Mac con las mismas pantallas que On this Mac.


Para los planes y las cuotas en la nube, consulta [Planes y facturación](/docs/plans-and-billing/). El contenido estándar de la nube se almacena y procesa en servidores legibles por el operador, sin cifrado de extremo a extremo. Los bloqueos locales del Mac no cambian ese límite. El enmascaramiento por patrones no es una anonimización completa.

## Iniciar sesión

On this Mac no necesita cuenta. Para usar Personal y las organizaciones, inicia sesión en una cuenta de IndexOne en Settings › Account, o elige **Sign in to open your workspaces** en el selector de espacios. Cualquiera puede crear una cuenta con una dirección de correo electrónico.

Con la sesión iniciada, Settings › Account muestra la cuenta con **Sign out**. Tus notas de On this Mac se quedan en este Mac cuando cierras sesión.

## Personal y organizaciones

Después de iniciar sesión, el selector de espacios enumera **On this Mac**, **Personal** y todas las organizaciones a las que perteneces.

- **Personal** ("Just you") es el espacio personal de tu cuenta. Solo tú lo ves.
- Una **organización** contiene **espacios**. Cada espacio está abierto a todos los miembros de la organización o solo a las personas que añades. Los miembros ven los espacios que pueden abrir, los mismos que en la web.

El contenido de Personal y de las organizaciones se almacena en tu cuenta de IndexOne, con una copia cifrada en tu Mac. Quién genera allí las transcripciones, las notas y las respuestas es una elección aparte; consulta [Procesamiento de IA](#ai-processing) más abajo.

## Crear una organización o unirse a una

Abre el selector de espacios:

- **New organization** crea una organización de empresa. Tu espacio Personal sigue separado.
- **Join organization** acepta una invitación enviada a la dirección con la que iniciaste sesión. Pega el correo de invitación, o introduce el ID de la organización y el ID de la invitación.

## Miembros, roles e invitaciones

Los propietarios y administradores invitan a personas en Settings › Organization › **Members**: introduce un correo electrónico, elige un rol y, en **Space access**, los espacios que la persona puede abrir; después **Send invitation**.

| Rol | Qué significa |
| --- | --- |
| Owner | Gestiona la organización, a sus personas y a sus propietarios. |
| Admin | Gestiona personas y espacios. |
| Member | Ve todos los espacios abiertos a la organización. |
| Guest | Ve solo los espacios que elijas. Un invitado necesita al menos un espacio. |

Los propietarios pueden asignar todos los roles; los administradores pueden invitar a miembros e invitados. Dentro de un espacio, una persona es **Viewer**, **Editor** u **Owner**. Los roles de la organización no se saltan un espacio que es solo para las personas que añades. Cuando alguien se va, la organización conserva todos los espacios y notas.

## Espacios y carpetas

Los espacios de una organización aparecen en el árbol de la barra lateral. Desde la 3.18, un espacio puede contener carpetas, y carpetas dentro de carpetas, como las carpetas de este Mac:

- Crea, renombra, mueve y elimina carpetas desde el árbol del espacio.
- Crea una nota directamente en una carpeta, o mueve una nota a otra carpeta del mismo espacio.
- Si solo puedes ver un espacio, ves sus carpetas, pero no puedes cambiarlas.

Los propietarios y administradores crean espacios con **+** junto al árbol de la barra lateral, o en Settings › Organization › **Spaces & access**. Allí, **Who sees it** hace que un espacio esté abierto a todos los miembros de la organización o solo a las personas que añades.

Una organización tiene notas, reuniones, grabación, Ask Ivy, tareas, búsqueda y una papelera. No tiene proyectos, recordatorios, la página de Ivy, analíticas, el grafo, personas ni la cola de procesamiento; esos elementos permanecen en el menú Browse y lo indican. Una nota nueva en una organización se crea allí.

## Grabar en una organización

En la pantalla Record, la fila **Saves to** elige el destino: On this Mac, Personal o un espacio de una de tus organizaciones. El menú enumera cada organización con una fila por espacio. Una organización sin ningún espacio en el que puedas grabar aparece atenuada e indica el motivo.

Dónde se generan la transcripción y la nota depende de la elección de IA de ese lugar en Settings › AI Models, y la insignia de procesamiento de la fila Saves to lo muestra:

- **Ivy on this Mac**: la grabación, la transcripción y la nota se generan en tu Mac. Después, la grabación, su transcripción y su nota se envían al espacio; no interviene ninguna IA externa.
- **Ivy on the web**: la grabación va al espacio, y los servidores de IndexOne generan la transcripción, la nota y las respuestas.
- **Claude Code** o **Codex**: se transcribe en tu Mac; el texto censurado va a esa herramienta, que escribe la nota.

### El envío y qué significan los estados

Una grabación guardada en Personal o en una organización aparece enseguida en su espacio: mientras se graba, mientras tu Mac la procesa y mientras se envía. Puedes abrirla antes de que llegue; la nota, la transcripción y el audio proceden de tu Mac hasta que el espacio los tiene. Nunca aparece duplicada.

Cada grabación muestra un estado:

- **Sending…**: IndexOne la está enviando. No tienes que hacer nada.
- **Not sent yet**: está esperando por ti. La reunión y su página explican el motivo, y aparece **Send now** cuando volver a enviarla puede ayudar.

La mayoría de las grabaciones se vuelven a enviar solas cuando el problema desaparece, por ejemplo cuando vuelves a tener conexión, inicias sesión de nuevo o desbloqueas la aplicación. Cuando tu almacenamiento está lleno, libera espacio y la grabación se enviará. El selector muestra un número junto a una organización con grabaciones que te esperan.

Cuando una grabación ha llegado, se elimina la copia de tu Mac; no queda nada en tu Mac fuera de la copia del espacio.

Para sacar una grabación de su organización, elige **Move to On this Mac** en el menú de la reunión. Entonces se queda solo en este Mac. Una grabación que no puedes abrir en su organización, por ejemplo porque cerraste sesión, permanece en On this Mac con su estado, así que nunca desaparece.

## Trabajar sin conexión

Personal y todas las organizaciones a las que perteneces conservan una copia cifrada en tu Mac, así que se abren sin conexión a la red. El selector indica lo reciente que es la copia: "Up to date", "Syncing…" u "Offline, showing your copy from" una hora determinada.

- Las ediciones que haces sin conexión se ponen en cola, y el selector muestra cuántos cambios están esperando. Se envían cuando vuelves a estar en línea.
- Si alguien cambió la misma nota mientras tanto, se conservan ambas versiones: la suya en la nota y la tuya en una nota marcada como "(conflict copy)" junto a ella.
- Si los cambios no se pueden enviar en absoluto, IndexOne los conserva en On this Mac, una nota por lugar, y te dice dónde.

Las grabaciones que reproduces se quedan en tu Mac. Para mantener disponibles sin conexión todas las grabaciones de un lugar, activa **Keep recordings on this Mac** en Settings › AI Models mientras ese lugar esté seleccionado.

## Procesamiento de IA

Cada lugar tiene un ajuste de IA en Settings › AI Models, en **AI in this workspace**. Para Personal y las organizaciones, las opciones son Ivy on this Mac, Ivy on the web, Claude Code y Codex (y un Local AI server, si configuraste uno). Se usa para la transcripción, las notas, Ask y las demás funciones de IA de ese lugar. Consulta [Modelos de IA](/docs/ai-models/).

Una organización también tiene **AI processing for this organization**, un único ajuste para todos los espacios, incluidos los nuevos. Los propietarios y administradores lo cambian en Settings › Organization › General. Cuando está desactivado, nada de la organización se procesa en los servidores de IndexOne: una grabación guardada allí con Ivy on the web no recibe transcripción ni nota, y la insignia indica **Server processing is off**. Las grabaciones procesadas en un Mac siguen funcionando.

## Ajustes de la organización

Con una organización seleccionada, Settings › **Organization** (o **Settings** y **People** en el selector de espacios) abre sus ajustes. Las pestañas:

| Pestaña | Qué contiene |
| --- | --- |
| General | El nombre de la organización (los propietarios y administradores lo cambian), AI processing y **Refresh access** |
| Members | Invitaciones, miembros y sus roles |
| Spaces & access | Los espacios y quién puede abrir cada uno |
| Storage | Cuánto almacenamiento usa la organización; los propietarios y administradores también ven quién subió qué |

Cada plugin instalado en la organización añade su propia pestaña. Consulta [Plugins](/docs/plugins/).

Usa **Refresh access** cuando alguien cambie lo que puedes ver.

> [!NOTE]
> Las apps de IA conectadas mediante el servidor MCP local solo pueden leer una organización después de que la actives en los ajustes del servidor MCP. Las organizaciones están desactivadas hasta que lo hagas. Consulta [Servidor MCP](/docs/mcp/).

## Qué pasó con las antiguas notas compartidas

Antes de la 3.15, IndexOne tenía uso compartido con cifrado de extremo a extremo con personas, enlaces para compartir y sus propias organizaciones cifradas. Todo esto se ha retirado.

- Todo lo que se compartió contigo, y toda organización cifrada antigua de este Mac, pasó a **On this Mac › Shared**: carpetas, notas, reuniones, transcripciones, grabaciones y archivos. IndexOne te avisa una vez adónde fue, y cuántas grabaciones no se pudieron conservar, si hubo alguna.
- Settings › Account enumera tus antiguos enlaces para compartir en **Old shared links**. Cualquiera que tenga uno de estos enlaces puede abrir la nota hasta que elijas **Stop sharing** o el enlace caduque.
- Las tareas de organizaciones antiguas permanecen en este Mac. Consulta [Tareas y recordatorios](/docs/tasks-and-reminders/).
