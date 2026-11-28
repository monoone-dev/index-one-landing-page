---
title: Aufnahme und Transkription
description: Wie IndexOne das Mikrofon und, bei aktivierter Systemaudio-Erfassung und erteilter macOS-Berechtigung, die Gegenseite eines Anrufs aufnimmt, im lokalen Modus mit Whisper auf Ihrem Mac oder im Servermodus auf den Servern von IndexOne transkribiert, Live-Untertitel zeigt und eine fehlgeschlagene Aufnahme rettet.
keywords: aufnahme, transkription, whisper, live-untertitel, systemton, mikrofon, me others, später verarbeiten, aufnahme wiederherstellen, notiz neu erstellen, vier-stunden-limit, echo, sprecher
---

IndexOne zeichnet Ihr Mikrofon und, bei aktivierter Systemaudio-Erfassung und erteilter macOS-Berechtigung, die Gegenseite des Anrufs auf, macht daraus ein Transkript und lässt dann Ivy die Notiz schreiben. Im lokalen Modus transkribiert IndexOne die Aufnahme mit Whisper auf Ihrem Mac. Im Servermodus (Ivy on the web) entsteht das Transkript auf den Servern von IndexOne. Diese Seite behandelt, was während der Aufnahme passiert, welche Einstellungen es beeinflussen und was zu tun ist, wenn aus einer Aufnahme keine Notiz wird.

![Eine laufende Aufnahme, bei der Ivy neben dem Live-Transkript eine Frage beantwortet](shot:record-ivy "Aufnahme mit dem Live-Transkript rechts und geöffnetem Ask Ivy über der Notiz")

## Zwei Spuren, ein Transkript

IndexOne nimmt zwei Quellen getrennt auf:

- **Me**: Ihr Mikrofon. Welches, wählen Sie unter Settings › Audio & Capture › Microphone. „System default“ folgt Ihrem macOS-Eingang. Ein gewähltes Gerät fällt auf den Standard zurück, wenn es abgesteckt wird.
- **Others**: der Ton des Anrufs auf Ihrem Mac, aus Zoom, Meet, Teams oder jeder anderen App. Schalten Sie ihn mit **Capture system audio** in Settings › Audio & Capture ein oder aus. Beim ersten Mal bittet macOS Sie, IndexOne unter Screen & System Audio Recording zuzulassen.

Jede Spur wird für sich transkribiert, und beide werden nach Zeit zu einem Transkript mit Me und Others zusammengeführt.

> [!TIP]
> Tragen Sie Kopfhörer, wenn Sie den Systemton erfassen. Über Lautsprecher gelangen die Stimmen der anderen Teilnehmer auch in Ihr Mikrofon. Wenn Sie doch über Lautsprecher aufnehmen, entfernt **Remove speaker echo from recordings** in Settings › Audio & Capture nach jeder Aufnahme deren Stimmen auf Ihrem Mac aus Ihrer Mikrofonspur.

## Starten und beenden

Starten Sie eine Aufnahme über den Aufnahme-Bildschirm, die schwebende Aufnahmeleiste oder das IndexOne-Symbol in der Menüleiste. Die Leiste lässt sich aus dem Hauptfenster lösen und bleibt so über Ihrem Anruf.

Bevor Sie starten, zeigt die Zeile **Saves to** auf dem Aufnahme-Bildschirm, wohin die Aufnahme geht (On this Mac, Personal oder ein Space in einer Organisation), ein Abzeichen dafür, wo Transkript und Notiz erstellt werden, und wie lange Sie aufnehmen können. Beim ersten Aufnehmen erinnert IndexOne Sie daran, allen im Meeting zu sagen, dass aufgenommen wird. Zur Aufnahme in einen Space siehe [Organisationen](/docs/organizations/).

Wenn Sie beenden, haben Sie die Wahl:

- **Stop and create the note now**: IndexOne stellt das Transkript fertig, und Ivy schreibt die Notiz.
- **Process later**: Die Aufnahme wartet auf diesem Mac in der Processing queue (Browse › Processing queue). Mit **Process now** verarbeiten Sie eine Aufnahme, mit **Process all** alle. Bis Sie sie verarbeiten, wird nichts geschrieben oder gesendet.

Sie können weiterarbeiten, während eine lange Aufnahme transkribiert wird.

> [!NOTE]
> Im Bereich „Auf diesem Mac“ (On this Mac) ist eine einzelne Aufnahme auf 4 Stunden begrenzt. Eine auf den Servern von IndexOne verarbeitete Aufnahme endet nach 2 Stunden, eine in einer Organisation gespeicherte standardmäßig nach 2 Stunden. IndexOne warnt Sie einige Minuten vor dem Limit, beendet dann die Aufnahme und schreibt die Notiz. Wenn Sie in Ihr Konto aufnehmen, kann die verbleibende Zeit auch durch Ihren Speicher begrenzt sein.

### Freihändig starten

Ist **Voice trigger** an (Settings › Audio & Capture), starten Sie mit den Worten „start recording“ die Aufnahme. IndexOne hört im Leerlauf mit Ihrem Whisper-Modell auf Ihrem Mac zu.

## Transkription

