---
title: Znane ograniczenia
description: Czego IndexOne nie robi lub czego potrzebuje, zanim zadziała: wymagania dla Maca i macOS, długość nagrania, pamięć, konta i kontrola prywatności.
keywords: znane ograniczenia, wymagania, apple silicon, intel, macos, limit nagrania, pamięć, offline, maskowanie nazw, limity
---

Ta strona wymienia ograniczenia IndexOne, na które możesz trafić, opisane wprost. Każde z nich jest prawdziwe dla dostarczonej aplikacji.

## Mac i macOS

- IndexOne działa na Macach z Apple Silicon (M1 lub nowszy) z macOS 13.4 lub nowszym. Maców z procesorem Intel nie obsługujemy od wersji 3.19. Zobacz [Instalacja i aktualizacje](/docs/install-and-updates/).
- Nagrywanie ekranu wymaga macOS 14 lub nowszego i wtyczki Screen recording. W starszych systemach ta opcja jest ukryta. Zobacz [Nagrywanie ekranu](/docs/screen-recording/).

## Nagrywanie

- Nagranie przetwarzane na tym Macu zatrzymuje się po 4 godzinach. IndexOne ostrzega Cię, zanim dojdzie do limitu.
- Nagranie przetwarzane na serwerach IndexOne, z Ivy on the web, zatrzymuje się po 2 godzinach.
- Gdy pamięć Twojego konta IndexOne jest pełna, nowe przesyłane pliki i nagrania na Twoje konto są wstrzymane, dopóki nie zwolnisz miejsca. Zobacz [Pamięć](/docs/storage/).
- Jeśli organizacja wyłączy przetwarzanie na serwerach IndexOne, nagranie zapisane w jej przestrzeni nie dostaje z serwera transkrypcji ani notatki, dopóki właściciel lub administrator nie włączy go z powrotem.

## Ivy on this Mac

- Każdy model Ivy wymaga minimalnej ilości pamięci. Jeśli Twój Mac ma jej mniej, niż potrzebuje model, Settings › AI Models pokazuje „This Mac doesn't have enough memory for Ivy”. IndexOne wybiera model, który mieści się w pamięci Twojego Maca. Zobacz [Modele AI](/docs/ai-models/).
- Modele są pobierane raz, zanim będą mogły działać. Do tego czasu Ivy on this Mac nie jest dostępna.

## Konta i internet

- Przestrzenie Personal i organizacji wymagają zalogowania oraz połączenia przy pierwszym ładowaniu. Potem ich kopia na tym Macu otwiera się offline, a zmiany są wysyłane, gdy znów jesteś online.
- Ivy on the web wymaga połączenia z siecią.
- Przeglądanie i instalowanie wtyczek oraz umiejętności Ivy wymaga konta IndexOne. Zainstalowane wtyczki działają dalej offline.

## Kontrola prywatności

- Maskowanie nazw jest wyłączone, dopóki nie pobierzesz jego modelu, i obejmuje nazwy tylko po polsku i angielsku. Nie może działać podczas nagrywania. Zobacz [Redakcja danych i przetwarzanie w chmurze](/docs/redaction/).
- Twarzy, pisma odręcznego ani niczego innego widocznego na obrazie nie da się zamaskować. Obrazy opuszczają Maca tylko wtedy, gdy włączysz **Send note images to the AI model** albo pozwolisz Claude Code lub Codex obejrzeć obrazy importowanego wideo. W przestrzeniach Personal i organizacji Study notes i pytania o obrazy wysyłają wybrane obrazy lub klatki wideo do dostawcy AI w chmurze.
- Gdy przetwarzanie w chmurze zostanie dozwolone, w ustawieniach nie ma przełącznika, który by to cofał. Aby przestać, wybierz Ivy on this Mac dla każdej przestrzeni.
- Blokada aplikacji nie zatrzymuje nagrywania ani podłączonych aplikacji. Aplikacja AI podłączona przez lokalny serwer MCP może nadal czytać przestrzenie, na które zezwoliłeś, gdy aplikacja jest zablokowana. Zobacz [Blokada aplikacji i Touch ID](/docs/app-lock/).
- Blokady i ochrona są dostępne tylko w On this Mac, nie w przestrzeniach Personal ani organizacji.

## Kopie zapasowe i przeprowadzka na nowego Maca

- Kopie zapasowe pomijają zablokowane foldery, nawet gdy są odblokowane na czas tej sesji. Nie obejmują też Kosza, zadań ani elementów udostępnionych Tobie. Wszystko inne jest zapisywane bez szyfrowania w wybranym przez Ciebie folderze. Zobacz [Kopie zapasowe](/docs/backups/).
- Klucz szyfrujący Twoją bibliotekę zostaje w Pęku kluczy poprzedniego Maca. Aby przenieść się na nowego Maca, zrób kopię zapasową z włączoną opcją **Restorable in IndexOne**, a potem przywróć ją na nowym Macu w Settings › Imports.
