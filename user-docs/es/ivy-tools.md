---
title: Qué puede usar y recordar Ivy
description: Conecta a Ivy la búsqueda web, Jira, Slack, Notion o ClickUp, gestiona lo que recuerda de ti y programa resúmenes y una revisión de tus notas.
keywords: memoria de ivy, servicios conectados, búsqueda web, brave, jira, slack, notion, clickup, sobre mí, conclusiones, fuentes, resúmenes, contradicciones, olvidar, memory, web search
---

Ivy responde a partir de tus reuniones, notas y documentos. También puedes conectar otros servicios, controlar lo que recuerda y pedirle que prepare resúmenes y revise tus notas.

## Conectar un servicio

Los servicios conectados funcionan en la app para Mac y están desactivados hasta que los configuras.

1. Abre Ajustes › Servicios conectados.
2. Elige **Conectar** junto a un servicio.
3. Lee qué sale de tu Mac y guarda tu propia clave o token. Se conserva en el llavero de macOS.
4. Da el consentimiento una sola vez, por ejemplo **Permitir la búsqueda web**.

| Servicio | Qué puede leer Ivy | Qué necesitas |
| --- | --- | --- |
| Brave | Resultados de búsqueda web | Clave de la API de Brave Search |
| Jira | Incidencias | Dirección del sitio, correo de la cuenta, token de API |
| Slack | Mensajes que puedes abrir | Token de usuario con acceso a la búsqueda |
| Notion | Páginas y bases de datos compartidas con la integración | Token de la integración |
| ClickUp | Tareas actualizadas recientemente | ID del espacio de trabajo, token de API |

En Brave, Jira, Slack y Notion, al servicio va tu consulta de búsqueda con datos ocultos. En ClickUp, IndexOne lee tus tareas recientes. Tus notas y transcripciones no se envían a ninguno de ellos. Lo que Ivy encuentra en Jira y Slack pasa además por la IA que elegiste en Ajustes › Procesamiento.

**Desactivar** impide que Ivy lea un servicio. Tu clave sigue en el llavero hasta que eliges **Quitar clave**.

Para conectar otra herramienta, usa **Servidor MCP** en la misma página. Para que apps de IA lean tus reuniones, consulta [Conectar apps de IA con MCP](/docs/mcp/).

## Gestionar lo que Ivy recuerda

Abre **Preguntar a Ivy** y elige **Memoria**. Tiene tres pestañas:

- **Conclusiones**: decisiones y otras afirmaciones de tu material, cada una con su fuente. En este Mac puedes elegir **Aceptar**, **Editar** o **Rechazar** una propuesta.
- **Sobre mí**: datos sobre ti, como la forma en que te gusta trabajar.
- **Fuentes**: las reuniones, notas y documentos que Ivy puede leer. **Añadir material** agrega un documento.

![La memoria de Ivy con las pestañas Conclusiones, Sobre mí y Fuentes](shot:ivy "La memoria de Ivy en este Mac")

En este Mac, **Importar**, en **Sobre mí**, recibe texto pegado de ChatGPT o Claude y extrae datos de él. Para que Ivy deje de aprender sobre ti, desactiva **Recordar datos sobre ti** en Ajustes › Memoria e índice de Ivy, en **Más**.

En una cuenta, **Añadir recuerdo** te permite agregar un dato, hasta 100. Solo tú ves esta memoria. Las conclusiones pertenecen a un espacio, y tu rol en él decide si las cambias o propones un cambio.

> [!WARNING]
> En este Mac, olvidar un dato o borrarlos todos elimina también tu historial de Preguntar a Ivy en este Mac, incluidas conversaciones sin relación. Las reuniones, las transcripciones y las notas se quedan.

## Recibir un resumen periódico

Los resúmenes condensan tu material reciente según una programación. Funcionan en «En este Mac».

1. Abre Más › **Resúmenes** y elige **Añadir programación**.
2. Indica un nombre, un día o cada día, una hora y cuántos días abarca, de 1 a 90. El tema es opcional.
3. Elige **Guardar**.

Cuando un resumen espera revisión, elige **Guardar en Notas** o **Descartar**. Puedes pausar una programación o elegir **Actualizar ahora**. Un resumen no se muestra mientras una de sus fuentes esté bloqueada.

## Revisar tus notas en busca de problemas

Más › **Revisión del conocimiento** busca contradicciones, referencias desactualizadas, notas antiguas, menciones sin enlazar y notas a las que nada enlaza. Funciona en «En este Mac».

1. Elige **Comprobar ahora**, o marca **Comprobar cada semana**.
2. Elige **Revisar** junto a un hallazgo. **Explicar** pregunta a la IA que has elegido por qué importa.
3. Aplica la corrección propuesta, si la hay, o elige **Descartar**.

Nada cambia hasta que lo confirmas. Las carpetas con bloqueo quedan fuera.

## Páginas relacionadas

- [Preguntar a Ivy](/docs/ivy/)
- [Mapa, personas y estadísticas](/docs/graph-and-analytics/)
- [Qué sale de tu Mac](/docs/data-flow/)
