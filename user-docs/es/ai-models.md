---
title: Elige tu IA
description: Elige qué IA escribe tus notas y respuestas en cada lugar, desde Ivy en este Mac o en la web hasta Claude Code, Codex o tu propio servidor.
keywords: procesamiento, modelos de ia, ivy en este mac, ivy en la web, claude code, codex, procesamiento en la nube, whisper, modelo de transcripción, descargar ivy, ai models, processing
---

Tú decides qué IA escribe tus notas y respuestas, y si eso ocurre en tu Mac. «En este Mac», Personal y cada organización guardan su propia elección.

![La página Procesamiento de los ajustes de «En este Mac»: Ivy en este Mac escribe el texto, con las secciones de procesamiento en la nube y de imágenes y enmascarado debajo](shot:settings-ai "Ajustes › Procesamiento")

## Cambiar la IA de un lugar

1. Ve al lugar con el selector de la parte superior de la barra lateral.
2. Abre Ajustes › Procesamiento.
3. Junto a **Quién escribe el texto**, elige **Cambiar**.
4. Escoge una IA. IndexOne muestra qué se enviaría y adónde, y te pide que confirmes.

El cambio se aplica a partir de la siguiente nota o pregunta. Lo que ya tienes se queda como está. **Revisar**, junto a **Consulta de prueba**, muestra la ruta que sigue ahora tu texto.

## Qué hace cada opción

| Opción | Transcripción | Notas y respuestas |
| --- | --- | --- |
| **Ivy en este Mac** | En este Mac | En este Mac |
| **Ivy en la web** (solo Personal y organizaciones) | En los servidores de IndexOne | En los servidores de IndexOne |
| **Claude Code** | En este Mac | Se envían a Claude Code |
| **Codex** | En este Mac | Se envían a Codex |
| **Servidor de IA local** (cuando lo hayas configurado) | En este Mac | En el servidor que ejecutas |

Ivy en este Mac es la opción predeterminada. En Personal y en las organizaciones, un Mac sin memoria suficiente para ella empieza con Ivy en la web.

Con Ivy en este Mac, nada va a una IA externa. En Personal o en una organización, la grabación terminada, la transcripción y la nota se guardan igualmente en ese lugar. El panorama completo está en [Qué sale de tu Mac](/docs/data-flow/).

## Descargar Ivy

Ivy en este Mac necesita un modelo, que descargas una sola vez. Abre Ajustes › Procesamiento › Más. La fila **Ivy en este Mac** muestra el tamaño y un botón **Descargar**, o **Listo** cuando el modelo ya está. Si tu Mac no puede ejecutarlo, la fila lo indica.

## Usar Claude Code o Codex

Los dos usan la herramienta de línea de comandos instalada en tu Mac y tu propio inicio de sesión en ella.

1. Instala la herramienta e inicia sesión en ella. Codex debe ser la versión 0.147 o posterior.
2. Abre Ajustes › Procesamiento › Más y mira su tarjeta en **Conexiones de IA**. Si falta algo, la tarjeta dice qué hacer.
3. Elige la herramienta en **Quién escribe el texto**.
4. Si el procesamiento en la nube está desactivado, elige **Permitir y usar**.

Ese permiso abarca las dos herramientas en todos los lugares que las usan. Para retirarlo, elige **Desactivar** en **Procesamiento en la nube**. Después, no pueden escribir notas ni respuestas nuevas hasta que vuelvas a permitirlo.

Los correos electrónicos, los números de teléfono, los números de tarjeta y los números de cuenta bancaria se enmascaran antes de enviar el texto. Los nombres solo se enmascaran cuando el enmascarado de nombres está activado y el modelo ya está en tu Mac. En la versión 3.42 ese modelo no se puede descargar. Consulta [Enmascarado y procesamiento en la nube](/docs/redaction/).

## Elegir el modelo de transcripción

Las transcripciones hechas en tu Mac usan Whisper. Abre Ajustes › Sonido e interlocutores para definir el **Idioma hablado**, ver el **Modelo en el Mac** y descargar otro. **Archivo propio** te permite usar un archivo de modelo Whisper que ya tengas.

## Cuando una organización desactiva el procesamiento

Los propietarios y administradores pueden desactivar el procesamiento en los servidores de IndexOne. Entonces Ivy en la web muestra «Desactivado por tu organización» y no se puede elegir. El procesamiento en tu Mac sigue funcionando. Consulta [Personal y organizaciones](/docs/organizations/).
