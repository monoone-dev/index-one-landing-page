---
title: Idiomas y traducción
description: Elige el idioma de tus notas, traduce la nota y la transcripción de una reunión, traduce los subtítulos en directo y usa el plugin Languages y su glosario.
keywords: idiomas, traducción, traducir, idioma de las notas, segundo idioma, comparar con el original, traducción en directo, traducción de la transcripción, glosario, plugin languages, multilingüe
---

IndexOne puede escribir tus notas en el idioma que elijas, sea cual sea el idioma de la reunión, y traducir después la nota y la transcripción de una reunión. El original nunca se modifica. Los subtítulos en directo se pueden traducir mientras grabas. El plugin Languages añade una segunda copia de cada nota, un botón de idioma en cada reunión y un glosario.

## El idioma de tus notas

Settings › Notes › **Notes language** define el idioma en que Ivy escribe las notas:

- **Auto — match the meeting**: toda la nota, títulos incluidos, se escribe en el idioma hablado en la reunión.
- Un idioma concreto: todas las notas se escriben en ese idioma, sea cual sea el idioma hablado.

Este ajuste está disponible sin el plugin. La transcripción conserva el idioma que detectó, o el que fijaste en Settings › Transcription.

Settings › Notes también tiene un **Workspace glossary**: una grafía por línea, con alias opcionales después de un signo igual, para que los nombres salgan igual en todas las notas.

## Traducir una reunión

Cualquier reunión con nota o transcripción se puede traducir al inglés, polaco, alemán, español, francés, italiano, portugués, ucraniano, neerlandés, chino o japonés.

1. Abre la nota o la transcripción de la reunión.
2. En la barra de traducción, elige un idioma y selecciona **Translate**.
3. Cuando termina, un selector permite alternar entre **Original** y cada traducción.

- Las traducciones son de solo lectura. Cambia a Original para editar la nota.
- En una transcripción traducida, **Show original** coloca la línea original debajo de cada línea traducida.
- Cuando el original cambia, su traducción se marca como **Outdated**. **Re-translate** la actualiza.
- Cada idioma se puede eliminar por separado con el botón de la papelera.
- Las traducciones se conservan con la reunión y se bloquean y desbloquean con su carpeta.

La traducción usa la IA elegida para el espacio de trabajo en Settings › AI Models, con los mismos ajustes de privacidad y la misma censura que las notas.

## Traducción en directo

Durante una grabación, abre el menú **Translate**, en la parte superior del panel Live transcript, y elige un idioma. Cada línea de subtítulos recibe su traducción debajo. Elige **Translate: Off** para detenerla.

Con una IA en el dispositivo, la traducción en directo no puede ejecutarse junto con los subtítulos en directo. IndexOne te lo indica, y la transcripción final se traduce después de que detengas la grabación.

## El plugin Languages

El plugin gratuito Languages funciona en el Mac y en la web, para ti o para toda una organización. Instálalo desde **Plugins**, en la barra izquierda; debes haber iniciado sesión. Consulta [Plugins](/docs/plugins/).

Sus ajustes están en Settings, en Plugins › Languages:

| Ajuste | Qué hace |
| --- | --- |
| Notes language | El mismo ajuste que Settings › Notes. |
| Also write every note in | Una segunda copia de cada nota, escrita al mismo tiempo en otro idioma. Elige None para desactivarla. |
| Quick languages | Los idiomas que aparecen primero al traducir. |
| Translate the transcript too | Cada línea de la transcripción recibe su traducción, con el original al lado. |
| Glossary | Nombres y términos que Ivy mantiene tal cual o traduce a tu manera. |

### Por grabación

La pantalla Record añade una fila **Note language**. Define el idioma de la nota de esa grabación concreta y muestra el que sueles usar.

### En una reunión

El plugin añade un botón de idioma a la nota:

- **Read in** enumera el original y todos los idiomas que tiene la reunión, incluida tu segunda copia.
- **Translate to another language…** traduce la reunión más tarde. El nuevo idioma se añade al botón, y también puedes traducir la transcripción.
- **Compare with original** muestra una traducción y el original lado a lado.

Un aviso sobre una nota traducida indica de qué idioma se tradujo. Una traducción sigue las ediciones del original y se actualiza cuando este cambia.

### Glosario

Usa **Add term** para añadir un nombre o un término. Para cada uno, elige conservarlo tal cual (**Never translate**) o indica la palabra que se usará en un idioma. Las traducciones muestran "glossary applied" cuando se usó.

### En una organización

Los propietarios y administradores definen los idiomas de toda la organización en sus ajustes:

- **Notes language** sustituye el ajuste propio de los miembros dentro de la organización. Los miembros ven "Notes in (language) — set by (organization)" en sus propios ajustes.
- **Also write every note in** añade una segunda copia para toda la organización.
- **Members can translate for themselves** decide si los miembros pueden añadir sus propias traducciones.
- La organización puede tener su propio glosario, que se usa junto con el tuyo.

## Páginas relacionadas

- [Grabación y transcripción](/docs/recording/)
- [Modelos de IA](/docs/ai-models/)
- [Censura de datos](/docs/redaction/)