Im lokalen Modus transkribiert IndexOne die Aufnahme mit Whisper auf Ihrem Mac. Im Servermodus (Ivy on the web) entsteht das Transkript auf den Servern von IndexOne. Für die Transkription auf dem Mac stellen Sie in Settings › Transcription ein:

- **Language**: Auto-detect oder eine feste Sprache. Eine feste Sprache hilft, wenn Sie meist eine Sprache sprechen, denn die automatische Erkennung kann bei kurzen Clips danebenliegen.
- **Model**: IndexOne empfiehlt eine Größe für Ihren Mac und lädt sie einmal herunter. **Show every size** listet die anderen auf. Größere Modelle sind genauer und langsamer.
- **Custom model file**: Verweisen Sie IndexOne stattdessen auf Ihre eigene Whisper-Modelldatei.

Optionale Extras in Settings › Audio & Capture:

- **Smart speech detection** überspringt Stille für sauberere, schnellere Transkripte. Empfohlen.
- **Keep high-fidelity masters** behält für Ihr Mikrofon und für den Systemton je eine separate Datei in voller Qualität. Das verdoppelt etwa den Speicherplatz, den ein Meeting braucht. Exportieren Sie sie im More-Menü des Meetings mit **Export master (mic)…** und **Export master (system)…**.
- **Split "Others" into individual speakers** kennzeichnet Personen auf der Gegenseite als Speaker 1, 2, 3. Das ist experimentell, braucht den Systemton und lädt beim ersten Mal etwa 40 MB an Modellen herunter.
- **Recognise speakers across meetings** erkennt denselben Sprecher in späteren Meetings, auf Ihrem Mac. Das ist experimentell und freiwillig und speichert einen Stimmabdruck entfernter Teilnehmer. **Forget** entfernt einen, **Forget all** entfernt alle.

## Live-Untertitel

Während Sie aufnehmen, zeigt das Panel **Live transcript** Untertitel, während Personen sprechen. Sie stammen von einem kleinen Untertitelmodell auf dem Gerät, das IndexOne zusammen mit Ihrem Transkriptionsmodell herunterlädt. IndexOne führt nie ein großes Modell live aus, damit Ihr Mac kühl bleibt. Der Status des Panels zeigt, wessen Stimme es verfolgen kann, zum Beispiel **Me + Others** oder **Me only**.

Untertitel sind nur eine Vorschau. Das gespeicherte Transkript entsteht aus der vollständigen Aufnahme, nachdem Sie beendet haben. Bleiben die Untertitel stehen, pausieren sie, damit Ihr Mac abkühlt, oder sind sie ausgeblendet, weil ein Ordner gesperrt ist, läuft die Aufnahme selbst weiter. **Restart captions** versucht es erneut.

Das Panel kann Untertitel auch übersetzen, während sie eintreffen. Wählen Sie eine Sprache im Menü **Translate** oben im Panel. Siehe [Sprachen und Übersetzung](/docs/languages/).

Ivy kann während des Meetings Fragen beantworten. Siehe [Lernen Sie Ivy kennen](/docs/ivy/#ivy-while-you-record).

## Wenn die Erfassung schiefgeht

IndexOne sagt es Ihnen auf dem Bildschirm, statt stillschweigend weiterzumachen:

- Bricht der Systemton unerwartet ab, sagt IndexOne das und nimmt Ihr Mikrofon weiter auf, damit Sie wissen, dass die Gegenseite fehlen kann.
- Stoppt ein Geräte- oder Speicherproblem das Audio, behält IndexOne das Aufgenommene und schreibt daraus die Notiz.
- Eine Aufnahme ohne Sprache meldet „Nothing to send — no speech was recorded“ und bleibt auf diesem Mac.

### Eine Aufnahme, aus der keine Notiz wurde

Ihr Audio wird nicht gelöscht, wenn etwas fehlschlägt. Es wird erst entfernt, nachdem eine Notiz erstellt wurde.

- **Transcribe again**: Die Transkription wurde nicht fertig, aber die Aufnahme liegt noch auf der Festplatte. Führen Sie sie erneut aus, um Transkript und Notiz zu erhalten.
- **Recover recording**: Das Meeting endete mit einem Fehler, hat aber noch sein Audio. IndexOne transkribiert es und schreibt die Notiz. Schlägt es erneut fehl, zeigt es den Grund, und **Copy error** kopiert ihn für eine Meldung.
- **Generate note again**: Das Transkript ist fertig, aber die Notiz ist fehlgeschlagen. Das schreibt die Notiz aus dem gespeicherten Transkript, ohne die Aufnahme erneut zu transkribieren.

**Settings › Storage › Recordings to recover** listet aufbewahrte Aufnahmen auf, die kein Meeting haben. **Recover** macht aus einer ein Meeting mit Transkript und Notiz. **Export as WAV** speichert eine Kopie in Ihrem Ordner Downloads und verändert nie das Original. Die Liste erscheint nur, wenn es etwas zu retten gibt.

## Verwandte Seiten

- [Ihre erste Aufnahme](/docs/first-recording/)
- [Das Plugin Screen recording](/docs/screen-recording/)
- [Speicher](/docs/storage/): Grenzen dafür, wie viel Platz Aufnahmen belegen.
- [Tastenkürzel](/docs/shortcuts/)
