---
title: Limitaciones conocidas
description: Lo que IndexOne no hace o necesita para funcionar: requisitos de Mac y macOS, duración de las grabaciones, memoria, cuentas y controles de privacidad.
keywords: limitaciones conocidas, requisitos, apple silicon, intel, macos, límite de grabación, memoria, sin conexión, enmascaramiento de nombres, límites
---

Esta página enumera, sin rodeos, los límites de IndexOne con los que puedes encontrarte. Todos son ciertos en la aplicación tal como se distribuye.

## Mac y macOS

- IndexOne funciona en Mac con Apple Silicon (M1 o posterior) y macOS 13.4 o posterior. Desde la versión 3.19 ya no se admiten los Mac Intel. Consulta [Instalación y actualizaciones](/docs/install-and-updates/).
- Grabar la pantalla requiere macOS 14 o posterior y el plugin Screen recording. En sistemas más antiguos, la opción está oculta. Consulta [Grabación de pantalla](/docs/screen-recording/).

## Grabación

- Una grabación procesada en este Mac se detiene a las 4 horas. IndexOne te avisa antes de llegar al límite.
- Una grabación procesada en los servidores de IndexOne, con Ivy on the web, se detiene a las 2 horas.
- Cuando el almacenamiento de tu cuenta de IndexOne está lleno, las nuevas subidas y grabaciones en tu cuenta se pausan hasta que liberes espacio. Consulta [Almacenamiento](/docs/storage/).
- Si una organización desactiva el procesamiento en los servidores de IndexOne, una grabación guardada allí no recibe transcripción ni nota del servidor hasta que un propietario o administrador lo vuelva a activar.

## Ivy on this Mac

- Cada modelo de Ivy necesita una cantidad mínima de memoria. Si tu Mac tiene menos de la que el modelo necesita, Settings › AI Models muestra "This Mac doesn't have enough memory for Ivy". IndexOne elige un modelo que se ajuste a la memoria de tu Mac. Consulta [Modelos de IA](/docs/ai-models/).
- Los modelos se descargan una vez antes de poder ejecutarse. Hasta entonces, Ivy on this Mac no está disponible.

## Cuentas e internet

- Personal y los espacios de organización requieren que inicies sesión y una conexión la primera vez que se cargan. Después, su copia en este Mac se abre sin conexión, y las ediciones se envían cuando vuelves a estar en línea.
- Ivy on the web necesita conexión.
- Explorar e instalar plugins y skills de Ivy requiere tu cuenta de IndexOne. Los plugins instalados siguen funcionando sin conexión.

## Controles de privacidad

- El enmascaramiento de nombres está desactivado hasta que descargas su modelo, y solo cubre nombres en polaco e inglés. No puede ejecutarse durante una grabación; consulta [Censura de datos y procesamiento en la nube](/docs/redaction/).
- Los rostros, la escritura a mano y cualquier otra cosa visible en una imagen no se pueden enmascarar. Las imágenes solo salen del Mac si activas **Send note images to the AI model** o si permites que Claude Code o Codex vean las imágenes de un vídeo que importes. En los espacios Personal y de organización, Study notes y las preguntas sobre imágenes envían las imágenes o fotogramas de vídeo seleccionados al proveedor de IA en la nube.
- Una vez permitido el procesamiento en la nube, Settings no tiene ningún interruptor para revocarlo. Para detenerlo, elige Ivy on this Mac en cada espacio de trabajo.
- El bloqueo de la aplicación no detiene la grabación ni las aplicaciones conectadas. Una aplicación de IA conectada mediante el servidor MCP local puede seguir leyendo los espacios de trabajo que permitiste mientras la aplicación está bloqueada. Consulta [Bloqueo de la aplicación y Touch ID](/docs/app-lock/).
- Los bloqueos y la protección solo están disponibles en On this Mac, no en Personal ni en los espacios de organización.

## Copias de seguridad y cambio a un Mac nuevo

- Las copias de seguridad excluyen las carpetas bloqueadas, incluso si están desbloqueadas durante esta sesión. Tampoco incluyen la papelera, las tareas ni los elementos compartidos contigo. Todo lo demás se guarda sin cifrar en la carpeta que elijas. Consulta [Copias de seguridad](/docs/backups/).
- La clave que cifra tu biblioteca permanece en el llavero de tu Mac anterior. Para pasar a un Mac nuevo, crea una copia de seguridad con **Restorable in IndexOne** activado y restáurala en el Mac nuevo desde Settings › Imports.
