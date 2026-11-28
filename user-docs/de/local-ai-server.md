---
title: Local AI server
description: Lassen Sie ein Modell, das Sie selbst in Ollama, LM Studio, oMLX oder llama.cpp betreiben, Notizen und Antworten in IndexOne schreiben, auf diesem Mac oder im eigenen Netzwerk.
keywords: Local AI server, lokaler KI-Server, Ollama, LM Studio, oMLX, llama.cpp, OpenAI-kompatibel, Kontextbudget, API-Schlüssel, Schlüsselbund, Verbindung testen, Modelle laden, Netzwerkserver
---

Wenn Sie bereits eigene Modelle betreiben, kann IndexOne sie nutzen. Im Bereich Local AI server können Ollama, LM Studio, oMLX, llama.cpp oder ein anderer OpenAI-kompatibler Server Ihre Notizen und die Antworten von Ivy schreiben. Ivy bleibt der Standard. Dies ist eine Option für Fortgeschrittene und bleibt aus, bis Sie sie einrichten.

## Einrichten

1. Öffnen Sie Settings › AI Models und klappen Sie unten **Local AI server (advanced)** auf.
2. Geben Sie die **Address** des Servers ein. Die üblichen sind:

   | Server | Adresse |
   | --- | --- |
   | Ollama | `http://localhost:11434` |
   | LM Studio | `http://localhost:1234` |
   | oMLX | `http://localhost:8000` |

3. Verlangt Ihr Server einen, geben Sie seinen **API key (optional)** ein.
4. Tippen Sie einen **Model**-Namen ein oder wählen Sie **Load models** und eines, das der Server anbietet.
5. Legen Sie die **Context allowance** fest.
6. Wählen Sie **Test connection** und dann **Save**.

Nach dem Speichern zeigt der Bereich **On**, und **Local AI server** wird eine weitere Auswahl unter **AI in this workspace**. Wählen Sie ihn für jeden Workspace, in dem Sie ihn wollen, siehe [KI in jedem Workspace](/docs/ai-models/). Um ihn nicht mehr zu nutzen, wählen Sie **Turn off**.

Die Transkription läuft weiterhin mit Whisper auf diesem Mac. Der Server schreibt die Notizen und Antworten.

## Context allowance

Die Context allowance ist die Textmenge, die das Modell auf einmal lesen kann: sein Kontextfenster, dasselbe Konzept wie `num_ctx` bei Ollama. Der kleinste Wert ist 16K (16.384 Tokens), damit eine Notizanfrage immer hineinpasst. Der Standard ist 32K.

- Ollama erhält Ihre Context allowance bei jeder Anfrage.
- Bei anderen Servern laden Sie das Modell mit mindestens diesem Fenster.

Ein langes Meeting wird Teil für Teil verdichtet, damit es in die Context allowance passt, statt abgeschnitten zu werden. Der Platz, der für das Transkript bleibt, wird an der tatsächlichen Anfrage gemessen, einschließlich Ihrer getippten Notizen und verwandter Notizen. Stoppt der Server eine Notiz an seiner Längengrenze, meldet IndexOne die Notiz als unvollständig und speichert sie nicht.

## API key

Das Feld API key ist für Server, die einen verlangen, zum Beispiel oMLX mit gesetztem API-Schlüssel. Der Schlüssel liegt im Schlüsselbund Ihres Macs, nie in den Einstellungen von IndexOne, und wird nur an die Adresse gesendet, die Sie eingegeben haben. Ändern Sie die Adresse, geben Sie den Schlüssel erneut ein. **Remove key** löscht ihn.

## Test connection

Antwortet der Server, zeigt Test connection das Modell und die Antwortzeit, zum Beispiel „Connected · your-model answered in 850 ms“. Geht etwas schief, sagt es, was passiert ist:

| Meldung | Was zu tun ist |
| --- | --- |
| Your local AI server didn't answer. | Prüfen Sie, ob er läuft und ob Adresse und Port stimmen. |
| Your local AI server asks for an API key. | Geben Sie ihn im Feld API key ein. |
| Your local AI server refused the API key. | Kopieren Sie den Schlüssel aus den Einstellungen des Servers und geben Sie ihn erneut ein. |
| Your local AI server doesn't have this model. | Drücken Sie Load models und wählen Sie eines, das er anbietet. |
| Your local AI server ran out of memory for this model. | Senken Sie die Context allowance oder wählen Sie ein kleineres Modell. |
| Your local AI server redirected to another address. | Geben Sie die Adresse ein, auf die er weiterleitet. |
| Something answers at this address, but it isn't an Ollama or OpenAI-compatible AI server. | Prüfen Sie den Port. |
| Your local AI server answered with an error. | Sein eigenes Fenster oder Protokoll sagt, warum. |

## Ein Server auf diesem Mac oder in Ihrem Netzwerk

Wohin Ihr Text geht, hängt nur von der Adresse ab.

- **Auf diesem Mac** (`localhost`, `127.0.0.1` oder `::1`): Nichts verlässt Ihren Mac. Die Auswahl des Workspaces lautet „Nothing goes to an outside AI.“
- **Irgendwo sonst in Ihrem Netzwerk**: IndexOne behandelt ihn wie eine externe KI. Der Bereich warnt, dass Meeting-Text an diesen Host gesendet wird, und Sie müssen **Send meeting text to** diesen Host ankreuzen, bevor Sie speichern können. Namen werden vorher maskiert, siehe [Schwärzung](/docs/redaction/).

IndexOne kontaktiert nur die Adresse, die Sie eingegeben und bestätigt haben. Es folgt keinen Weiterleitungen und nutzt keinen Proxy aus Ihrer Umgebung, sodass Meeting-Text und API-Schlüssel nie einen anderen Host erreichen.

> [!NOTE]
> Ältere Notizen, die mit dem früheren Ollama-Anbieter geschrieben wurden, tragen die Bezeichnung „Ollama on this Mac“. Der Bereich Local AI server kam mit [3.17.1](/changelog/#v3.17.1), API-Schlüssel und die ausführlichen Testmeldungen mit [3.17.2](/changelog/#v3.17.2).
