---
title: Qué sale de tu Mac
description: Qué guarda IndexOne en tu Mac, los tres mensajes pequeños que envía por defecto y lo que sale solo si tú lo eliges, con cómo desactivar cada uno.
keywords: privacidad, flujo de datos, red, comprobación de actualizaciones, estadísticas de uso, telemetría, iniciar sesión, nube, sin conexión, qué sale de este mac
---

IndexOne está pensado para funcionar primero en tu Mac. Esta página enumera cada tipo de tráfico de red de IndexOne: lo que nunca sale, los tres mensajes pequeños que se envían por defecto y todo lo que sale solo después de que tú lo elijas.


Para los planes y las cuotas en la nube, consulta [Planes y facturación](/docs/plans-and-billing/). El contenido estándar en la nube se guarda y se procesa en servidores que el operador puede leer, sin cifrado de extremo a extremo. Los bloqueos locales del Mac no cambian ese límite. El enmascaramiento por patrones no es una anonimización completa.

## Se queda en este Mac

Mientras trabajes en **On this Mac** con **Ivy on this Mac** como IA, tu contenido no sale del Mac:

- El audio de tus grabaciones y el vídeo de pantalla, si grabas tu pantalla.
- Las transcripciones. Whisper transcribe en este Mac.
- Notas, reuniones, tareas, recordatorios y las personas y temas que IndexOne encuentra en ellos.
- Las respuestas de Ivy en este Mac y el índice de búsqueda que hay detrás de Ask.
- Las claves que cifran tu biblioteca y tus carpetas bloqueadas.

El servidor MCP local, que permite a las apps de IA de tu Mac leer IndexOne, también se ejecuta en este Mac. Consulta [MCP](/docs/mcp/).

## Sale por defecto

Se envían tres mensajes pequeños sin que hagas nada. Ninguno lleva reuniones, notas, transcripciones ni grabaciones, y puedes desactivar la comprobación de actualizaciones y las estadísticas de uso. La comprobación de versión se detiene junto con la comprobación de actualizaciones, salvo que alguna vez se haya iniciado sesión con una cuenta en este Mac.

| Qué | A dónde va | Qué envía | Cómo desactivarlo |
| --- | --- | --- | --- |
| Comprobación de actualizaciones | GitHub, donde se publica IndexOne | Una solicitud de la última versión de IndexOne. Sin reuniones, notas ni datos de la cuenta | Settings › Privacy & Security › Update check › **Check for updates on launch** |
| Comprobación de versión | El servidor de IndexOne | Al iniciar y luego cada hora: una pregunta sobre si tu versión sigue siendo compatible, con la versión de la app. Sin reuniones, notas ni datos de la cuenta | Funciona mientras **Check for updates on launch** está activado. Si alguna vez se ha iniciado sesión con una cuenta en este Mac, sigue funcionando aunque el interruptor esté desactivado |
| Estadísticas de uso | El servidor de IndexOne | Una vez al día: un ID de instalación aleatorio, la versión de la app, la versión de macOS, el tipo de procesador, el idioma del sistema y si has iniciado sesión | Settings › Privacy & Security › Usage statistics › **Send anonymous usage statistics** |

La comprobación de actualizaciones se ejecuta una vez al iniciar. La comprobación de versión se ejecuta al iniciar y luego cada hora, y solo le pregunta al servidor de IndexOne si la versión que usas sigue siendo compatible. Con la comprobación de actualizaciones desactivada, **Check for updates** en Settings › About sigue funcionando, porque al pulsarlo eres tú quien lo pide. Cuando aceptas una actualización, IndexOne la descarga de la página pública de versiones de GitHub y comprueba su firma antes de instalarla. Consulta [Instalar y actualizar](/docs/install-and-updates/).

Las estadísticas de uso se envían por primera vez poco después de iniciar y luego como máximo una vez al día. Con el interruptor desactivado, no se envía nada.

> [!NOTE]
> Si has iniciado sesión en tu cuenta de IndexOne, el mensaje diario de uso se envía con el inicio de sesión de tu cuenta, como otras solicitudes a tu cuenta. Desactiva el interruptor si no quieres que se envíe.

## Sale solo si tú lo eliges

Todo lo que sigue ocurre solo después de que lo actives, inicies sesión o pulses un botón.

| Lo que eliges | Qué sale de tu Mac | A dónde va |
| --- | --- | --- |
| Iniciar sesión | Tus datos de acceso, o un inicio de sesión con Apple, Google o GitHub | El servidor de IndexOne |
| Guardar en Personal o en un espacio de organización | La reunión o la nota, con su grabación, transcripción, nota y archivos | Tu cuenta de IndexOne |
| Ivy on the web | Grabaciones y preguntas, para la transcripción, la nota y las respuestas; para Study notes y las preguntas sobre imágenes, también las imágenes o fotogramas de vídeo seleccionados | Los servidores de IndexOne y su proveedor de modelos de IA |
| Claude Code o Codex | Transcripciones, notas y preguntas, con los datos personales eliminados antes | Anthropic (Claude Code) u OpenAI (Codex), a través del programa de tu Mac |
| Local AI server en otra máquina | Texto de reuniones, con los datos personales eliminados antes | Solo la dirección que escribiste y confirmaste |
| Imágenes de las notas | Hasta cuatro imágenes por pregunta, o hasta 36 fotogramas de una grabación de pantalla por nota | Claude Code |
| Imágenes de un vídeo importado | Fotogramas del vídeo, leídos para colocar hasta 45 capturas de pantalla en la nota, solo si lo permites para ese vídeo | Claude Code o Codex |
| Conectores | Tu consulta de búsqueda, con los datos personales eliminados antes | Brave, Jira, Slack, Notion o ClickUp |
| Plugins y skills de Ivy | Tu solicitud de explorarlos, instalarlos o activarlos | Tu cuenta de IndexOne |
| Comentarios | Tu informe, y la captura de pantalla, las imágenes y los detalles técnicos que dejes adjuntos | El servidor de IndexOne |
| Informes de errores | Solo si lo aceptas: el tipo de error, el lugar en el código, la versión de la app y del sistema, la plantilla de pantalla y un número de informe aleatorio. Sin reuniones, notas, texto del error, cuenta ni correo. Se desactiva en Settings › Privacy & Security | El servidor de IndexOne |
| Descargas de modelos | Una solicitud de descarga. Sin contenido de reuniones | Hugging Face |

