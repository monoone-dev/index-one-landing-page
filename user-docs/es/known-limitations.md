---
title: Limitaciones conocidas
description: Mira qué necesita IndexOne y dónde están sus límites, como las versiones de macOS, la duración de las grabaciones, nombres, bloqueos y trabajo sin conexión.
keywords: limitaciones conocidas, requisitos, apple silicon, macos, límite de grabación, duración del vídeo, memoria, sin conexión, enmascarado de nombres, copias, known limitations, requirements
---

Consulta esta página antes de confiar a IndexOne algo importante o cuando te falte una función en tu Mac.

## Mac y macOS

- IndexOne necesita un Mac con Apple Silicon (M1 o posterior) y macOS 13.4 o posterior. No funciona en Mac con Intel.
- La [grabación de pantalla](/docs/screen-recording/) necesita macOS 14 o posterior.
- Ivy en este Mac necesita memoria suficiente. Si la tuya es poca, Ajustes › Procesamiento › Más dice **Este Mac no tiene memoria suficiente para Ivy.** Ahí puedes elegir otra IA. Consulta [Elige tu IA](/docs/ai-models/).

## Duración de las grabaciones

| Qué grabas o importas | Duración máxima |
| --- | --- |
| Una grabación en «En este Mac», o en Personal cuando tu Mac hace la transcripción | 4 horas |
| Una grabación procesada en los servidores de IndexOne | 2 horas |
| Una grabación guardada en una organización | 2 horas |
| Un vídeo importado | 2 horas |

IndexOne te avisa 10 minutos antes de que una grabación llegue al límite. Para una reunión más larga, termina la grabación y empieza otra. Si queda poco almacenamiento en la cuenta, el tiempo puede reducirse aún más.

## Privacidad

- **Los nombres se envían a la IA externa.** En la versión 3.42 no se puede descargar el modelo de enmascarado de nombres, así que el enmascarado solo funciona en los Mac que ya lo tienen. Incluso en ellos puede pasar nombres por alto. Consulta [Enmascarado y procesamiento en la nube](/docs/redaction/).
- **Las imágenes no se pueden enmascarar.** Si permites enviar imágenes, las caras, la letra manuscrita y el texto que contengan van tal cual.
- **El contenido de la cuenta no está cifrado de extremo a extremo.** Consulta [Qué sale de tu Mac](/docs/data-flow/).

## Bloqueos

- Las carpetas protegidas solo funcionan en «En este Mac».
- Bloquear la app no detiene una grabación en curso.
- La pantalla compartida se detecta a partir de las ventanas de apps conocidas, así que puede no detectarse.
- Una carpeta protegida solo se abre con la clave del llavero de ese Mac. Si se pierde la clave, el contenido no se puede recuperar. Consulta [Bloquear la app y las carpetas](/docs/app-lock/).

## Copias de seguridad

- Las copias de seguridad no incluyen el audio, las grabaciones de pantalla, las tareas, la papelera ni las carpetas protegidas.
- Los archivos de las copias no están cifrados.
- No hay copias programadas. Consulta [Copias de seguridad](/docs/backups/).

## Trabajar sin conexión

- «En este Mac» funciona sin conexión una vez descargados los modelos, siempre que uses Ivy en este Mac.
- Personal y las organizaciones necesitan conexión la primera vez. Después puedes abrir sin conexión la copia de tu Mac, y tus cambios se envían cuando vuelves a estar en línea.
- Claude Code, Codex, Ivy en la web y los servicios conectados necesitan conexión.

## Lugares de la cuenta

- Cuando el almacenamiento de la cuenta está lleno, las grabaciones nuevas y las subidas a la cuenta quedan en pausa. Consulta [Almacenamiento](/docs/storage/).
- Las fuentes de las respuestas de Ivy solo muestran la hora en la grabación en Personal y en las organizaciones. En «En este Mac», una fuente abre la grabación sin hora.
