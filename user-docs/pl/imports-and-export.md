---
title: Import i eksport
description: Przenieś notatki z Notion, Obsidian, Apple Notes lub Markdown, importuj nagrania i transkrypty oraz zapisuj i przenoś kopie swojej pracy.
keywords: import, eksport, notion, obsidian, apple notes, markdown, transkrypt, vtt, srt, wideo, nagranie, kopia zapasowa, przywracanie, zapisz kopię, archiwum do webu, pdf
---

Możesz importować notatki, transkrypty i nagrania, zapisywać swoją pracę w plikach i przenosić ją między Makiem a kontem.

## Importuj notatki z innej aplikacji

Te kroki dotyczą aplikacji na Maca.

1. Otwórz Ustawienia › Import danych.
2. W polu **Źródło** wybierz Notion, Obsidian, Apple Notes lub pliki Markdown.
3. Wybierz **Wybierz i skanuj**. IndexOne pokazuje, co jest nowe i co zostanie zaktualizowane.
4. Wskaż folder, do którego importować.
5. Rozpocznij import. Jeśli przerwiesz go w połowie, zaimportowane już notatki zostają.

![Ustawienia importu z wyborem źródła i przyciskiem skanowania](shot:settings-imports "Ustawienia › Import danych")

Co warto wiedzieć o każdym źródle:

- **Notion**: najpierw wyeksportuj z Notion cały obszar roboczy jako **Markdown & CSV**, z folderami dla podstron. Bazy danych są pomijane.
- **Obsidian**: wskaż folder swojego sejfu. IndexOne nie zmienia jego plików.
- **Apple Notes**: macOS poprosi o zgodę na dostęp.
- **Pliki Markdown**: odczytywany jest każdy plik `.md` w folderze i podfolderach, razem z powiązanymi obrazami PNG i WebP.

Import to jednorazowa kopia. Późniejsze zmiany w drugiej aplikacji nie są przenoszone. Do zablokowanego folderu nie można importować, dopóki go nie odblokujesz.

## Importuj transkrypt lub nagranie

- **Transkrypt**: wybierz Utwórz › **Importuj transkrypt** i wskaż plik `.vtt`, `.srt`, `.docx` lub `.txt`. Przed zapisaniem sprawdź tytuł, datę i mówców.
- **Nagranie**: wybierz Utwórz › **Wczytaj nagranie** i wskaż plik MP4, MOV lub M4V, po jednym naraz. IndexOne tworzy z niego spotkanie, a Ty możesz dodać zrzuty ekranu z wideo.

> [!IMPORTANT]
> Na koncie dźwięk i wideo z importowanego nagrania są przechowywane na serwerach IndexOne. Najpierw potwierdzasz, że masz prawo korzystać z tego nagrania.

## Zapisz kopię swojej pracy

1. Na Macu otwórz Ustawienia › Kopie i eksport.
2. Wybierz format: **Markdown + struktura**, **Sam Markdown** lub **Archiwum do webu**.
3. Wybierz **Zapisz kopię**.

Kopia nie obejmuje kosza, zadań, materiałów innych osób ani chronionych folderów. Jak tworzyć kopie, które można przywrócić, opisuje strona [Kopie zapasowe](/docs/backups/).

Aby przywrócić kopię, otwórz Ustawienia › Import danych i jako źródło wybierz **Kopia zapasowa IndexOne**.

## Eksportuj jedno spotkanie lub notatkę

W spotkaniu wybierz ⋯ › **Eksportuj** i wskaż, co zapisać. Zależnie od spotkania możesz wybrać Markdown, PDF, dźwięk lub wideo z dźwiękiem.

Dla notatki na koncie otwórz ⋯ › Więcej › **Zapisz Markdown…**.

Wyeksportowane pliki są poza ochroną aplikacji, także poza każdą ustawioną przez Ciebie blokadą.

## Przenieś pracę z Maca na konto

1. W Ustawienia › Kopie i eksport wybierz **Archiwum do webu**, a potem **Zapisz kopię**.
2. Wskaż foldery i wybierz **Zapisz plik…**.
3. Na koncie w przeglądarce otwórz Ustawienia › Import danych, jako źródło wybierz **Archiwum z Maca** i wskaż plik.

Archiwum zawiera notatki z ich historią oraz spotkania z transkrypcją i notatką Ivy. Nie zawiera dźwięku, nagrań ekranu, zadań, projektów ani pamięci Ivy. Zablokowane foldery i spotkania bez transkrypcji zostają na Macu.

## Przenieś pracę z przeglądarki na Maca

1. W przeglądarce przełącz się na miejsce, które chcesz skopiować, i otwórz Ustawienia › Kopie i eksport. W sekcji **Eksport z serwera** wybierz **Przygotuj**, a potem **Pobierz**. Organizację mogą pobrać tylko właściciele i administratorzy.
2. Na Macu otwórz Ustawienia › Import danych i jako źródło wybierz **Archiwum z webu**.
3. Wybierz **Wybierz i skanuj** i wskaż folder.

Każda przestrzeń staje się folderem. Już zaimportowane elementy są pomijane. Dźwięk przenosi się razem z resztą, jeśli nadal jest na serwerze.

## Powiązane strony

- [Miejsce na dane](/docs/storage/)
- [Co opuszcza Twojego Maca](/docs/data-flow/)
