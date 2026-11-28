---
title: AI w każdej przestrzeni roboczej
description: Wybierz jedno AI dla każdej przestrzeni w Settings › AI Models: Ivy na tym Macu, Ivy w sieci, Claude Code, Codex lub własny lokalny serwer AI.
keywords: modele ai, ai w tej przestrzeni, ivy na tym macu, ivy w sieci, claude code, codex, lokalny serwer ai, whisper, transkrypcja, pobieranie ivy, przetwarzanie ai w organizacji
---

Każda przestrzeń robocza w IndexOne ma jedno ustawienie AI. Ten jeden wybór decyduje, kto tworzy transkrypcję, notatkę i odpowiedzi Ivy dla wszystkiego w tej przestrzeni. Ustawisz go w Settings › AI Models.

## Jeden wybór na przestrzeń

Settings › AI Models zaczyna się od pozycji **AI in this workspace**. Jej podtytuł podaje przestrzeń, której dotyczy ustawienie, na przykład „Applies only to On this Mac”. Aby ustawić pozostałe, przełączaj przestrzenie w przełączniku przestrzeni: On this Mac, Personal i każda z Twoich organizacji mają własny wybór.

Ten wybór obowiązuje przy transkrypcji, notatkach, Ask Ivy, osobach i tematach, faktach, tłumaczeniu oraz asystencie podczas spotkania.

![Strona ustawień AI Models z wybraną opcją Ivy on this Mac dla On this Mac, wiersz pobierania Ivy on this Mac i zwinięta sekcja Local AI server](shot:settings-models "Settings › AI Models dla On this Mac")

## Dostępne opcje i miejsce, do którego trafia tekst

Przy każdej opcji widać plakietkę, która mówi, gdzie odbywa się praca.

| Opcja | Gdzie jest dostępna | Co się dzieje |
| --- | --- | --- |
| Ivy on this Mac | Każda przestrzeń | Wszystko powstaje na tym Macu. W On this Mac nic nie trafia do zewnętrznego AI. W Personal lub organizacji nagranie, transkrypcja i notatka są następnie zapisywane w tej przestrzeni, bez zewnętrznego AI. |
| Ivy on the web | Personal i organizacje | Nagrania trafiają na serwery IndexOne, które tworzą transkrypcję, notatkę i odpowiedzi. |
| Claude Code | Każda przestrzeń | Transkrypcja powstaje na tym Macu. Notatki i odpowiedzi trafiają do Claude Code, wcześniej zanonimizowane. |
| Codex | Każda przestrzeń | Transkrypcja powstaje na tym Macu. Notatki i odpowiedzi trafiają do Codex, wcześniej zanonimizowane. |
| Local AI server | Każda przestrzeń, po jego skonfigurowaniu | Transkrypcja powstaje na tym Macu. Notatki i odpowiedzi pisze model, który uruchamiasz samodzielnie. Zobacz [Lokalny serwer AI](/docs/local-ai-server/). |

Domyślnie wybrana jest Ivy on this Mac. W Personal lub organizacji Mac, który nie ma dość pamięci dla Ivy, zaczyna od Ivy on the web.

Claude Code i Codex konfigurujesz jednorazowo w Settings › Connectors w sekcji **AI connections**. Potem możesz je wybrać w dowolnej przestrzeni. Opcja, która nie jest jeszcze gotowa, ma etykietę **Needs setup**. Zanim pierwsze żądanie opuści ten Mac, IndexOne poprosi o Twoją jednorazową zgodę, a każde żądanie jest wcześniej zanonimizowane. Zobacz [Redakcja danych](/docs/redaction/) i [Co opuszcza Twojego Maca](/docs/data-flow/).

- **Claude Code** korzysta z narzędzia wiersza poleceń Claude zainstalowanego na Twoim Macu. W Connectors możesz wskazać IndexOne inny plik wykonywalny Claude. Zanim IndexOne użyje nowego programu, poprosi Cię o potwierdzenie.
- **Codex** korzysta z zainstalowanego narzędzia wiersza poleceń Codex. Jeśli na jego karcie widać, że potrzebna jest konfiguracja, uruchom w Terminalu `codex login`. Każde żądanie jest jednorazowe, a narzędzia Codex, odczyt przestrzeni roboczej, wyszukiwanie w sieci i konektory są wyłączone.

> [!NOTE]
> Ollama, Anthropic API, AI gateway i transkrypcja Parakeet zostały usunięte jako osobni dostawcy w [3.15](/changelog/#v3.15.0). Ollama i podobne serwery wróciły w sekcji Local AI server w [3.17.1](/changelog/#v3.17.1). Jeśli przestrzeń korzystała z usuniętego dostawcy, teraz używa Ivy on this Mac, a IndexOne informuje o tym jeden raz.

## Pobieranie Ivy

Ivy on this Mac potrzebuje swojego modelu na Twoim Macu. Aplikacja nie zawiera żadnego modelu. Pod wyborami przestrzeni wiersz **Ivy on this Mac** pokazuje jego stan:

- **Not downloaded**, z rozmiarem i przyciskiem **Download**.
- Pasek postępu w trakcie pobierania.
- **Ready**, z rozmiarem na dysku, gdy model jest na miejscu.
- „This Mac doesn't have enough memory for Ivy.” na Macu, który nie może go uruchomić.

Gdy Ivy jest gotowa, wiersz podaje też model używany do notatek i odpowiedzi, wraz z kwantyzacją i oknem kontekstu. Po pobraniu Ivy on this Mac działa także bez sieci.

## Transkrypcja z Whisper

Gdy przestrzeń tworzy transkrypcje na tym Macu (każda opcja poza Ivy on the web), mowę zamienia na tekst Whisper, na Twoim Macu. Język i model transkrypcji wybierzesz w Settings › Transcription. Model jest pobierany raz i używany do każdego nagrania. Możesz też wskazać IndexOne własny plik modelu Whisper w polu **Custom model file**.

W przypadku Ivy on the web transkrypcję tworzy serwer IndexOne.

## Przetwarzanie AI w organizacji

Organizacja ma jedno ustawienie **AI processing** dla wszystkich swoich przestrzeni, także nowych. Właściciele i administratorzy zmieniają je w Settings › Organization › General.

Gdy organizacja wyłączy przetwarzanie na serwerach IndexOne:

- Ivy on the web pokazuje „Turned off by your organization” i nie można jej wybrać.
- Przestrzeń, która używała Ivy on the web, przechodzi na Ivy on this Mac, a IndexOne informuje o tym jeden raz.
- Nagranie zapisane w przestrzeni przetwarzanej na serwerze nie dostaje transkrypcji ani notatki, dopóki właściciel lub administrator nie włączy przetwarzania z powrotem.

Pozostałe ustawienia organizacji opisuje strona [Organizacje](/docs/organizations/).
