---
title: Grabación y transcripción
description: Cómo IndexOne graba tu micrófono y, con la captura del audio del sistema activada y el permiso de macOS concedido, el otro lado de una llamada, transcribe en tu Mac con Whisper en modo local o en los servidores de IndexOne en modo servidor, muestra subtítulos en directo y recupera una grabación fallida.
keywords: grabación, transcripción, whisper, subtítulos en directo, audio del sistema, micrófono, me others, procesar más tarde, recuperar grabación, generar nota de nuevo, límite de cuatro horas, eco, altavoces
---

IndexOne graba tu micrófono y, con la captura del audio del sistema activada y el permiso de macOS concedido, el otro lado de la llamada, convierte ambos en una única transcripción y después hace que Ivy escriba la nota. En el modo local, IndexOne transcribe la grabación en tu Mac con Whisper. En el modo de procesamiento en servidores (Ivy on the web), la transcripción se genera en los servidores de IndexOne. Esta página explica qué ocurre mientras grabas, qué ajustes influyen y qué hacer cuando una grabación no se convierte en nota.

![Una grabación en curso con Ivy respondiendo a una pregunta junto a la transcripción en directo](shot:record-ivy "Grabando, con la transcripción en directo a la derecha y Ask Ivy abierto sobre la nota")

## Dos flujos, una transcripción

IndexOne graba dos fuentes por separado:

- **Me**: tu micrófono. Elige cuál en Settings › Audio & Capture › Microphone. "System default" sigue la entrada de macOS; un dispositivo elegido vuelve al predeterminado si lo desconectas.
- **Others**: el sonido de la llamada en tu Mac, de Zoom, Meet, Teams o cualquier otra aplicación. Actívalo o desactívalo con **Capture system audio** en Settings › Audio & Capture. La primera vez, macOS te pide que permitas a IndexOne en Screen & System Audio Recording.

Cada flujo se transcribe por separado y los dos se combinan por tiempo en una única transcripción Me / Others.

> [!TIP]
> Usa auriculares cuando captures el audio del sistema. Con altavoces, las voces de los demás participantes también llegan a tu micrófono. Si grabas con altavoces, **Remove speaker echo from recordings** en Settings › Audio & Capture elimina sus voces de la pista de tu micrófono después de cada grabación, en tu Mac.

## Iniciar y detener

Inicia una grabación desde la pantalla Record, la barra de grabación flotante o el icono de IndexOne en la barra de menús. La barra se puede sacar de la ventana principal, de modo que se queda encima de tu llamada.

Antes de empezar, la fila **Saves to** de la pantalla Record muestra adónde va la grabación (On this Mac, Personal o un espacio de una organización), una insignia que indica dónde se generan la transcripción y la nota, y cuánto tiempo puedes grabar. La primera vez que grabas, IndexOne te recuerda que avises a todos los asistentes de que se está grabando. Consulta [Organizaciones](/docs/organizations/) para grabar en un espacio.

Cuando detienes la grabación, eliges:

- **Stop and create the note now**: IndexOne termina la transcripción e Ivy escribe la nota.
- **Process later**: la grabación espera en este Mac en la Processing queue (Browse › Processing queue). Usa **Process now** para una grabación o **Process all** para todas. No se escribe ni se envía nada hasta que la procesas.

Puedes seguir trabajando mientras se transcribe una grabación larga.

> [!NOTE]
> En el espacio «En este Mac» (On this Mac), una sola grabación está limitada a 4 horas. Una grabación procesada en los servidores de IndexOne se detiene a las 2 horas, y una guardada en una organización, a las 2 horas de forma predeterminada. IndexOne te avisa unos minutos antes del límite, y después detiene la grabación y escribe la nota. Cuando grabas en tu cuenta, el tiempo restante también puede estar limitado por tu almacenamiento.

### Inicio con manos libres

Con **Voice trigger** activado (Settings › Audio & Capture), di "start recording" y IndexOne empieza. Escucha con tu modelo Whisper mientras está inactivo, en tu Mac.

## Transcripción

En el modo local, IndexOne transcribe la grabación en tu Mac con Whisper. En el modo de procesamiento en servidores (Ivy on the web), la transcripción se genera en los servidores de IndexOne. Para la transcripción en tu Mac, en Settings › Transcription:

