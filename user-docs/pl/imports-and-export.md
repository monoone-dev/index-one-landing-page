---
title: Importy i eksport
description: Importuj notatki z Notion, Obsidian, Apple Notes lub Markdown, wczytuj transkrypcje i wideo, przenoś foldery do sieci i eksportuj je jako Markdown lub PDF.
keywords: import, transkrypcja, wideo, mp4, mov, teams, zoom, google meet, vtt, srt, notion, obsidian, apple notes, markdown, kopia zapasowa, przywracanie, indexone w sieci, indexone.tar, eksport, pdf, migracja
---

Settings › Imports sprowadza notatki z innych aplikacji i przenosi foldery między Twoim Makiem a IndexOne w sieci. Spotkanie może też opuścić aplikację jako Markdown lub PDF.

![Settings › Imports z sekcją IndexOne on the web i sekcją Import from another app, wybrane Notion](shot:settings-imports "Settings › Imports")

## Import z innej aplikacji

Każdy import z innej aplikacji odbywa się na Twoim Macu. Nic nie jest wysyłane do sieci. Wybierz źródło po lewej:

| Źródło | Co zrobić |
| --- | --- |
| Notion | W Notion użyj Settings › Workspace › General › Export all workspace content, w formacie **Markdown & CSV**, z włączoną opcją **Create folders for subpages**. Potem wybierz **Choose export .zip…** dla archiwum, które Notion wysyła e-mailem, albo **Choose unpacked folder…**. |
| Obsidian | Wybierz folder sejfu. `[[wikilinks]]` i front matter to już format używany przez IndexOne, więc nic nie jest przepisywane. Ustawienia `.obsidian` i `.trash` są pomijane. |
| Apple Notes | Wybierz **Read my Notes**. Notes nie ma eksportu, więc IndexOne pyta aplikację bezpośrednio, a macOS prosi o zgodę przy pierwszym razie. |
| Pliki Markdown | Wybierz dowolny folder z plikami `.md`. Każdy plik `.md` w środku, także w podfolderach, staje się notatką. Obrazy PNG i WebP, do których prowadzą linki w notatkach, są dołączane. |
| Transkrypcja spotkania | Zobacz niżej. |
| Kopia zapasowa IndexOne | Przywraca kopię wykonaną w Settings › Backups. Zobacz niżej. |

### Sprawdź przed importem

Każdy import jest planowany, zanim cokolwiek zostanie zapisane. **What this will do** pokazuje, ile nowych notatek powstanie, ile jest **already here — will update** oraz jakie załączniki zostaną dołączone. Pod **Import into** wybierz, dokąd trafią notatki, a włącz **Mirror the source tree**, aby zachować oryginalne zagnieżdżenie folderów. Potem wybierz **Import** (dla kopii zapasowej **Restore**).

Ponowne uruchomienie importu niczego nie duplikuje: notatki już zaimportowane są aktualizowane. Jeśli przerwiesz import, to, co już zaimportowano, zostaje, a ponowne uruchomienie dokończy resztę. IndexOne nie zapisuje do zablokowanego folderu, więc najpierw go odblokuj.

Zaimportowane notatki to zwykłe notatki: leżą w folderze, można je wyszukiwać i linkować, a Ivy może je czytać.

### Import transkrypcji spotkania

Jeśli masz transkrypcję, ale nie masz nagrania, IndexOne może zamienić ją w spotkanie. Czyta transkrypcje wyeksportowane z Teams, Zoom lub Google Meet, pliki napisów (`.vtt` lub `.srt`) i zwykły tekst.

1. W Settings › Imports wybierz import transkrypcji i wskaż plik.
2. Wpisz datę spotkania. Jeśli jej brakuje, IndexOne pokazuje błąd pod polem.
3. Wybierz folder albo zostaw spotkanie nieprzypisane.

IndexOne otwiera nowe spotkanie ze znacznikami czasu i mówcami, a następnie pisze notatkę.

### Przywracanie kopii zapasowej IndexOne

Wybierz folder `index-one.backup` (użyta zostanie najnowsza kopia w środku) albo jeden z folderów z datą.

