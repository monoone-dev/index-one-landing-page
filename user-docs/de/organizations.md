---
title: Organisationen und Personal
description: Melden Sie sich an, um Personal und Organisationen zu nutzen: beitreten, einladen, in Spaces und Ordnern arbeiten, in einen Space aufnehmen, offline arbeiten.
keywords: organisationen, personal, konto, anmelden, einladen, rollen, spaces, ordner, in organisation aufnehmen, senden, noch nicht gesendet, offline, konfliktkopie, ki-verarbeitung, geteilte notizen
---

Personal und Organisationen sind die Orte, die in Ihrem IndexOne-Konto liegen. Personal ist nur für Sie, eine Organisation teilen Sie mit einem Team. Beide sind dieselben, die Sie auch in IndexOne im Web sehen, und beide öffnen sich auf Ihrem Mac mit denselben Bildschirmen wie On this Mac.


Zu Cloud-Tarifen und Kontingenten siehe [Tarife und Abrechnung](/docs/plans-and-billing/). Standard-Cloud-Inhalte werden auf Servern gespeichert und verarbeitet, die für den Betreiber lesbar sind, und sind nicht Ende-zu-Ende-verschlüsselt. Lokale Sperren auf dem Mac ändern daran nichts. Musterschwärzung ist keine vollständige Anonymisierung.

## Anmelden

On this Mac braucht kein Konto. Um Personal und Organisationen zu nutzen, melden Sie sich in Settings › Account bei einem IndexOne-Konto an oder wählen im Space-Umschalter **Sign in to open your workspaces**. Jeder kann mit einer E-Mail-Adresse ein Konto erstellen.

Angemeldet zeigt Settings › Account das Konto mit **Sign out**. Ihre Notizen in On this Mac bleiben beim Abmelden auf diesem Mac.

## Personal und Organisationen

Nach der Anmeldung listet der Space-Umschalter **On this Mac**, **Personal** und jede Organisation auf, der Sie angehören.

- **Personal** („Just you“) ist der persönliche Space Ihres Kontos. Nur Sie sehen ihn.
- Eine **Organisation** enthält **Spaces**. Jeder Space ist für alle in der Organisation offen oder nur für die Personen, die Sie hinzufügen. Mitglieder sehen die Spaces, die sie öffnen können, dieselben wie im Web.

