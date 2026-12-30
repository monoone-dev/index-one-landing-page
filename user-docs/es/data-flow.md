---
title: Qué sale de tu Mac
description: Mira qué guarda IndexOne en tu Mac, qué envía de forma predeterminada y cómo desactivarlo, y qué sale solo cuando tú lo decides.
keywords: privacidad, flujo de datos, red, comprobación de actualizaciones, estadísticas de uso, informes de errores, telemetría, nube, cuenta, sin conexión, llamadas a modelos, privacy, data flow
---

Usa esta página para decidir qué permites enviar a IndexOne: qué se queda en tu Mac, qué sale de forma predeterminada y qué sale solo después de que lo elijas.

## Qué se queda en este Mac

Trabaja en **En este Mac** con **Ivy en este Mac** escribiendo el texto y tu contenido se crea y se guarda en tu ordenador:

- grabaciones de audio y de pantalla
- transcripciones, hechas por un modelo de voz en tu Mac
- notas, tareas, recordatorios, personas y temas
- preguntas a Ivy, sus respuestas y el índice de búsqueda
- claves de cifrado, guardadas en el llavero de macOS

Para esto no necesitas cuenta. Una vez descargados los modelos, funciona sin conexión de red.

## Qué envía IndexOne de forma predeterminada

Ninguno de estos mensajes contiene reuniones, notas, transcripciones ni nombres de archivos.

| Qué | Qué contiene | Cómo desactivarlo |
| --- | --- | --- |
| Comprobación de actualizaciones, una vez en cada arranque | Una solicitud a GitHub de la versión más reciente, con el nombre y la versión de la app | Ajustes › Actualizaciones › Más › **Buscar actualizaciones al iniciar** |
| Comprobación de versión, al arrancar y después cada hora | La versión de tu app, enviada a IndexOne para saber si sigue siendo compatible | El mismo interruptor, si nunca se ha usado una cuenta en este Mac |
| Estadísticas de uso, como máximo una vez al día | Un ID de instalación aleatorio, la versión de la app, la de macOS, el tipo de procesador, el idioma y la región del sistema | Ajustes › Informar de un problema › **Enviar estadísticas de uso** |
| Modelos auxiliares de voz, la primera vez que una grabación los necesita | Una solicitud de descarga a Hugging Face | Ajustes › Sonido e interlocutores › **Omitir los silencios** y **Distinguir las voces en la grabación**, antes de tu primera grabación |

Cuando ya se ha usado una cuenta en este Mac, la comprobación de versión se ejecuta incluso con el interruptor desactivado. Las estadísticas de uso se envían sin tu cuenta.

## Qué sale solo cuando tú lo decides

### Informes a IndexOne

- **Informes de errores.** IndexOne pregunta una vez si enviarlos. Si aceptas, un informe contiene el tipo y el código del error, el punto del código de la app, las versiones de la app y de macOS, la hora, el tipo de pantalla y un ID de informe aleatorio. No incluye el texto del error, tu contenido ni tu cuenta. Cámbialo en Ajustes › Informar de un problema › **Enviar informes de errores**.
- **Comentarios.** Un informe que escribas va a IndexOne con las imágenes y los detalles técnicos que dejes adjuntos. Después, IndexOne comprueba si hay respuestas. Consulta [Obtener ayuda](/docs/diagnostics/).

### Tu cuenta

- **Iniciar sesión** envía tus datos de acceso a IndexOne, o usa Apple, Google o GitHub.
- **Personal y las organizaciones** guardan su contenido en los servidores de IndexOne: notas, transcripciones y grabaciones. Esto incluye las reuniones transcritas en tu Mac. En el Mac queda una copia cifrada para que puedas abrirlos sin conexión.
- **Ivy en la web** envía tus grabaciones tal cual, y tus preguntas, a los servidores de IndexOne. Estos crean la transcripción, la nota y las respuestas con ayuda de proveedores de IA externos.
- Mientras tienes la sesión iniciada, IndexOne contacta periódicamente con sus servidores para sincronizar, comprobar tu plan y buscar respuestas a tus informes.

> [!IMPORTANT]
> El contenido de Personal y de las organizaciones no está cifrado de extremo a extremo. IndexOne, como operador, puede leerlo en sus servidores. Los bloqueos de tu Mac no cambian eso.

La [política de privacidad](https://app.index-one.io/legal/en/privacy-policy.html) enumera los proveedores, la ubicación de los servidores y cuánto tiempo se conservan los datos.

### IA fuera de este Mac

Antes de enviar nada, IndexOne elimina del texto los correos electrónicos, los números de teléfono, los números de tarjeta y los de cuenta bancaria. Las imágenes van tal cual. Los nombres se mantienen salvo que el enmascarado de nombres funcione en tu Mac. Consulta [Enmascarado y procesamiento en la nube](/docs/redaction/).

| Qué activas | Qué se envía | Adónde va |
| --- | --- | --- |
| Claude Code | Transcripciones, preguntas y los fragmentos que encuentra Ivy | Anthropic |
| Codex | El mismo texto | OpenAI |
| Servidor de IA local en otro ordenador | El mismo texto, nunca imágenes | La dirección que confirmaste |
| **Enviar las imágenes de las notas al modelo de IA** | Hasta cuatro imágenes de la nota con una pregunta, o hasta 36 fotogramas de una grabación de pantalla con una reunión | Anthropic, a través de Claude Code |
| Imágenes de un vídeo que importas | Fotogramas de ese vídeo; IndexOne pregunta cada vez | Anthropic u OpenAI |
| **Reglas y después preguntar al modelo** en el archivado automático | Tu instrucción, los títulos, los nombres de las carpetas, el mes y el tipo de cada elemento, hasta tres etiquetas (personas, temas, etiquetas) y la primera línea de una nota sin título | La IA que usas |

Claude Code y Codex siguen desactivados hasta que permites el procesamiento en la nube. Para detenerlos, elige **Desactivar** en **Procesamiento en la nube**, en Ajustes › Procesamiento. Un Servidor de IA local en este Mac no envía nada fuera.

### Servicios y otras apps

- Los **Servicios conectados** están desactivados hasta que aceptas cada uno. La búsqueda web de Brave, Jira, Slack y Notion reciben una consulta de búsqueda de la que se han eliminado los mismos datos. En ClickUp, IndexOne lee las tareas actualizadas recientemente y no envía ninguna consulta.
- Los **servidores MCP que añadas** reciben las consultas de Ivy después de que lo aceptes.
- **Mis agentes** permite que apps de IA de este Mac lean tus notas. La conexión se queda en el Mac, pero la app que lee una nota puede enviarla a su propio proveedor. Consulta [Conectar apps de IA con MCP](/docs/mcp/).
- Los **complementos y las habilidades de Ivy** del catálogo en línea se cargan a través de tu cuenta.
- Los **modelos de voz, de Ivy y de búsqueda** llegan de Hugging Face cuando los descargas.

## Comprobar qué se envió a la IA

1. Cambia a **En este Mac**.
2. Abre Ajustes › Llamadas a modelos.
3. Elige los últimos 7, 30 o 90 días.
4. En **Llamadas recientes**, elige **Detalles** para ver el destino, el modelo, la hora y cuántos datos se eliminaron.

La lista registra las llamadas, no el texto que contenían.