- Kopia wykonana z włączoną opcją **Restorable in IndexOne** odtwarza Twoje przestrzenie, projekty, foldery, notatki i spotkania dokładnie takie, jakie były. Foldery, które już istnieją pod tą samą nazwą, są wykorzystywane ponownie, więc nic się nie duplikuje.
- Każda inna kopia przywraca notatki do nowego folderu **Restored from backup**, z notatkami ze spotkań i transkrypcjami w folderze **Meetings** oraz z ponownie dołączonymi obrazami, więc nic, co już masz, nie zostaje nadpisane.

W ten sposób przenosisz też On this Mac na nowego Maca. Zobacz [Instalacja i aktualizacje](/docs/install-and-updates/#moving-to-a-new-mac) i [Kopie zapasowe](/docs/backups/).

## Import wideo

Na Macu i w sieci wideo MP4 lub MOV staje się notatką z transkrypcją, podsumowaniem i zrzutami ekranu z całego nagrania. Wybierz zrzut ekranu, a odtwarzacz przeskoczy do tej chwili.

- **Na Macu** upuść wideo na listę spotkań. W On this Mac IndexOne przetwarza wideo na Twoim Macu. Dla każdego wideo decydujesz, czy Claude Code albo Codex może obejrzeć jego obrazy. IndexOne odczytuje klatki w dwóch przebiegach, pomija napisy wtopione w obraz i umieszcza w notatce do 45 zrzutów ekranu.
- **W sieci** użyj przycisku importu, upuść plik albo zaimportuj go do otwartej notatki. Wideo trafia do Twojej przestrzeni i jest przetwarzane na serwerach IndexOne. Panel przetwarzania pokazuje import na każdym ekranie, dopóki się nie zakończy.

Gdy wtyczka [Study notes](/docs/plugins/) jest włączona, wideo może też stać się notatką do nauki z rozdziałami, pytaniami powtórkowymi i diagramami.

## IndexOne w sieci

Sekcja **IndexOne on the web** przenosi foldery między Twoim Makiem a app.index-one.io.

### Kopiowanie do IndexOne w sieci

1. Wybierz **Export for the web…** i wskaż foldery do skopiowania.
2. Wybierz **Save file…**. IndexOne zapisze je jako jeden plik `.indexone.tar`. Wszystko zostaje też na Twoim Macu.
3. Na app.index-one.io otwórz Settings › Imports, wybierz **Import from IndexOne desktop** i wskaż plik.

Plik zawiera Twoje notatki wraz z historią oraz spotkania z transkrypcją i notatką AI. Nagrania audio i ekranu zostają na Twoim Macu, a zadania, projekty i pamięć Ivy nie są dołączane.

### Import z IndexOne w sieci

1. Pobierz eksport z app.index-one.io.
2. W Settings › Imports wybierz **Choose file…** w sekcji **Import from IndexOne on the web** i otwórz plik.
3. IndexOne sprawdza cały plik i pokazuje, co zawiera każda przestrzeń i ile z tego już masz. Dla każdej przestrzeni wybierz nowy lub istniejący folder.
4. Każda przestrzeń staje się folderem na Twoim Macu. Elementy, które już zaimportowano, są pomijane.

Import obejmuje notatki, spotkania z transkrypcją i notatką AI oraz przesłane dokumenty. Dźwięk jest dołączany, jeśli wersja w sieci wciąż go ma. IndexOne odrzuca uszkodzony lub zmieniony plik, zanim cokolwiek zapisze, a zablokowany folder nie może przyjąć importu.

## Eksport spotkania lub notatek

Spotkanie może opuścić IndexOne samodzielnie. W menu **More** spotkania:

- **Copy Markdown** kopiuje notatkę do schowka.
- **Save Markdown…** zapisuje ją jako plik `.md`.
- **Save as PDF** zapisuje ją jako PDF.

Aby wyeksportować wszystkie notatki naraz, zrób kopię zapasową: zapisuje notatki, notatki ze spotkań i transkrypcje jako zwykłe pliki `.md` w wybranym folderze. Zobacz [Kopie zapasowe](/docs/backups/).
