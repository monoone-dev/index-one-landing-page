---
title: Eigenen KI-Server nutzen
description: IndexOne mit einem Modell verbinden, das Sie in Ollama, LM Studio, oMLX oder einem OpenAI-kompatiblen Server auf Mac oder Netz betreiben.
keywords: lokaler ki-server, ollama, lm studio, omlx, openai-kompatibel, kontextumfang, num_ctx, api-schlüssel, verbindung testen, local ai server
---

Wenn Sie schon ein Modell in Ollama, LM Studio, oMLX oder einem anderen OpenAI-kompatiblen Server betreiben, kann es in der Mac-App Ihre Notizen und Antworten schreiben. Das Transkript erstellt weiterhin Ihr Mac.

## Ihren Server verbinden

1. Starten Sie den Server und prüfen Sie, dass darin ein Modell verfügbar ist.
2. Öffnen Sie Einstellungen › Verarbeitung › Mehr und klappen Sie **Lokaler KI-Server (erweitert)** auf.
3. Geben Sie die **Adresse** ein. Üblich sind `http://localhost:11434` für Ollama, `http://localhost:1234` für LM Studio und `http://localhost:8000` für oMLX.
4. Verlangt der Server einen Schlüssel, geben Sie ihn bei **API-Schlüssel (optional)** ein.
5. Wählen Sie **Modelle laden** und eines aus, oder tippen Sie seinen Namen ein.
6. Wählen Sie **Verbindung testen**. Ein funktionierender Server antwortet mit dem Modellnamen und der Antwortzeit.
7. Wählen Sie **Speichern**.

## Ihn an einem Ort verwenden

Das Speichern des Servers schaltet noch nichts um. Wechseln Sie zu dem Ort, an dem Sie ihn nutzen wollen, öffnen Sie Einstellungen › Verarbeitung, wählen Sie neben **Wer den Text schreibt** die Option **Ändern** und dann **Lokaler KI-Server**. IndexOne prüft den Server mit einem festen Testprompt, der keinen Meeting-Text enthält.

Antwortet der Server später nicht mehr, bleibt er die KI dieses Orts, und nichts wird stattdessen anderswohin gesendet. Starten Sie den Server neu oder [wählen Sie eine andere KI](/docs/ai-models/).

## Den Kontextumfang festlegen

Der **Kontextumfang** ist die Textmenge, die das Modell auf einmal aufnehmen kann, wie `num_ctx` in Ollama. Standard sind 32.768 Tokens, das Minimum ist 16.384.

- Ollama erhält diesen Wert mit jeder Anfrage.
- In anderen Servern laden Sie das Modell mit mindestens diesem Fenster.

Ein zu langes Transkript wird in Teilen verdichtet, damit es passt. Ein größerer Umfang braucht mehr Arbeitsspeicher. Verringern Sie ihn oder wählen Sie ein kleineres Modell, wenn dem Server der Speicher ausgeht.

## Einen Server auf einem anderen Computer nutzen

Ein Server unter `localhost` läuft auf Ihrem Mac, Ihr Text bleibt also dort. Bei jeder anderen Adresse behandelt IndexOne den Server als externe KI:

- Meeting-Text geht an diesen Computer. Vor dem Speichern müssen Sie **Besprechungstext an … senden** ankreuzen, wobei anstelle der Punkte sein Name steht.
- E-Mail-Adressen, Telefonnummern, Kartennummern und Kontonummern werden vorher maskiert. Namen werden nur maskiert, wenn die Namensmaskierung an ist. Siehe [Schwärzung und Cloud-Verarbeitung](/docs/redaction/).
- Ein API-Schlüssel kann nur über HTTPS gesendet werden.

IndexOne kontaktiert nur die eingegebene Adresse. Leitet der Server auf eine andere Adresse um, sagt der Test das, und Sie geben die neue Adresse selbst ein.

## Den Schlüssel oder den Server entfernen

Der API-Schlüssel liegt im Schlüsselbund Ihres Mac und geht nur an die Adresse, mit der Sie ihn gespeichert haben. **Schlüssel entfernen** löscht ihn. **Ausschalten** trennt den Server, und Orte, die ihn genutzt haben, kehren zu ihrer Standard-KI zurück.
