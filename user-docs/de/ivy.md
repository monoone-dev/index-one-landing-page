---
title: Lernen Sie Ivy kennen
description: Ivy ist der KI-Assistent von IndexOne. Fragen Sie ihn zu Ihren Meetings und Notizen, sehen Sie die Quellen jeder Antwort und nutzen Sie ihn während einer Aufnahme.
keywords: Ivy, Ask Ivy, Assistent, Fragen, Quellen, Gesprächsverlauf, angepinnte Notizen, Bereich, Spaces, Modell, Qwen, Kontextfenster, live, während Meetings, Weckphrase, proaktive Hinweise, ivy
---

Ivy ist der KI-Assistent in IndexOne. Er schreibt Ihre Meeting-Notizen, beantwortet Fragen zu allem, was Sie aufgenommen und geschrieben haben, und arbeitet im Notiz-Editor. Jede Antwort stützt sich auf Ihre eigenen Meetings und Notizen und zeigt, woher sie stammt.

![Ask Ivy mit einer Antwort, ihren Quellen und dem Gesprächsverlauf rechts](shot:ask "Ask Ivy: die Antwort, ihre Quellen und Ihre früheren Gespräche nebeneinander")

## Welche KI Ivy antreibt

Jeder Ort (On this Mac, Personal oder eine Organisation) hat in Settings › AI Models eine KI-Einstellung. Sie gilt für Notizen, Ask, Übersetzung und alles andere, was Ivy dort tut:

- **Ivy on this Mac**: ein Modell, das auf Ihrem Mac läuft. Nichts verlässt ihn. Das ist der Standard.
- **Ivy on the web**: Für Personal und Organisationen läuft Ivy auf dem Server von IndexOne.
- **Claude Code** oder **Codex**: Ihr eigenes Cloud-KI-Werkzeug. Der Text wird auf Ihrem Mac geschwärzt, bevor er hinausgeht.
- **Local AI server**: ein Modell, das Sie selbst betreiben, zum Beispiel in Ollama oder LM Studio.

Settings › AI Models zeigt genau, welches Modell Notizen und Antworten schreibt, zum Beispiel „Notes and answers: Qwen3 4B Instruct 2507 · Q4_K_M · 32K context“: das Modell, seine Quantisierung und wie viel Text es auf einmal lesen kann. Ist Ivy on this Mac noch nicht geladen oder hat Ihr Mac nicht genug Arbeitsspeicher dafür, sagt IndexOne das und bietet eine andere Wahl an. Siehe [KI-Modelle](/docs/ai-models/) und [Local AI server](/docs/local-ai-server/).

## Ask Ivy

**Ask Ivy** in der linken Leiste öffnet einen Chat im Vollbild über Ihre gesamte Bibliothek. Fragen Sie nach Entscheidungen, Zuständigen, Folgeaufgaben oder allem anderen in Ihren Meetings und Notizen.

- **Eine KI antwortet.** Das Nachrichtenfeld weist darauf hin, dass die Antworten von einem KI-System stammen. Prüfen Sie alles Wichtige also anhand der Quellen.
- **Quellen.** Unter jeder Antwort listet **Sources** die verwendeten Meetings und Notizen mit ihren Daten auf. Klicken Sie auf eine, um sie zu öffnen.
- **Verlauf.** Ihre Gespräche stehen neben dem Chat, die neuesten zuerst, mit **New chat** und einem Suchfeld. Ziehen Sie am Rand des Verlaufs, um die Größe zu ändern. Die Breite wird auf diesem Mac gemerkt.
- **Bereich.** Mit **Sources** im Fragefeld (**Scope to a note or meeting…**) pinnen Sie eine Notiz oder ein Meeting an, damit Ivy nur daraus antwortet.
- **Spaces.** Wo Sie mehrere Spaces öffnen können, wählen Sie **All workspaces** oder einen Space. Wenn Ivy Inhalte aus Personal oder einer Organisation liest, sagt jede Antwort, aus welchem Space sie stammt.

Ask liest nur, was Sie öffnen können. Inhalte in einem gesperrten Ordner bleiben aus den Antworten heraus, bis Sie entsperren.

### Wenn eine angepinnte Notiz leer ist

