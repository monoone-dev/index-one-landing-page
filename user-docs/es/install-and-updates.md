---
title: Instalar y actualizar
description: Descarga y verifica el DMG de IndexOne, instálalo, mantenlo al día con las actualizaciones de la app y pasa tu biblioteca a un Mac nuevo sin perder nada.
keywords: instalar, descargar, dmg, sha256, suma de comprobación, actualizar, actualización de software, intel, apple silicon, mac nuevo, migrar, restaurar, murmur
---

IndexOne se entrega como un DMG firmado y, desde la versión 3.8, se actualiza solo desde la propia app. Esta página cubre la primera instalación, las actualizaciones y el paso a un Mac nuevo.

## Descargar

Descarga el DMG más reciente y `SHA256SUMS.txt` desde la [última versión](https://github.com/monoone-dev/index-one-landing-page/releases/latest). El DMG está firmado y notarizado por Apple.

IndexOne 3.31 funciona en Macs con Apple Silicon (M1 o posterior) con macOS 13.4 o posterior.

### Verificar la descarga

Pon el DMG y `SHA256SUMS.txt` en la misma carpeta, abre Terminal en esa carpeta y ejecuta:

```
shasum -a 256 -c SHA256SUMS.txt
```

La línea del DMG debe terminar en `OK`. Si no es así, elimina el archivo y descárgalo de nuevo.

## Instalar

1. Abre el DMG. Se abre como una ventana de instalación.
2. Arrastra IndexOne a Aplicaciones.
3. Abre IndexOne desde Aplicaciones.

El primer inicio muestra una configuración breve. Eliges el modelo de voz y la IA para On this Mac, y puedes activar los modelos de Ivy en el dispositivo. [Tu primera grabación](/docs/first-recording/) te guía paso a paso.

## Actualizaciones

Desde la versión 3.8, IndexOne se actualiza dentro de la app. Ya no tienes que descargar cada versión a mano.

- **Settings › About › Software update** tiene **Check for updates**. Cuando hay una versión nueva, lo indica, con un enlace a sus notas de la versión.
- **Download** descarga la actualización y comprueba su firma. Cuando muestre «Signature verified. Ready to install.», elige **Install update**.
- Cuando la actualización esté instalada, elige **Restart now**, o reinicia más tarde.

IndexOne también te avisa cuando una actualización es recomendable o obligatoria.

Termina antes cualquier grabación o procesamiento. IndexOne no instala ni reinicia mientras alguno está en marcha.

IndexOne también le pregunta a GitHub una vez al iniciar si existe una versión más reciente. La solicitud no envía notas, reuniones ni nada de lo que hayas escrito, pero sí indica el nombre de la app y la versión que usas. Desactívalo con **Check for updates on launch** en Settings › Privacy & Security. **Check for updates** en Settings › About sigue funcionando en ambos casos.

> [!NOTE]
> Si usas una versión anterior a la 3.8, descarga a mano el DMG actual una vez. Las versiones posteriores llegarán desde la app.

### Macs con Intel

Desde la versión 3.19, IndexOne funciona solo con Apple Silicon (M1 o posterior). Los Macs con Intel ya no son compatibles. La versión 3.18.0 fue la última que funcionó en Macs con Intel, y la actualización de la app ofrece versiones nuevas solo en un Mac compatible.

### Actualizar desde Murmur

IndexOne se llamaba Murmur antes de la versión 3.0. Si todavía tienes Murmur.app, IndexOne se instala junto a ella y abre la misma biblioteca: las notas, grabaciones, carpetas, ajustes y claves del llavero (Keychain) se quedan donde están. Las dos apps no pueden funcionar a la vez. Cuando IndexOne ya haya arrancado, puedes eliminar Murmur.app.

Una biblioteca más antigua también puede necesitar una **Ivy engine migration** única. IndexOne muestra un aviso cuando es necesaria, y la migración también está en Settings › About.

## Pasar a un Mac nuevo

Lo que se traslada depende de dónde esté tu trabajo.

- **Personal y las organizaciones** viven en tu cuenta de IndexOne. Inicia sesión en el Mac nuevo y se abren allí, con una copia nueva en ese Mac.
- **On this Mac** vive solo en tu Mac anterior. Trasládalo con una copia de seguridad restaurable.

Para trasladar On this Mac:

1. En tu Mac anterior, abre Settings › Backups y crea una copia con **Restorable in IndexOne** activado.
2. Copia la carpeta `index-one.backup` al Mac nuevo.
3. En el Mac nuevo, abre Settings › Imports › IndexOne backup y elige esa carpeta. Una copia restaurable reconstruye tus espacios, proyectos, carpetas, notas y reuniones tal como estaban.
4. Conserva la biblioteca de tu Mac anterior hasta que hayas comprobado que todo ha llegado.

> [!WARNING]
> Una copia de seguridad deja fuera las carpetas bloqueadas, la papelera, las tareas y los elementos compartidos contigo. Quita el bloqueo de una carpeta antes de la copia si quieres que se traslade. Consulta [Copias de seguridad](/docs/backups/).

Si IndexOne encuentra una biblioteca cifrada cuya clave no puede leer, algo que suele ocurrir tras copiar una biblioteca a un Mac nuevo, se niega a crear una clave nueva, así que ninguna reunión queda ilegible. En ese caso, restaura desde una copia de seguridad como se explica arriba.
