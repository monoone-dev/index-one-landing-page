---
title: Un recorrido por Settings
description: Todas las secciones de Settings de IndexOne en el orden en que las muestra la barra lateral, con lo que contiene cada una y dónde leer más sobre ella.
keywords: ajustes, preferencias, plan y uso, facturación y puestos, eliminar cuenta, apariencia, transparencia de la ventana, surface, audio, transcripción, almacenamiento, notas, modelos de ia, ivy, conectores, cuenta, privacidad, importaciones, copias de seguridad, health check, desarrollador, comentarios, acerca de
---

Settings se abre sobre la aplicación, con sus secciones en una barra lateral a la izquierda. Un cuadro **Search** en la parte superior de la barra lateral encuentra cualquier ajuste por su nombre. Esta página recorre las secciones en el orden en que las muestra la barra lateral.

## General y Appearance

- **General**: **Run setup again** vuelve a abrir la configuración del primer arranque. Tus ajustes actuales se conservan y aparecen rellenados.
- **Appearance**: el **App language** (System de forma predeterminada; al cambiarlo se recarga la ventana), **Light & dark** (Light, Dark o System), **Window transparency**, el **Accent color** (Blue de forma predeterminada, o Warm orange, Teal, Green, Orange o Pink) y dónde está la **Formatting toolbar** del editor de notas (**Top bar** o **Dock**).

IndexOne tiene un único aspecto, llamado Surface, en el Mac y en la web; los aspectos anteriores Studio, Paper y Minimalist se eliminaron en la [3.16](/changelog/#v3.16.0). La ventana del Mac es translúcida sobre la barra lateral. Window transparency define cuánto de tu escritorio se ve a través del cristal esmerilado: 0 % es lo más esmerilado. Cuando "Reduce transparency" está activado en macOS, la ventana se vuelve opaca.

## Capture

- **Audio & Capture**: el micrófono, **Capture system audio**, **Smart speech detection**, **Keep high-fidelity masters**, **Split "Others" into individual speakers**, **Recognise speakers across meetings**, **Remove speaker echo from recordings** y el **Voice trigger**. Consulta [Grabación](/docs/recording/).
- **Transcription**: el idioma de la transcripción (Auto-detect o un idioma fijo), el modelo Whisper, que se ejecuta en este Mac y se descarga una vez, y un **Custom model file** opcional.
- **Storage**: cuánto disco usan tus grabaciones en este Mac, un límite de almacenamiento, la eliminación automática de grabaciones antiguas, **Free up space now** y las grabaciones por recuperar. Consulta [Almacenamiento](/docs/storage/).

## Notes & AI

- **Notes**: cómo se escriben y se archivan las notas de reunión: el **Summary style** y tus propias plantillas, cómo se usan **Your typed notes**, el idioma de las notas, un **Workspace glossary**, **Flag potentially unsupported claims** y **Automatic filing**. Consulta [Notas](/docs/notes/).
- **AI Models**: quién genera las transcripciones, las notas y las respuestas en cada espacio de trabajo, la descarga de Ivy on this Mac y el Local AI server. Consulta [La IA en cada espacio de trabajo](/docs/ai-models/) y [Servidor de IA local](/docs/local-ai-server/).
- **Ivy**: qué hace tu asistente y qué recuerda: el asistente de voz durante la reunión y las sugerencias proactivas, el asistente de notas, la memoria entre reuniones, el índice de búsqueda, la auditoría semanal del vault y cuánto tiempo permanece cargado Ivy en el dispositivo. Consulta [Ivy](/docs/ivy/).
- **Connectors**: las herramientas a las que Ivy puede acceder (búsqueda web, Jira, Slack, Notion y ClickUp, cada una desactivada hasta que la permites), las **AI connections** para Claude Code y Codex, y el **Local server for Claude**. Consulta [Qué puede hacer Ivy](/docs/ivy-tools/) y [El servidor MCP local](/docs/mcp/).

## Plugins

Este grupo aparece solo cuando hay un plugin con ajustes activado en el lugar en el que trabajas, como **Screen recording**, **Languages** o **Study notes**. Los ajustes de cada plugin son una sección aquí; instalar y quitar plugins se hace en la pantalla Plugins. Consulta [Plugins](/docs/plugins/).

## Organization

- **Plan and usage** y **Billing and seats**: tu plan, cuánto has usado de sus cuotas y los puestos de una organización. Un plan se compra y se cambia en la app web. Consulta [Planes y facturación](/docs/plans-and-billing/).
- **Account**: sin sesión iniciada, es el propio formulario de inicio de sesión. Con la sesión iniciada, muestra la cuenta con la que has iniciado sesión, con **Sign out**. También enumera los **Old shared links** del sistema de uso compartido retirado, para que puedas detenerlos. Para eliminar tu cuenta, inicia sesión en IndexOne en la web y elige **Delete account** en Settings › Account.
- **Organization**: aparece cuando se elige una organización en el selector de espacios. Tiene pestañas para General (nombre, AI processing, acceso), Members, Spaces & access y Storage, además de una pestaña por cada plugin instalado en la organización. Consulta [Organizaciones](/docs/organizations/).

## Privacy & Data

- **Cloud storage**: aparece mientras has iniciado sesión. Todo lo que has grabado o subido a tu cuenta de IndexOne, en todos los espacios y organizaciones. Consulta [Almacenamiento](/docs/storage/).
- **Privacy & Security**: el **App lock**, lo que se elimina antes de que el texto salga (incluido el enmascaramiento de nombres), el consentimiento para el procesamiento en la nube, las imágenes en las notas, las carpetas bloqueadas, la comprobación de actualizaciones y **Send anonymous usage statistics**. Consulta [Bloqueo de la aplicación](/docs/app-lock/), [Censura de datos](/docs/redaction/) y [Qué sale de tu Mac](/docs/data-flow/).
- **Imports**: trae notas desde Notion, Obsidian, archivos Markdown y Apple Notes, restaura una copia de seguridad de IndexOne y mueve carpetas hacia y desde IndexOne en la web. Consulta [Importación y exportación](/docs/imports-and-export/).
- **Backups**: guarda todo como Markdown sin formato, restaurable en IndexOne. Consulta [Copias de seguridad y Health Check](/docs/backups/).
- **Health Check**: indica si todo lo que IndexOne necesita funciona. Consulta [Copias de seguridad y Health Check](/docs/backups/#health-check).
- **Developer**: el modo de desarrollador y el registro de la aplicación. Consulta [Modo de desarrollador y diagnósticos](/docs/diagnostics/).

## Help

- **Feedback**: los errores que informaste y las ideas que enviaste, con su estado y las respuestas del equipo. Consulta [Enviar comentarios](/docs/feedback/).
- **About**: la versión que usas, **Check for updates** y la instalación de una actualización, y los modelos de código abierto que usa IndexOne. Consulta [Instalación y actualizaciones](/docs/install-and-updates/).
