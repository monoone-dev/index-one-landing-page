---
title: Bloqueo de la app y Touch ID
description: Bloquea IndexOne con Touch ID o la contraseña de tu Mac, elige cuándo se bloquea, bloquéalo al compartir pantalla y protege carpetas, notas o reuniones.
keywords: bloqueo de la app, touch id, contraseña del mac, bloquear después de, compartir pantalla, proteger, protección, bloquear todo, desbloquear, inactividad
---

IndexOne puede pedirte Touch ID o la contraseña de tu Mac antes de abrirse, y bloquearse solo cuando te alejas o compartes tu pantalla. También puedes proteger un Workspace, una carpeta, una nota o una reunión concretos, para que su contenido siga cifrado hasta que lo desbloquees.

![La página de ajustes Privacy & Security con la sección App lock arriba del todo](shot:settings-privacy "Settings › Privacy & Security")

## Bloquear toda la app

Abre Settings › Privacy & Security › App lock.

- **Require Touch ID or your Mac password to open IndexOne** activa el bloqueo. IndexOne te pide Touch ID o tu contraseña antes de guardarlo, para que no te quedes fuera de una app que no puedes abrir.
- **Lock after** define cuándo se bloquea: **Immediately**, o tras **1 minute**, **5 minutes** (el valor por defecto), **15 minutes** o **1 hour** sin actividad. **Immediately** bloquea la app en cuanto cambias a otra app u ocultas la ventana.
- **Lock when screen sharing starts** bloquea IndexOne cuando detecta Zoom, Teams, Meet, Webex, Slack u otra app para compartir pantalla. Está activado por defecto.
- **Lock now** aparece cuando el bloqueo está activado y bloquea la app al instante.

Desactivar el bloqueo, elegir un tiempo más largo o desactivar **Lock when screen sharing starts** también te pide Touch ID o tu contraseña.

Con el bloqueo activado, IndexOne se inicia bloqueado. Una app bloqueada solo muestra «IndexOne is locked». Elige **Unlock** y usa Touch ID o la contraseña de tu Mac.

Al bloquear la app, también se bloquean todas las carpetas, notas y reuniones protegidas que hubieras desbloqueado.

> [!NOTE]
> La grabación y las apps conectadas siguen funcionando mientras IndexOne está bloqueado. Una app de IA conectada mediante el servidor MCP local aún puede leer los workspaces a los que le diste acceso. Para que las apps conectadas no vean algo, protégelo (más abajo) o desactiva su workspace en los ajustes de MCP. Consulta [MCP](/docs/mcp/).

## Proteger un Workspace, una carpeta, una nota o una reunión

En On this Mac puedes proteger un elemento concreto:

- un Workspace o una carpeta: elige **Protect…** en su menú de la barra lateral;
- una nota o una reunión: elige **Protect…** en su menú.

Se abre el panel lateral **Protect**. Activa **Require Touch ID or your Mac password**. A partir de ese momento, el elemento, o todo lo que hay dentro de un Workspace o una carpeta, queda cifrado y oculto para la búsqueda, Ivy y las apps conectadas hasta que lo desbloquees.

**Lock again after inactivity** define cuánto tiempo permanece abierto un elemento desbloqueado sin actividad: **Never**, **1 minute**, **5 minutes**, **15 minutes** o **1 hour**. **Lock now** lo bloquea de inmediato.

Algunas reglas:

- Una nota que pertenece a una reunión se protege a través de su reunión.
- Una nota o una reunión dentro de una carpeta bloqueada ya está protegida por el bloqueo de esa carpeta.
- Para quitar la protección, abre **Protection…** y desactiva el interruptor. IndexOne te pide confirmar y te pide Touch ID o tu contraseña. Todo se descifra y vuelve a ser visible.
- Un elemento protegido no se puede eliminar ni mover hasta que le quites la protección.

La protección está disponible en On this Mac. Los espacios personales y de organización viven en tu cuenta de IndexOne y usan en su lugar las reglas de acceso de esa cuenta. Consulta [Organizaciones](/docs/organizations/).

## Desbloquear y volver a bloquear

Selecciona un elemento bloqueado y elige **Unlock**; después usa Touch ID o la contraseña de tu Mac. Un elemento permanece desbloqueado solo durante esta sesión.

La barra lateral indica cuántos elementos protegidos están desbloqueados, con **Lock all**. Al bloquear una carpeta, también se bloquea todo lo que contiene.

Las carpetas y los elementos desbloqueados también se vuelven a bloquear solos cuando IndexOne detecta que has empezado a compartir pantalla, aunque App lock esté desactivado.

## No es lo mismo que el candado de una nota

El candado del editor, que deja una nota en solo lectura, es otra cosa. No cifra nada. Para cifrar una nota, protégela como se explica arriba.

Para saber cómo funciona la protección por dentro, consulta [El modelo de bloqueo](/docs/lock-model/).