### Espacios personales y de organización

El selector de espacios, en la parte superior de la barra lateral, tiene **On this Mac**, **Personal** y tus organizaciones. On this Mac vive solo en tu Mac. Los espacios personales y de organización viven en tu cuenta de IndexOne, así que su contenido se guarda en los servidores de IndexOne. Consulta [Organizaciones](/docs/organizations/).

Personal y cada organización a la que perteneces también guardan una copia cifrada en este Mac, para que se abran sin conexión a la red. Las ediciones hechas sin conexión se envían cuando vuelves a estar en línea. Para sacar una grabación de su organización, elige **Move to On this Mac** en el menú de la reunión; a partir de entonces queda solo en este Mac.

### Dónde funcionan los espacios en la nube

Alojamos los servidores y la base de datos de IndexOne en la Unión Europea (AWS, Suecia). En el modo de Ivy en la nube por defecto, el texto necesario para una tarea va a Anthropic, que puede procesarlo fuera del EEE. Para Study notes y para las preguntas sobre imágenes, también se envían allí las imágenes o fotogramas de vídeo seleccionados. Consulta la [Política de privacidad](https://app.index-one.io/legal/en/privacy-policy.html) para más detalles.

### IA en la nube

Cada workspace tiene un único ajuste de IA en Settings › AI Models › AI in this workspace. **Ivy on this Mac** y un Local AI server en este Mac mantienen todo aquí. Estas opciones envían contenido fuera del Mac:

- **Ivy on the web** (Personal y organizaciones): las grabaciones van a los servidores de IndexOne, que generan la transcripción, la nota y las respuestas. Para Study notes y las preguntas sobre imágenes, las imágenes o fotogramas de vídeo seleccionados también van al proveedor de modelos de IA.
- **Claude Code** y **Codex**: las grabaciones se transcriben en este Mac. La transcripción, las notas y las preguntas van a Anthropic u OpenAI a través del programa `claude` o `codex` de tu Mac. Antes se eliminan los correos electrónicos, los números de tarjeta y de cuenta bancaria y los números de teléfono, y también los nombres si activas el enmascaramiento de nombres.

Claude Code y Codex permanecen desactivados hasta que permites el procesamiento en la nube una vez, en Settings › Privacy & Security › Cloud processing. Preguntar a Ivy on the web requiere el mismo permiso. Consulta [Redacción y procesamiento en la nube](/docs/redaction/) para saber qué se elimina y cómo ver lo que se envió.

### Local AI server

Un Local AI server en `localhost` en este Mac mantiene todo aquí. Un servidor en cualquier otra dirección solo se usa después de que confirmes esa dirección exacta, recibe la misma redacción que un proveedor en la nube, e IndexOne solo se conecta a la dirección que escribiste. Consulta [Local AI server](/docs/local-ai-server/).

### Conectores

La búsqueda web, Jira, Slack, Notion y ClickUp en Settings › Connectors están desactivados por defecto. Cada uno pide un consentimiento único antes de enviar nada, y envía solo tu consulta de búsqueda, redactada antes, nunca tus notas ni transcripciones. Sus claves y tokens se quedan en el llavero (Keychain) de tu Mac.

### Plugins y skills de Ivy

Explorar, instalar y activar plugins y skills de Ivy requiere tu cuenta de IndexOne. Una vez instalados, los plugins siguen funcionando cuando tu Mac está sin conexión. Consulta [Plugins](/docs/plugins/) y [Skills de Ivy](/docs/ivy-skills/).

### Comentarios

**Send feedback** envía tu título y tu texto al equipo de IndexOne. Tus notas, grabaciones y transcripciones nunca se adjuntan. Una captura de pantalla de la ventana, las imágenes que añadas y los detalles técnicos (la versión de la app y del sistema, la pantalla en la que estabas, el idioma y cualquier código de error) se envían solo si los dejas en el informe. Una captura de pantalla muestra todo lo que hay en la ventana, así que revísala antes de enviar. Consulta [Comentarios](/docs/feedback/).

### Descargas de modelos

Los modelos de Whisper, Ivy, detección de hablantes, búsqueda semántica y enmascaramiento de nombres se descargan de Hugging Face cuando los configuras o la primera vez que una función necesita uno. Una descarga no envía contenido de reuniones.

## Ver lo que se envió

Analytics tiene un panel **What leaves this Mac**. Para los últimos 7, 30 o 90 días, muestra las llamadas a la nube, los tokens enviados, lo que se eliminó antes de enviar y cada llamada reciente con su destino y su modelo. Consulta [Gráfico y analíticas](/docs/graph-and-analytics/).