Sind alle angepinnten Notizen leer, durchsucht Ivy Ihre anderen Notizen wie bei einer normalen Frage, mit denselben gesperrten Ordnern und derselben Ordnerauswahl. Passt nichts, sagt Ivy, dass die angepinnte Notiz leer ist. Fragen Sie aus einer geteilten Notiz, die leer oder für Sie nicht mehr verfügbar ist, sagt Ivy das, statt aus Ihren eigenen Notizen zu antworten.

### Zu einem Meeting oder einer Notiz fragen

Ein Meeting hat eine eigene Schaltfläche **Ask Ivy**. Sie antwortet zu diesem Meeting und allem, was dazugehört, mit Quellen, und schlägt Fragen vor wie „What did we decide?“ oder „Draft a follow-up message“. **Add to note** fügt eine Antwort direkt in die Notiz des Meetings ein. Eine Notiz hat auf dieselbe Weise **Ask about this note**.

### In einer Organisation fragen

In Personal und Organisationen durchsucht Ask die Spaces, die Sie öffnen können, und Gespräche werden gespeichert, damit Sie darauf zurückkommen können. Mit Ivy on the web läuft Ivy in der Cloud und fragt zuerst nach Ihrer Erlaubnis zur Cloud-Verarbeitung. Solange IndexOne eine Organisation auf diesem Mac noch vorbereitet, sagt Ask das und zeigt den Fortschritt. Siehe [Organisationen](/docs/organizations/).

## Ivy während der Aufnahme

Ivy arbeitet während einer Aufnahme weiter:

- **Während des Meetings fragen.** Die Schaltfläche **Ask Ivy** auf dem Bildschirm Record fragt zum bisherigen Meeting und allem, was dazugehört. Eine Antwort lässt sich in Ihre Notiz übernehmen.
- **Zwei gleichzeitig.** Damit das Transkript aktuell bleibt, bearbeitet Ivy während einer Aufnahme höchstens zwei Anfragen. Stellen Sie eine dritte, bittet es Sie, es gleich noch einmal zu versuchen.
- **Pausierte Arbeit.** Manche Arbeit auf dem Gerät, etwa die Namensmaskierung, pausiert während der Aufnahme, damit die Transkription schnell bleibt. Würde eine Frage an eine Cloud-KI sie brauchen, hält Ivy an, bevor es etwas sendet, und bietet für diese eine Frage **Send without name masking** oder **Ask after the recording** an. Nichts wird ohne Ihre Entscheidung ungemaskiert gesendet.

Settings › Ivy › Live during meetings hat zwei weitere Optionen:

- **In-meeting voice assistant**: Ivy lauscht auf Ihre Weckphrase und beantwortet fundierte Fragen live, mit Quellen. Er ist standardmäßig aus und funktioniert nur mit Ivy on this Mac. Nichts verlässt Ihren Mac.
- **Proactive Ivy hints**: Während Sie aufnehmen, zeigt Ivy eine Erinnerungskarte, die Sie schließen können, wenn das Gespräch ein früheres Meeting, eine offene Zusage oder eine bekannte Tatsache berührt. Das läuft komplett auf Ihrem Mac und zeigt höchstens eine Karte alle zwei Minuten.

Das Live-Transkript markiert außerdem mögliche Fragen der Gegenseite, damit Sie sie beantworten können, bevor der Moment vorbei ist.

## Ivy in Ihren Notizen

Markieren Sie Text in einer Notiz. **Ask Ivy** (⌘J) bietet neunzehn Aktionen an, von Refine bis Draft follow-up. Siehe [Notizen und der Editor](/docs/notes/#the-ivy-command-menu).

## Mehr zu Ivy

- [Was Ivy kann](/docs/ivy-tools/): die Meeting-Werkzeuge, Connectors, das Gedächtnis, Briefs und das Vault-Audit.
- [Ivy-Skills](/docs/ivy-skills/): bestimmen, wie Ivy Notizen und Antworten schreibt.
- [Receipts](/docs/receipts/): wie Aussagen in Notizen auf die Aufnahme zurückverweisen.
- [Schwärzung](/docs/redaction/): was entfernt wird, bevor Text Ihren Mac verlässt.
