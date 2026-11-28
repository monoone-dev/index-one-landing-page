---
title: Modo desarrollador y diagnóstico
description: Activa el modo desarrollador para leer el registro de la app de IndexOne, filtrarlo y guardar un paquete de diagnóstico si necesitas investigar un problema.
keywords: modo desarrollador, registros, registro de la app, paquete de diagnóstico, depuración, fallo, solución de problemas, retención, sesión anterior, mostrar en finder
---

El modo desarrollador está desactivado por defecto. Actívalo cuando algo haya salido mal y quieras ver qué hizo realmente la app. No cambia nada en cómo IndexOne graba, transcribe o escribe notas.

## Activar el modo desarrollador

En Settings › Developer, activa **Developer mode**. En la barra lateral aparece un grupo **Developer mode** con el registro de la app. También puedes elegir **Open logs** en la fila **Logs** de la misma página.

## El registro de la app

El registro es una lista legible de lo que hizo IndexOne mientras se ejecutaba: etapas, recuentos y fallos. Contiene identificadores y nombres de etapas, nunca el texto de tus notas, el texto de las transcripciones, los títulos ni las claves.

- Cambia entre la sesión **Current** y la **Previous**. IndexOne conserva el registro de la sesión anterior para que se pueda leer un fallo después de reiniciar, incluidas las últimas palabras de una ejecución que falló.
- Filtra por nivel (**All**, **Errors**, **Warnings**, **Info**, **Debug**) o por el texto del mensaje.
- Haz clic en una fila para ver la entrada completa, con su hora, nivel, destino, mensaje y texto sin procesar, y **Copy entry**.
- Usa **Auto-refresh**, **Refresh**, **Copy**, **Reveal in Finder** o **Clear**.

## Cuánto tiempo se conserva el registro

El registro vive solo en este Mac. El visor del registro muestra las últimas 24 horas; las entradas más antiguas permanecen solo en el archivo del registro. El archivo en sí descarta las entradas de más de siete días y nunca supera los 16 MB, según el límite que se alcance primero, así que una sesión larga o muy ruidosa no puede llenar el disco.

## El paquete de diagnóstico

**Save diagnostics bundle** en la página del registro escribe un archivo de texto junto a los registros; **Reveal in Finder** abre esa carpeta. Contiene:

- la versión de la app, el sistema operativo y la arquitectura del chip
- los ajustes del registro
- los nombres de archivo de los modelos de voz que hay en el disco
- las entradas del registro de la sesión actual y de la anterior

Solo lee registros y nombres de archivo de modelos, nunca tus notas, grabaciones ni transcripciones. Aun así, puede contener rutas de archivo de tu Mac, y estas pueden incluir tu nombre de usuario de macOS.

> [!WARNING]
> No adjuntes el paquete de diagnóstico a una incidencia o discusión pública. Describe allí el problema o usa [Send feedback](/docs/feedback/). Si el equipo necesita el paquete, te lo pedirá en privado.

El archivo se queda en tu Mac. Solo sale si decides enviarlo.
