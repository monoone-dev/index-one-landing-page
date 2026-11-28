---
title: El modelo de bloqueo
description: Cómo IndexOne cifra tu biblioteca, cómo una carpeta bloqueada añade una segunda clave, qué sigue mostrando un elemento bloqueado y qué permanece oculto hasta desbloquearlo.
keywords: modelo de bloqueo, cifrado, carpeta bloqueada, protegido, llavero, touch id, sqlcipher, aes-256-gcm, compartir pantalla, oculto
---

Todo lo que hay en On this Mac está cifrado en reposo. Un Workspace, una carpeta, una nota o una reunión bloqueados añaden una segunda capa con su propia clave, que solo se libera con Touch ID o con la contraseña de tu Mac. Esta página explica las dos capas y qué sigue mostrando un elemento bloqueado.

![La barra lateral con un Workspace bloqueado llamado Personal, que muestra solo su nombre y un botón Unlock](shot:spaces-locked "Un Workspace bloqueado muestra su nombre y nada más")

## Dos capas de cifrado

**La biblioteca.** IndexOne guarda tu biblioteca en una base de datos cifrada con SQLCipher. Su clave se almacena en el llavero de tu Mac y se lee cuando IndexOne arranca, sin pedir Touch ID.

**Los elementos bloqueados.** Cuando proteges un Workspace, una carpeta, una nota o una reunión, su contenido se cifra de nuevo con AES-256-GCM, con una clave propia de esa carpeta o elemento. Esa clave está protegida a su vez por otra clave del llavero que solo se libera con Touch ID o con la contraseña de tu Mac. Cómo proteger y desbloquear elementos se explica en [Bloqueo de la aplicación y Touch ID](/docs/app-lock/).

Cada fragmento cifrado está ligado a la carpeta y a la reunión a las que pertenece, así que no se puede cambiar a otro lugar para leerlo allí.

## Qué se cifra en un elemento bloqueado

- Las notas y su texto.
- Las transcripciones y las líneas de tiempo de las reuniones.
- El audio grabado.
- El vídeo de pantalla, con su línea de tiempo de títulos de ventanas, si grabaste la pantalla.
- Los archivos y las imágenes adjuntos a las notas.

Antes de eliminar la copia legible, IndexOne descifra lo que acaba de escribir y comprueba que coincide. Si el Mac se bloquea durante el proceso, tu contenido no se pierde.

## Qué muestra un elemento bloqueado

- Un Workspace o una carpeta bloqueados muestran su nombre en la barra lateral y nada más. Al abrirlos, indican que están bloqueados y ofrecen **Unlock**.
- Una nota o una reunión bloqueadas aparecen como **Protected** en lugar de su título, y una pestaña abierta también oculta su título.
- Las etiquetas de las reuniones de una carpeta bloqueada permanecen ocultas hasta que la desbloqueas.
- La papelera indica cuántos de sus elementos pertenecen a una carpeta bloqueada, pero no cuáles son.

## Qué permanece oculto hasta desbloquear

Mientras un elemento está bloqueado, su contenido queda fuera de:

- la búsqueda y Ask;
- Ivy;
- el grafo y las personas y los temas que IndexOne encuentra;
- las aplicaciones de IA conectadas mediante el servidor MCP local;
- las copias de seguridad. Las carpetas bloqueadas siempre quedan fuera de una copia de seguridad, incluso si están desbloqueadas durante esta sesión.

IndexOne no escribe notas en una carpeta bloqueada. Una grabación cuya carpeta está bloqueada espera a que la desbloquees antes de procesarse.

## El desbloqueo vale para esta sesión

Desbloquear descifra el elemento solo durante esta sesión. Se vuelve a bloquear cuando lo bloqueas a mano, tras el tiempo de inactividad que elegiste, cuando la aplicación se bloquea y cuando cierras la ventana o sales de IndexOne. Al bloquear se eliminan las copias legibles. El contenido cifrado que hay debajo no cambia.

Cuando IndexOne detecta que se ha iniciado el uso compartido de pantalla, vuelve a bloquear todas las carpetas y elementos desbloqueados, para que una pantalla compartida no los muestre.

## Si se pierde una clave

Si no se puede leer la clave de una carpeta bloqueada, la carpeta ofrece **Can't unlock? Reset this folder…**. Restablecerla elimina de forma permanente las notas, las transcripciones y el audio bloqueados de la carpeta, e IndexOne solo continúa si la clave realmente no se puede recuperar.

Cuando pasas a un Mac nuevo, la clave de la biblioteca no se traslada. Crea una copia de seguridad con **Restorable in IndexOne** activado en Settings › Backups en tu Mac anterior y restáurala desde Settings › Imports en el nuevo. Consulta [Copias de seguridad](/docs/backups/).

## Dónde se aplica el modelo de bloqueo

Los bloqueos y la protección se aplican a On this Mac. Personal y los espacios de organización se almacenan en tu cuenta de IndexOne, y allí se define quién puede abrirlos. Su copia en este Mac está cifrada. Consulta [Qué sale de tu Mac](/docs/data-flow/).
