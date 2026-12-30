---
title: Enmascarado y procesamiento en la nube
description: Permite o detén el procesamiento en la nube, mira qué elimina IndexOne del texto antes de enviarlo a una IA externa y qué no puede ocultar.
keywords: enmascarado, redaction, anonimización, procesamiento en la nube, enmascarado de nombres, correos, teléfonos, tarjetas, iban, claude code, codex, imágenes, name masking
---

Cuando usas una IA fuera de tu Mac, IndexOne elimina primero del texto ciertos datos personales. Esta página muestra cómo permitir o detener ese tráfico y qué se le escapa al enmascarado.

![La página Procesamiento con la IA actual, el procesamiento en la nube y los ajustes de imágenes](shot:settings-ai "Ajustes › Procesamiento")

## Permitir o detener el procesamiento en la nube

Claude Code y Codex no se ejecutan hasta que permites el procesamiento en la nube.

1. Abre Ajustes › Procesamiento.
2. Junto a **Quién escribe el texto**, elige **Cambiar** y selecciona una IA.
3. Lee dónde se guardan tus notas, qué recibe la IA y qué se elimina.
4. Elige **Permitir y usar**.

El permiso abarca Claude Code y Codex en todos los lugares que los usan. Para retirarlo, elige **Desactivar** en **Procesamiento en la nube**. No se pueden crear notas ni respuestas nuevas con ellos hasta que vuelvas a permitirlo. Puedes cambiar a **Ivy en este Mac**.

**Revisar**, junto a **Consulta de prueba**, muestra la ruta actual en cualquier momento.

## Lo que siempre se elimina

IndexOne busca estos patrones y los sustituye antes de enviar:

- direcciones de correo electrónico
- números de teléfono
- números de tarjeta
- números de cuenta bancaria

Los valores reales se vuelven a poner en la nota o la respuesta en tu Mac. Las fechas y los importes se envían, porque un resumen los necesita.

Esto se aplica a Claude Code, a Codex, a la opción [Usar tu propio servidor de IA](/docs/local-ai-server/) en otro ordenador y a las búsquedas en servicios conectados. Con Ivy en este Mac no se envía nada, así que no se elimina nada.

Ivy en la web funciona de otra forma: tus grabaciones van a los servidores de IndexOne tal cual. Consulta [Qué sale de tu Mac](/docs/data-flow/).

## Nombres

> [!WARNING]
> En la versión 3.42 no se puede descargar el modelo de enmascarado de nombres, así que no puedes activar el enmascarado de nombres por primera vez. Cuenta con que los nombres se enviarán a una IA externa. Si un nombre no debe salir de tu Mac, usa Ivy en este Mac.

El enmascarado de nombres sigue funcionando en los Mac que ya tienen el modelo. Encuentra nombres en textos en polaco y en inglés, y puede pasar algunos por alto. El interruptor es **Ocultar correos y nombres antes de enviar**, en Ajustes › Procesamiento. Los correos se eliminan tanto si está activado como si no.

En esos Mac, el enmascarado se pausa durante una grabación. Una pregunta que hagas entonces queda retenida. Elige **Enviar sin enmascarado de nombres** para enviarla igualmente, o guárdala hasta que termine la grabación.

## Imágenes

El texto de las imágenes se lee en tu Mac y se envía con el texto de la nota, después de eliminar los mismos patrones.

Las imágenes se quedan en tu Mac salvo que actives **Enviar las imágenes de las notas al modelo de IA**, que funciona con Claude Code, o permitas las imágenes de un vídeo que importes. Nada de lo que hay dentro de una imagen se puede enmascarar, incluidas las caras, la letra manuscrita y los nombres de una diapositiva.

## Comprobar qué se eliminó

Cambia a **En este Mac** y abre Ajustes › Llamadas a modelos. **Patrones eliminados** muestra el total. **Detalles**, junto a una llamada, indica cuántos correos, teléfonos, tarjetas y nombres se eliminaron, y avisa cuando los nombres no se enmascararon.

## Lo que el enmascarado no puede hacer

El enmascarado oculta patrones. No convierte un texto en anónimo: los cargos, los nombres de empresas, los proyectos y la propia historia pueden seguir identificando a alguien. También puede escaparse un número escrito de forma poco habitual. Para reuniones delicadas, trabaja en «En este Mac» con Ivy en este Mac.