Inhalte in Personal und in Organisationen werden in Ihrem IndexOne-Konto gespeichert, mit einer verschlüsselten Kopie auf Ihrem Mac. Wer dort Transkripte, Notizen und Antworten erstellt, ist eine eigene Wahl. Siehe [KI-Verarbeitung](#ai-processing) weiter unten.

## Eine Organisation erstellen oder ihr beitreten

Öffnen Sie den Space-Umschalter:

- **New organization** erstellt eine Firmenorganisation. Ihr Space Personal bleibt davon getrennt.
- **Join organization** nimmt eine Einladung an, die an die Adresse gesendet wurde, mit der Sie angemeldet sind. Fügen Sie die Einladungs-E-Mail ein oder geben Sie die Organisations-ID und die Einladungs-ID ein.

## Mitglieder, Rollen und Einladungen

Inhaber und Admins laden Personen unter Settings › Organization › **Members** ein: E-Mail-Adresse eingeben, eine Rolle wählen und unter **Space access** die Spaces, die die Person öffnen kann, dann **Send invitation**.

| Rolle | Was sie bedeutet |
| --- | --- |
| Owner | Verwaltet die Organisation, ihre Personen und ihre Inhaber. |
| Admin | Verwaltet Personen und Spaces. |
| Member | Sieht jeden Space, der für die Organisation offen ist. |
| Guest | Sieht nur die Spaces, die Sie wählen. Ein Gast braucht mindestens einen Space. |

Inhaber können jede Rolle vergeben, Admins können Mitglieder und Gäste einladen. Innerhalb eines Spaces ist eine Person **Viewer**, **Editor** oder **Owner**. Organisationsrollen umgehen keinen Space, der nur für die von Ihnen hinzugefügten Personen gilt. Wenn jemand geht, behält die Organisation jeden Space und jede Notiz.

## Spaces und Ordner

Die Spaces einer Organisation erscheinen im Baum der Seitenleiste. Seit 3.18 kann ein Space Ordner enthalten, auch Ordner in Ordnern, wie die Ordner auf diesem Mac:

- Erstellen, benennen, verschieben und löschen Sie Ordner im Baum des Spaces.
- Erstellen Sie eine Notiz direkt in einem Ordner oder verschieben Sie eine Notiz in einen anderen Ordner im selben Space.
- Wenn Sie einen Space nur ansehen dürfen, sehen Sie seine Ordner, können sie aber nicht ändern.

Inhaber und Admins erstellen Spaces mit **+** neben dem Baum der Seitenleiste oder in Settings › Organization › **Spaces & access**. Dort legt **Who sees it** fest, ob ein Space für alle in der Organisation offen ist oder nur für die Personen, die Sie hinzufügen.

Eine Organisation hat Notizen, Meetings, Aufnahme, Ask Ivy, Aufgaben, Suche und einen Papierkorb. Sie hat keine Projekte, Erinnerungen, keine Ivy-Seite, keine Analytics, keinen Graphen, keine Personen und keine Verarbeitungswarteschlange. Diese Einträge bleiben im Browse-Menü und sagen das auch. Eine neue Notiz in einer Organisation wird dort angelegt.

## In eine Organisation aufnehmen

Auf dem Aufnahme-Bildschirm wählt die Zeile **Saves to** das Ziel: On this Mac, Personal oder ein Space in einer Ihrer Organisationen. Das Menü listet jede Organisation mit einer Zeile pro Space. Eine Organisation ohne Space, in den Sie aufnehmen dürfen, ist ausgegraut und nennt den Grund.

Wo Transkript und Notiz erstellt werden, hängt von der KI-Wahl dieses Ortes unter Settings › AI Models ab, und das Verarbeitungs-Abzeichen in der Zeile Saves to zeigt es:

- **Ivy on this Mac**: Aufnahme, Transkript und Notiz werden auf Ihrem Mac erstellt. Danach werden Aufnahme, Transkript und Notiz an den Space gesendet. Es ist keine externe KI beteiligt.
- **Ivy on the web**: Die Aufnahme geht an den Space, und IndexOne-Server erstellen Transkript, Notiz und Antworten.
- **Claude Code** oder **Codex**: Transkription auf Ihrem Mac. Der geschwärzte Text geht an dieses Werkzeug, das die Notiz schreibt.

### Senden und was die Status bedeuten

Eine Aufnahme, die in Personal oder einer Organisation gespeichert wird, erscheint sofort in deren Space: während sie aufgenommen wird, während Ihr Mac sie verarbeitet und während sie gesendet wird. Sie können sie öffnen, bevor sie angekommen ist. Notiz, Transkript und Audio kommen von Ihrem Mac, bis der Space sie hat. Sie wird nie doppelt aufgeführt.

Jede Aufnahme zeigt einen Status:

- **Sending…**: IndexOne sendet sie gerade. Sie müssen nichts tun.
- **Not sent yet**: Sie wartet auf Sie. Das Meeting und seine Seite nennen den Grund, und **Send now** erscheint, wenn erneutes Senden helfen kann.

Die meisten Aufnahmen werden von selbst erneut gesendet, sobald das Problem behoben ist, zum Beispiel wenn Sie wieder online sind, sich erneut anmelden oder die App entsperren. Ist Ihr Speicher voll, schaffen Sie Platz, dann wird die Aufnahme gesendet. Der Umschalter zeigt neben einer Organisation mit auf Sie wartenden Aufnahmen eine Zahl.

Sobald eine Aufnahme angekommen ist, wird die Kopie auf Ihrem Mac entfernt. Außerhalb der Kopie des Spaces bleibt nichts auf Ihrem Mac zurück.

Um eine Aufnahme aus ihrer Organisation zu nehmen, wählen Sie im Menü des Meetings **Move to On this Mac**. Sie bleibt dann nur auf diesem Mac. Eine Aufnahme, die Sie in ihrer Organisation nicht öffnen können, etwa weil Sie sich abgemeldet haben, bleibt mit ihrem Status unter On this Mac, damit sie nie verschwindet.

## Offline arbeiten

Personal und jede Organisation, der Sie angehören, behalten eine verschlüsselte Kopie auf Ihrem Mac und öffnen sich daher ohne Netzwerkverbindung. Der Umschalter zeigt, wie aktuell die Kopie ist: „Up to date“, „Syncing…“ oder „Offline, showing your copy from“ mit einem Zeitpunkt.

- Offline vorgenommene Änderungen werden in eine Warteschlange gestellt, und der Umschalter zeigt, wie viele Änderungen warten. Sie werden gesendet, sobald Sie wieder online sind.
- Hat in der Zwischenzeit jemand dieselbe Notiz geändert, bleiben beide Versionen erhalten: seine in der Notiz, Ihre in einer Notiz daneben, die mit „(conflict copy)“ markiert ist.
- Lassen sich Änderungen gar nicht senden, behält IndexOne sie in On this Mac, eine Notiz pro Ort, und sagt Ihnen, wo.

Aufnahmen, die Sie abspielen, bleiben auf Ihrem Mac. Damit alle Aufnahmen eines Ortes offline verfügbar bleiben, schalten Sie **Keep recordings on this Mac** in Settings › AI Models ein, während dieser Ort ausgewählt ist.

## KI-Verarbeitung

Jeder Ort hat unter Settings › AI Models bei **AI in this workspace** eine KI-Einstellung. Für Personal und Organisationen stehen Ivy on this Mac, Ivy on the web, Claude Code und Codex zur Wahl (und ein Local AI server, falls Sie einen eingerichtet haben). Sie gilt für Transkription, Notizen, Ask und die anderen KI-Funktionen an diesem Ort. Siehe [KI-Modelle](/docs/ai-models/).

Eine Organisation hat außerdem **AI processing for this organization**, eine Einstellung für jeden Space, auch neue. Inhaber und Admins ändern sie unter Settings › Organization › General. Ist sie aus, wird nichts aus der Organisation auf IndexOne-Servern verarbeitet: Eine dort mit Ivy on the web gespeicherte Aufnahme erhält kein Transkript und keine Notiz, und das Abzeichen zeigt **Server processing is off**. Aufnahmen, die auf einem Mac verarbeitet werden, funktionieren weiterhin.

## Organisationseinstellungen

Ist eine Organisation ausgewählt, öffnet Settings › **Organization** (oder **Settings** und **People** im Space-Umschalter) ihre Einstellungen. Die Tabs:

| Tab | Was dort ist |
| --- | --- |
| General | Der Name der Organisation (Inhaber und Admins benennen sie um), AI processing und **Refresh access** |
| Members | Einladungen, Mitglieder und ihre Rollen |
| Spaces & access | Die Spaces und wer jeden öffnen kann |
| Storage | Wie viel Speicher die Organisation nutzt. Inhaber und Admins sehen außerdem, wer was hochgeladen hat |

Jedes in der Organisation installierte Plugin fügt einen eigenen Tab hinzu. Siehe [Plugins](/docs/plugins/).

Nutzen Sie **Refresh access**, wenn jemand ändert, was Sie sehen können.

> [!NOTE]
> KI-Apps, die über den lokalen MCP-Server verbunden sind, können eine Organisation erst lesen, nachdem Sie sie in den Einstellungen des MCP-Servers eingeschaltet haben. Organisationen sind aus, bis Sie das tun. Siehe [MCP-Server](/docs/mcp/).

## Was aus den alten geteilten Notizen wurde

Vor 3.15 hatte IndexOne Ende-zu-Ende-verschlüsseltes Teilen mit Personen, Freigabelinks und eigene verschlüsselte Organisationen. Diese sind eingestellt.

- Alles, was mit Ihnen geteilt wurde, und jede alte verschlüsselte Organisation auf diesem Mac wurde nach **On this Mac › Shared** verschoben: Ordner, Notizen, Meetings, Transkripte, Aufnahmen und Dateien. IndexOne sagt Ihnen einmal, wohin sie gekommen sind und gegebenenfalls, wie viele Aufnahmen nicht behalten werden konnten.
- Settings › Account listet Ihre alten Freigabelinks unter **Old shared links** auf. Jeder mit einem dieser Links kann die Notiz öffnen, bis Sie **Stop sharing** wählen oder der Link abläuft.
- Aufgaben aus alten Organisationen bleiben auf diesem Mac. Siehe [Aufgaben und Erinnerungen](/docs/tasks-and-reminders/).
