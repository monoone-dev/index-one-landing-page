---
title: Instalar y actualizar IndexOne
description: Instala IndexOne en tu Mac, comprueba la descarga, mantén la app actualizada y pasa tus notas y reuniones de un Mac antiguo a uno nuevo.
keywords: instalar, descarga, dmg, checksum, actualizar, comprobar versión, reiniciar, actualización obligatoria, mac nuevo, copia de seguridad, restaurar, apple silicon, install, update, download
---

Esta página explica cómo instalar IndexOne, mantenerlo actualizado y pasar tu trabajo a un Mac nuevo. Necesitas un Mac con chip Apple Silicon (M1 o posterior) y macOS 13.4 o posterior. No hay versión para Mac con chip Intel.

## Instalar

1. Descarga el archivo `.dmg` de la [última versión](https://github.com/monoone-dev/index-one-landing-page/releases/latest).
2. Abre el archivo y arrastra IndexOne a la carpeta **Aplicaciones**.
3. Abre IndexOne desde Aplicaciones.
4. Sigue la configuración inicial. Consulta [Tu primera grabación](/docs/first-recording/).

### Comprobar la descarga

Este paso es opcional. Cada versión incluye un archivo llamado `SHA256SUMS.txt`. Guárdalo en la misma carpeta que el `.dmg`, abre Terminal en esa carpeta y ejecuta:

```bash
shasum -a 256 --ignore-missing -c SHA256SUMS.txt
```

La línea del `.dmg` debe terminar en `OK`. Si no es así, borra el archivo y vuelve a descargarlo.

## Actualizar

1. Abre Ajustes › Actualizaciones.
2. Elige **Comprobar versión**.
3. Si hay una versión más reciente, elige **Descargar**. IndexOne comprueba la firma del archivo.
4. Elige **Instalar actualización**.
5. Elige **Reiniciar ahora** cuando quieras.

Termina antes cualquier grabación o procesamiento. IndexOne no instala ni reinicia mientras haya uno en curso. Para ver qué ha cambiado, elige **¿Qué hay de nuevo?** en la misma página.

### Comprobar al abrir la app

Ve a Ajustes › Actualizaciones › **Más** y usa **Buscar actualizaciones al iniciar**. Cuando está activado, IndexOne pregunta a GitHub una vez en cada arranque si hay una versión nueva. La solicitud identifica la app y su versión. No contiene nada de tu contenido.

### Cuando IndexOne te pide actualizar

A veces, una franja en la parte superior avisa de que hay una versión nueva. Elige **Actualizar y reiniciar** para hacerlo todo en un solo paso.

Si tu versión ya no funciona con IndexOne, verás **Actualiza IndexOne para continuar**. Elige también ahí **Actualizar y reiniciar**. Tus notas se quedan en tu Mac. Una grabación en curso no se interrumpe: el mensaje espera hasta que la termines.

Si la actualización falla, descarga la última versión e instálala sobre la anterior.

## Pasar a un Mac nuevo

El trabajo de Personal y de las organizaciones está en tu cuenta. Inicia sesión en el Mac nuevo para verlo. Para el trabajo de **En este Mac**, haz una copia y restáurala.

En el Mac antiguo:

1. Abre Ajustes › Copias y exportación.
2. Elige una carpeta que puedas llevar al Mac nuevo, por ejemplo en un disco externo.
3. Pon el formato en **Markdown + estructura**. Los demás formatos no permiten reconstruir tus carpetas.
4. Elige **Guardar una copia**.

En el Mac nuevo:

1. Instala IndexOne y completa la configuración inicial.
2. Abre Ajustes › Importar datos y elige **Copia de seguridad de IndexOne**.
3. Elige **Elegir y analizar** y selecciona la carpeta con la copia.
4. Revisa el resumen y empieza la restauración.

> [!WARNING]
> La copia no incluye las grabaciones de audio ni de pantalla, las tareas, la papelera ni las carpetas protegidas. Antes de hacerla, exporta las grabaciones que quieras conservar y quita la protección de las carpetas que quieras llevarte. Comprueba el Mac nuevo antes de borrar el antiguo.

Consulta [Copias de seguridad](/docs/backups/) para saber más sobre las copias y los formatos.

## Repetir la configuración inicial

Para volver a pasar por la configuración del primer arranque, abre Ajustes › Actualizaciones › **Más** y elige **Volver a ejecutar la configuración**.
