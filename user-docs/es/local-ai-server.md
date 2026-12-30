---
title: Usar tu propio servidor de IA
description: Conecta IndexOne a un modelo que ejecutes en Ollama, LM Studio, oMLX u otro servidor compatible con OpenAI, en tu Mac o en tu red.
keywords: servidor de ia local, ollama, lm studio, omlx, compatible con openai, contexto permitido, num_ctx, clave de api, probar conexión, local ai server
---

Si ya ejecutas un modelo en Ollama, LM Studio, oMLX u otro servidor compatible con OpenAI, puede escribir tus notas y respuestas en la app para Mac. La transcripción la sigue haciendo tu Mac.

## Conectar tu servidor

1. Arranca el servidor y asegúrate de que tiene un modelo disponible.
2. Abre Ajustes › Procesamiento › Más y despliega **Servidor de IA local (avanzado)**.
3. Escribe la **Dirección**. Suele ser `http://localhost:11434` en Ollama, `http://localhost:1234` en LM Studio y `http://localhost:8000` en oMLX.
4. Si el servidor pide una clave, escríbela en **Clave de API (opcional)**.
5. Elige **Cargar modelos** y selecciona uno, o escribe su nombre.
6. Elige **Probar conexión**. Un servidor que funciona responde con el nombre del modelo y el tiempo de respuesta.
7. Elige **Guardar**.

## Usarlo en un lugar

Guardar el servidor todavía no cambia nada. Ve al lugar donde lo quieres, abre Ajustes › Procesamiento, elige **Cambiar** junto a **Quién escribe el texto** y selecciona **Servidor de IA local**. IndexOne comprueba el servidor con un texto de prueba fijo que no contiene nada de tus reuniones.

Si más adelante el servidor deja de responder, sigue siendo la IA de ese lugar y no se envía nada a ningún otro sitio en su lugar. Vuelve a arrancar el servidor o [elige otra IA](/docs/ai-models/).

## Definir el contexto permitido

**Contexto permitido** es cuánto texto puede recibir el modelo de una vez, lo mismo que `num_ctx` en Ollama. El valor predeterminado es 32.768 tokens y el mínimo, 16.384.

- Ollama recibe este valor con cada solicitud.
- En otros servidores, carga el modelo con al menos esta ventana.

Una transcripción demasiado larga se condensa por partes para que quepa. Un contexto mayor necesita más memoria, así que redúcelo o elige un modelo más pequeño si el servidor se queda sin ella.

## Usar un servidor en otro ordenador

Un servidor en `localhost` se ejecuta en tu Mac, así que tu texto se queda ahí. Con cualquier otra dirección, IndexOne trata el servidor como una IA externa:

- El texto de las reuniones va a ese ordenador. Antes de guardar, tienes que marcar **Enviar el texto de las reuniones a**, con su nombre.
- Primero se enmascaran los correos electrónicos, los números de teléfono, los números de tarjeta y los números de cuenta bancaria. Los nombres solo se enmascaran cuando el enmascarado de nombres está activado. Consulta [Enmascarado y procesamiento en la nube](/docs/redaction/).
- Una clave de API solo se puede enviar por HTTPS.

IndexOne solo contacta con la dirección que escribiste. Si el servidor redirige a otra, la prueba te avisa y escribes tú la dirección nueva.

## Quitar la clave o el servidor

La clave de API se guarda en el llavero de tu Mac y solo se envía a la dirección con la que la guardaste. **Quitar clave** la elimina. **Desactivar** desconecta el servidor, y los lugares que lo usaban vuelven a su IA predeterminada.
