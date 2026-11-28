---
title: App-Sperre und Touch ID
description: Sperren Sie IndexOne mit Touch ID oder Mac-Passwort, legen Sie fest, wann gesperrt wird, und schützen Sie einzelne Ordner, Notizen oder Meetings.
keywords: App-Sperre, Touch ID, Mac-Passwort, Sperren nach, Bildschirmfreigabe, Schutz, schützen, alle sperren, entsperren, Inaktivität, app lock
---

IndexOne kann vor dem Öffnen Touch ID oder Ihr Mac-Passwort verlangen. Es sperrt sich auch selbst, wenn Sie sich entfernen oder Ihren Bildschirm teilen. Außerdem können Sie einen einzelnen Workspace, Ordner, eine Notiz oder ein Meeting schützen. Der Inhalt bleibt dann verschlüsselt, bis Sie entsperren.

![Die Einstellungsseite Privacy & Security mit dem Bereich App lock ganz oben](shot:settings-privacy "Settings › Privacy & Security")

## Die ganze App sperren

Öffnen Sie Settings › Privacy & Security › App lock.

- **Require Touch ID or your Mac password to open IndexOne** schaltet die Sperre ein. IndexOne verlangt vor dem Speichern Touch ID oder Ihr Passwort. So können Sie sich nicht aus einer App aussperren, die Sie nicht mehr öffnen können.
- **Lock after** legt fest, wann gesperrt wird: **Immediately** oder nach **1 minute**, **5 minutes** (Standard), **15 minutes** oder **1 hour** ohne Aktivität. **Immediately** sperrt, sobald Sie zu einer anderen App wechseln oder das Fenster ausblenden.
- **Lock when screen sharing starts** sperrt IndexOne, sobald es Zoom, Teams, Meet, Webex, Slack oder eine andere Bildschirmfreigabe-App erkennt. Diese Option ist standardmäßig eingeschaltet.
- **Lock now** erscheint, sobald die Sperre eingeschaltet ist, und sperrt die App sofort.

Auch zum Ausschalten der Sperre, zum Wählen einer längeren Wartezeit oder zum Ausschalten von **Lock when screen sharing starts** verlangt IndexOne Touch ID oder Ihr Passwort.

Ist die Sperre eingeschaltet, startet IndexOne gesperrt. Eine gesperrte App zeigt nur „IndexOne is locked“. Wählen Sie **Unlock** und verwenden Sie dann Touch ID oder Ihr Mac-Passwort.

Wenn Sie die App sperren, werden auch alle geschützten Ordner, Notizen und Meetings gesperrt, die Sie zuvor entsperrt hatten.

> [!NOTE]
> Aufnahme und verbundene Apps arbeiten weiter, während IndexOne gesperrt ist. Eine KI-App, die über den lokalen MCP-Server verbunden ist, kann die Workspaces, die Sie ihr erlaubt haben, weiterhin lesen. Damit verbundene Apps etwas nicht sehen, schützen Sie es (siehe unten) oder schalten Sie den zugehörigen Workspace in den MCP-Einstellungen aus. Siehe [MCP](/docs/mcp/).

## Workspace, Ordner, Notiz oder Meeting schützen

Unter On this Mac können Sie einzelne Elemente schützen:

- einen Workspace oder Ordner: Wählen Sie im Menü des Elements in der Seitenleiste **Protect…**.
- eine Notiz oder ein Meeting: Wählen Sie im Menü des Elements **Protect…**.

Die Seitenleiste **Protect** öffnet sich. Schalten Sie **Require Touch ID or your Mac password** ein. Das Element, oder bei einem Workspace oder Ordner alles darin, wird dann verschlüsselt. Bis Sie entsperren, ist es in der Suche, für Ivy und für verbundene Apps unsichtbar.

**Lock again after inactivity** legt fest, wie lange ein entsperrtes Element ohne Aktivität geöffnet bleibt: **Never**, **1 minute**, **5 minutes**, **15 minutes** oder **1 hour**. **Lock now** sperrt es sofort.

Ein paar Regeln:

- Eine Notiz, die zu einem Meeting gehört, wird über ihr Meeting geschützt.
- Eine Notiz oder ein Meeting in einem gesperrten Ordner ist durch die Sperre dieses Ordners bereits geschützt.
- Um den Schutz zu entfernen, öffnen Sie **Protection…** und schalten den Schalter aus. IndexOne bittet Sie um eine Bestätigung und verlangt Touch ID oder Ihr Passwort. Danach ist alles wieder entschlüsselt und sichtbar.
- Ein geschütztes Element kann nicht gelöscht oder verschoben werden, bevor Sie den Schutz entfernt haben.

Der Schutz ist unter On this Mac verfügbar. Persönliche Bereiche und Organisationsbereiche liegen in Ihrem IndexOne-Konto und nutzen stattdessen die Zugriffsregeln dieses Kontos. Siehe [Organisationen](/docs/organizations/).

## Entsperren und wieder sperren

Wählen Sie ein gesperrtes Element und dann **Unlock**. Verwenden Sie danach Touch ID oder Ihr Mac-Passwort. Ein Element bleibt nur für die aktuelle Sitzung entsperrt.

Die Seitenleiste zeigt, wie viele geschützte Elemente entsperrt sind, und bietet **Lock all**. Wenn Sie einen Ordner sperren, wird auch alles darin gesperrt.

Entsperrte Ordner und Elemente werden außerdem automatisch wieder gesperrt, sobald IndexOne erkennt, dass eine Bildschirmfreigabe begonnen hat, selbst wenn App lock ausgeschaltet ist.

## Nicht dasselbe wie die Sperre einer Notiz

Die Sperre im Editor, die eine Notiz schreibgeschützt macht, ist etwas anderes. Sie verschlüsselt nichts. Um eine Notiz zu verschlüsseln, schützen Sie sie wie oben beschrieben.

Wie der Schutz im Hintergrund funktioniert, lesen Sie unter [Das Sperrmodell](/docs/lock-model/).