- **Language**: Auto-detect, o fuerza un idioma. Forzarlo ayuda cuando hablas sobre todo un idioma, porque la detección automática puede fallar en clips cortos.
- **Model**: IndexOne recomienda un tamaño para tu Mac y lo descarga una vez. **Show every size** muestra los demás. Los modelos más grandes son más precisos y más lentos.
- **Custom model file**: indica a IndexOne tu propio archivo de modelo Whisper en su lugar.

Extras opcionales en Settings › Audio & Capture:

- **Smart speech detection** omite los silencios para obtener transcripciones más limpias y rápidas. Recomendado.
- **Keep high-fidelity masters** conserva un archivo aparte de calidad completa para tu micrófono y otro para el audio del sistema. Aproximadamente duplica el espacio en disco que usa una reunión. Expórtalos desde el menú More de la reunión con **Export master (mic)…** y **Export master (system)…**.
- **Split "Others" into individual speakers** etiqueta a las personas del otro lado como Speaker 1, 2, 3. Es experimental, necesita audio del sistema y descarga unos 40 MB de modelos la primera vez.
- **Recognise speakers across meetings** reconoce al mismo interlocutor en reuniones posteriores, en tu Mac. Es experimental y opcional, y guarda una huella de voz de los participantes remotos. **Forget** elimina una, **Forget all** las elimina todas.

## Subtítulos en directo

Mientras grabas, el panel **Live transcript** muestra subtítulos a medida que la gente habla. Proceden de un pequeño modelo de subtítulos en el dispositivo que IndexOne descarga junto con tu modelo de transcripción; IndexOne nunca ejecuta un modelo grande en directo, para que tu Mac no se caliente. El estado del panel indica qué voces puede seguir, por ejemplo **Me + Others** o **Me only**.

Los subtítulos son solo una vista previa. La transcripción guardada se genera a partir de la grabación completa cuando la detienes. Si los subtítulos se detienen, se pausan para que tu Mac se enfríe o se ocultan porque una carpeta está bloqueada, la grabación en sí continúa. **Restart captions** lo intenta de nuevo.

El panel también puede traducir los subtítulos a medida que llegan. Elige un idioma en el menú **Translate**, en la parte superior del panel. Consulta [Idiomas y traducción](/docs/languages/).

Ivy puede responder preguntas durante la reunión. Consulta [Conoce a Ivy](/docs/ivy/#ivy-while-you-record).

## Cuando la captura falla

IndexOne te lo indica en pantalla en lugar de continuar en silencio:

- Si el audio del sistema se detiene de forma inesperada, IndexOne lo dice y mantiene la grabación de tu micrófono, para que sepas que puede faltar el otro lado.
- Si un problema de dispositivo o de almacenamiento detiene el audio, IndexOne conserva lo grabado y escribe la nota a partir de eso.
- Una grabación sin voz muestra "Nothing to send — no speech was recorded" y se queda en este Mac.

### Una grabación que no se convirtió en nota

Tu audio no se elimina cuando algo falla. Solo se elimina después de que se ha creado una nota.

- **Transcribe again**: la transcripción no terminó, pero la grabación sigue en el disco. Ejecútala de nuevo para obtener la transcripción y la nota.
- **Recover recording**: la reunión terminó con un error pero conserva su audio. IndexOne lo transcribe y escribe la nota. Si vuelve a fallar, muestra el motivo, y **Copy error** lo copia para un informe.
- **Generate note again**: la transcripción está lista pero la nota falló. Esto escribe la nota a partir de la transcripción guardada sin volver a transcribir la grabación.

**Settings › Storage › Recordings to recover** enumera las grabaciones conservadas que no tienen reunión. **Recover** convierte una en una reunión con transcripción y nota. **Export as WAV** guarda una copia en tu carpeta Descargas y nunca modifica el original. La lista aparece solo cuando hay algo que recuperar.

## Páginas relacionadas

- [Tu primera grabación](/docs/first-recording/)
- [El plugin Screen recording](/docs/screen-recording/)
- [Almacenamiento](/docs/storage/): límites del espacio que usan las grabaciones.
- [Atajos](/docs/shortcuts/)
