---
title: Grafo, personas y analíticas
description: Las personas y los proyectos que IndexOne encuentra en tus reuniones, el grafo completo de Ivy y Analytics, con el registro de todo lo que ha salido de tu Mac.
keywords: grafo, grafo de conocimiento, personas, proyectos, entidades, ficha, compromisos, datos, registro de decisiones, grafo completo de ivy, analíticas, estadísticas, hilos de temas, resumen semanal, qué sale de este mac, llamadas a la nube, tokens
---

Mientras grabas y escribes, IndexOne reconoce a las personas y los proyectos de los que hablas y los conecta en un grafo, en tu Mac. Browse › Graph y Browse › People te permiten explorarlo, la página de Ivy lo dibuja todo como un único mapa, y Browse › Analytics muestra cuánto te reúnes y qué ha salido exactamente de tu Mac.

## El grafo se construye solo

Cada nota de reunión nombra a las personas y los proyectos que menciona. IndexOne los enlaza entre reuniones de forma automática, sin configuración: abre una persona o un proyecto y verás todas las reuniones en las que apareció. **Link people & projects**, en el menú More de una reunión, enlaza las personas y los proyectos de su nota.

El grafo solo muestra lo que puedes abrir. Los elementos de una carpeta bloqueada permanecen ocultos hasta que la desbloqueas, y la página avisa cuando algo está oculto. On this Mac muestra solo las reuniones que no pertenecen a una organización.

## Graph

Browse › **Graph** enumera las personas y los proyectos de tus reuniones, con la frecuencia con que se menciona cada uno.

![La página Graph con People y Projects, cada uno con su número de menciones](shot:graph "Browse › Graph")

- **Search people and projects…** acota la lista.
- **All**, **People** y **Projects** filtran por tipo.
- **Sort** por **Most mentioned** o **Name**.

Abre uno para ver sus detalles: las reuniones en las que está **Mentioned in**, las entidades con las que aparece y un registro de decisiones con los **Changes** de los últimos 90 días o de todo el tiempo. Cada entrada enlaza con su reunión de origen. Consulta [Recibos](/docs/receipts/).

## People

Browse › **People** enumera a todas las personas de tus reuniones: cuándo hablaste con ellas por última vez, cuántos compromisos abiertos y cuántos datos conocidos tienen. Abre una persona para ver su ficha:

- **Timeline**: las reuniones que la mencionan.
- **Who owes what**: los compromisos abiertos, con sus fechas de vencimiento.
- **Facts**: lo que IndexOne sabe de ella ahora, y **What changed** con el tiempo.
- **Also appears with**: las personas y los proyectos con los que aparece más a menudo.

## El grafo completo de Ivy

En la página de Ivy (Browse › Ivy), **Full Ivy graph** dibuja todo, reuniones, notas, documentos, personas y proyectos, como un único mapa.

![El grafo completo de Ivy con grupos de reuniones, notas, documentos y personas](shot:ivy-graph "El grafo completo de Ivy con la disposición Clusters")

- **Layers** o **Clusters** organiza el mapa.
- **Nodes** muestra u oculta People & projects, Meetings, Notes y Documents.
- **Links** muestra u oculta cada tipo de conexión: Co-occurrence, Mentions, Wikilinks, Companion, Manual y Semantic, además de los enlaces **Suggested**.
- El tamaño indica lo conectado que está un elemento y el grosor de la línea indica la fuerza de un enlace. Arrastra para desplazarte, usa la rueda para acercar o alejar, haz clic para enfocar y doble clic para abrir. **List** muestra los mismos elementos en forma de lista y **Fit** ajusta el mapa a la ventana.

El grafo también se puede usar con el teclado: las flechas pasan al elemento más cercano, Re Pág y Av Pág recorren todos los elementos, Intro abre el elemento seleccionado y Escape borra la selección.

## Analytics

Browse › **Analytics** resume tus reuniones:

- **Total meetings**, **Total time**, **This week** y **Avg length**.
- **Activity**: reuniones por día en los últimos 30 días.
- **By status**, **Longest session**, **Notes created** y **Recording since**.
- **Topic threads**: temas que reaparecen en varias reuniones.

### Resumen semanal

Elige 7 o 30 días y selecciona **Generate digest** para obtener un resumen escrito de ese periodo. Lo genera la IA elegida para el espacio de trabajo, con la censura habitual.

### Qué sale de este Mac

Este es el registro que respalda la censura: cada llamada que IndexOne hizo a una IA en la nube, en 7, 30 o 90 días.

- **Cloud calls** y **Tokens sent** (un token equivale aproximadamente a ¾ de palabra).
- **Emails, phones and cards removed** antes del envío, y restaurados en tus notas, además de cuántos nombres se enmascararon cuando el enmascaramiento de nombres está activado.
- Desgloses **By model** y **By day**, y las **Recent calls**, incluidas las imágenes enviadas.
- Una llamada enviada sin enmascarar nombres se marca como **Names not masked**. Una llamada enviada durante una grabación indica que solo se aplicó la censura por patrones, porque el modelo de nombres del dispositivo estaba en pausa.

Cuando no se ha enviado nada, indica que todo se quedó en este Mac. Consulta [Censura de datos](/docs/redaction/) y [Flujo de datos](/docs/data-flow/).
