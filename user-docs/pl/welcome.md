---
title: Witaj w IndexOne
description: Czym jest IndexOne, gdzie żyją Twoje notatki (On this Mac, Personal, organizacje), co zostaje lokalnie i jakiego Maca potrzebujesz, aby go uruchomić.
keywords: witaj, przegląd, pierwsze kroki, local-first, on this mac, personal, organizacje, wymagania systemowe, apple silicon
---

IndexOne nagrywa Twoje spotkania, transkrybuje je i pisze z każdego czystą notatkę. Domyślnie wszystko to dzieje się na Twoim Macu, a Twoje notatki mogą opuścić aplikację jako zwykły Markdown, kiedy tylko zechcesz.


O planach chmurowych i limitach przeczytasz w [Plany i rozliczenia](/docs/plans-and-billing/). Standardowa zawartość w chmurze jest przechowywana i przetwarzana na serwerach, które operator może odczytać, bez szyfrowania end-to-end. Lokalne blokady na Macu tego nie zmieniają. Maskowanie wzorców nie jest pełną anonimizacją.

## Trzy miejsca, w których żyje Twoja praca

Przełącznik przestrzeni na górze paska bocznego wybiera, gdzie pracujesz. Są trzy rodzaje miejsc, a każde w krótkim wierszu mówi, gdzie żyją jego notatki.

| Miejsce | Kto je widzi | Gdzie jest przechowywane |
| --- | --- | --- |
| **On this Mac** | Tylko Ty | W zaszyfrowanej bibliotece na tym Macu. Konto nie jest potrzebne. |
| **Personal** | Tylko Ty | Na Twoim koncie IndexOne, z zaszyfrowaną kopią na tym Macu. |
| **Organizacja** | Członkowie każdej przestrzeni | W organizacji na Twoim koncie IndexOne, z zaszyfrowaną kopią na tym Macu. |

On this Mac to miejsce, od którego zaczynasz. Działa bez konta i bez połączenia z siecią. Personal i organizacje pojawiają się po zalogowaniu na konto IndexOne. Ich zawartość jest przechowywana na koncie, więc inne osoby w organizacji i IndexOne w sieci widzą te same przestrzenie co Ty. Kopia na Twoim Macu pozwala otwierać je także offline. Zobacz [Organizacje i Personal](/docs/organizations/).

## Local-first

- **On this Mac zostaje na tym Macu.** Nagrywanie i transkrypcja działają na Twoim Macu. Domyślnie Ivy, asystent AI, pisze notatki i odpowiedzi też modelem na Twoim Macu (Ivy on this Mac).
- **AI w chmurze to wybór.** Każde miejsce ma jedno ustawienie AI w Settings › AI Models. Claude Code, Codex oraz, dla Personal i organizacji, Ivy on the web są opcjonalne. Zanim tekst trafi do Claude Code lub Codex, IndexOne usuwa e-maile, numery telefonów i numery kart, a także może maskować nazwy. Zobacz [Modele AI](/docs/ai-models/).
- **Jedno miejsce przechowywania.** W On this Mac zaszyfrowana baza danych przechowuje Twoją bibliotekę. Aplikacja i lokalny serwer MCP czytają to samo miejsce, więc nigdy nie ma drugiej kopii, która mogłaby się rozjechać.
- **Twoje do zachowania.** Spotkanie można skopiować lub zapisać jako Markdown albo PDF, a kopia zapasowa zapisuje Twoje notatki i transkrypcje jako zwykłe pliki `.md`.

> [!NOTE]
> Niektóre rzeczy korzystają z sieci. IndexOne przy uruchomieniu sprawdza na GitHub, czy jest nowa wersja, i raz dziennie wysyła jedną małą wiadomość o użyciu (bez notatek, nagrań ani nazw; anonimowo tylko wtedy, gdy nie jesteś zalogowany). Oba te mechanizmy można wyłączyć w Settings › Privacy & Security. Zawartość Personal i organizacji żyje na Twoim koncie IndexOne. Wtyczki i umiejętności Ivy wymagają zalogowania, a wysłane przez Ciebie zgłoszenie trafia do zespołu IndexOne. [Przepływ danych](/docs/data-flow/) wymienia wszystko, co opuszcza Twojego Maca.

## Wymagania systemowe

- Mac z Apple Silicon (M1 lub nowszy). Maców z procesorem Intel nie obsługujemy od wersji 3.19.
- macOS 13.4 lub nowszy.
- Miejsce na dysku na wybrany model mowy i na Twoje nagrania.

## Co dalej

- [Twoje pierwsze nagranie](/docs/first-recording/): od uruchomienia do gotowej notatki.
- [Przestrzenie robocze i foldery](/docs/workspaces/): jak zorganizowane jest On this Mac.
- [Organizacje i Personal](/docs/organizations/): zaloguj się i współdziel pracę z zespołem.
- [Ivy](/docs/ivy/): zadawaj pytania o swoje spotkania i notatki.
- [Modele AI](/docs/ai-models/): wybierz, kto pisze Twoje transkrypcje, notatki i odpowiedzi.
- [Przepływ danych](/docs/data-flow/): co zostaje na Twoim Macu, a co go opuszcza.
