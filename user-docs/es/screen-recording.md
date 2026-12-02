---
title: El plugin Screen recording
description: Graba tu pantalla con una reunión, elige una pantalla, ventana o app, reprodúcela sincronizada con la transcripción y pon fotogramas clave en la nota.
keywords: grabación de pantalla, plugin, voz y pantalla, selector de fuente, ocultar indexone, pestaña recording, reproductor, guardar vídeo, pantallas en notas de ia, fotogramas, resolución, velocidad de fotogramas, macos 14
---

El plugin gratuito Screen recording graba tu pantalla junto con tu voz. El vídeo se reproduce sincronizado con la transcripción, y algunos fotogramas clave pueden pasar a la nota. Hasta que instales el plugin, los controles de grabación de pantalla permanecen ocultos. Grabar la pantalla en un Mac es gratis; guardar las grabaciones de pantalla en la nube requiere Personal o Team.

## Instalarlo

1. Inicia sesión en tu cuenta de IndexOne. Los plugins necesitan una cuenta; una vez instalados, siguen funcionando cuando tu Mac está sin conexión.
2. Abre **Plugins** en la barra izquierda y elige **Screen recording**.
3. Elige **Install** y selecciona dónde debe funcionar: On this Mac, Personal o una organización. El plugin funciona solo en los lugares donde lo instalas, y cada lugar tiene sus propios ajustes. Solo los administradores de una organización pueden instalarlo para esa organización.

Consulta [Plugins](/docs/plugins/) para saber cómo funcionan los plugins en general.

> [!NOTE]
> Grabar la pantalla en el Mac requiere macOS 14 o posterior. En macOS 13, la opción muestra «Voice + screen needs macOS 14 or later.» La primera vez, macOS te pide permitir IndexOne en Screen & System Audio Recording; el selector de fuente tiene un botón que abre el lugar correcto en System Settings.

## Solo voz o voz + pantalla

En la pantalla Record y en la barra de grabación, elige qué grabar:

- **Voice**: tu micrófono y el audio del sistema, como siempre.
- **Voice + screen**: lo mismo, más la pantalla.

El valor por defecto para las grabaciones nuevas se define en los ajustes del plugin.

## Elegir una fuente

Con Voice + screen, se abre un selector de fuente. Sus pestañas enumeran tus pantallas (**Entire screen**), ventanas individuales (**Window**) de todos los escritorios y apps (**App**), con miniaturas en vivo y un campo de búsqueda. Recuerda la última fuente que usaste.

Una ventana minimizada, oculta o situada en otro escritorio se marca como tal. Si macOS no puede capturarla, IndexOne graba solo tu voz y te lo dice.

Mientras grabas puedes:

- **Hide screen**: dejar de grabar la imagen durante un tiempo. Tu voz sigue grabándose.
- **Change source**: cambiar a otra pantalla, ventana o app. Tu voz sigue grabándose sin cortes.

### Ocultar IndexOne de las grabaciones

Cuando grabas una pantalla entera, **Hide IndexOne from recordings** (en la pestaña Entire screen del selector y en los ajustes del plugin) decide si la ventana principal de IndexOne aparece en el vídeo. Está activado por defecto. Desactívalo si quieres grabar el propio IndexOne. La barra de grabación y otras superposiciones de IndexOne nunca se graban. El interruptor surte efecto al instante, también durante una grabación.

## Reproducirla

Una reunión con grabación de pantalla tiene una pestaña **Recording**. El reproductor reproduce el vídeo de la pantalla sincronizado con el audio, y la línea de tiempo tiene una pista **Screen**: haz clic en ella para saltar a un momento. Las partes rayadas de la pista muestran dónde la pantalla estuvo oculta y solo se grabó tu voz.

Puedes acoplar el reproductor, reducirlo a un minirreproductor, mostrarlo en imagen en imagen o a pantalla completa, o cerrarlo.

Para guardar una copia, elige **Save video…** en el menú More de la reunión. Guarda el vídeo de la pantalla junto con el audio de la reunión.

## Pantallas en tus notas

Cuando una reunión tiene una grabación de pantalla, IndexOne elige los momentos en que la pantalla fue importante y añade a la nota algunos fotogramas de ellos como imágenes.

El interruptor es **Screens in AI notes** en los ajustes del plugin, bajo **All your devices**. Está activado por defecto y se guarda en tu cuenta.

> [!NOTE]
> En tu Mac, el texto de cada fotograma se lee y se usa como texto. Las imágenes en sí van a la IA solo si eliges **Allow sending images**, y solo Claude Code las recibe, hasta 36 fotogramas por nota de reunión. Codex e Ivy on this Mac reciben el texto reconocido. Los rostros, la escritura a mano y cualquier otra cosa visible en una imagen no se pueden enmascarar como el texto. Cada envío queda registrado en What leaves this Mac, en Analytics. Consulta [Redacción](/docs/redaction/).

## Ajustes

Abre Settings y elige **Screen recording** en Plugins. Los ajustes de **This Mac** se quedan en este dispositivo:

| Ajuste | Opciones |
| --- | --- |
| Default mode | Voice o Voice + screen |
| Quality | 1080p o 720p, cada una con su tamaño por hora |
| Frame rate | 15 fps o 30 fps, cada una con su tamaño por hora |
| Hide IndexOne from recordings | Activado o desactivado |

La página también muestra aproximadamente cuántas horas de pantalla caben en tu espacio libre, y si macOS permite a IndexOne grabar tu pantalla.

## Almacenamiento y carpetas bloqueadas

Los vídeos de pantalla se quedan en tu Mac igual que el audio. En una carpeta bloqueada se cifran junto con la línea de tiempo de los títulos de ventana.

El vídeo de pantalla cuenta para el límite de almacenamiento de Settings › Storage. Cuando IndexOne libera espacio allí, elimina primero el vídeo de pantalla de las grabaciones más antiguas y después su audio. Las notas y las transcripciones se conservan, y la reunión indica que el vídeo se eliminó para ahorrar espacio. Consulta [Almacenamiento](/docs/storage/).
