---
title: Znane ograniczenia
description: Sprawdź wymagania i granice IndexOne, w tym wersje Maca i macOS, długość nagrań, maskowanie imion, blokady folderów i pracę offline.
keywords: znane ograniczenia, wymagania, apple silicon, macos, limit nagrania, długość wideo, pamięć, offline, maskowanie imion, kopie zapasowe
---

Zajrzyj na tę stronę, zanim zaczniesz polegać na IndexOne w czymś ważnym, albo gdy na Twoim Macu brakuje jakiejś funkcji.

## Mac i macOS

- IndexOne wymaga Maca z układem Apple (M1 lub nowszym) i macOS 13.4 lub nowszego. Nie działa na komputerach Mac z procesorem Intel.
- [Nagrywanie ekranu](/docs/screen-recording/) wymaga macOS 14 lub nowszego.
- Ivy na tym Macu potrzebuje wystarczającej pamięci. Jeśli Twój ma jej za mało, w Ustawienia › Przetwarzanie › Więcej widać komunikat **Ten Mac ma za mało pamięci dla Ivy.** Możesz tam wybrać inne AI. Zobacz [Wybierz swoje AI](/docs/ai-models/).

## Długość nagrań

| Co nagrywasz lub importujesz | Maksymalna długość |
| --- | --- |
| Nagranie w miejscu „Na tym Macu” albo w Osobistych, gdy transkrypcję tworzy Twój Mac | 4 godziny |
| Nagranie przetwarzane na serwerach IndexOne | 2 godziny |
| Nagranie zapisane w organizacji | 2 godziny |
| Importowane wideo | 2 godziny |

IndexOne ostrzega 10 minut przed osiągnięciem limitu nagrania. Przy dłuższym spotkaniu zakończ nagranie i rozpocznij kolejne. Mała ilość miejsca na koncie może dodatkowo skrócić ten czas.

## Prywatność

- **Imiona i nazwiska trafiają do zewnętrznego AI.** W wersji 3.42 nie można pobrać modelu maskowania imion, więc maskowanie działa tylko na komputerach Mac, które już go mają. Nawet tam może coś pominąć. Zobacz [Maskowanie i przetwarzanie w chmurze](/docs/redaction/).
- **Obrazów nie da się zamaskować.** Jeśli zezwolisz na wysyłanie obrazów, twarze, pismo odręczne i tekst na nich trafiają w niezmienionej postaci.
- **Treści na koncie nie są szyfrowane end-to-end.** Zobacz [Co opuszcza Twojego Maca](/docs/data-flow/).

## Blokady

- Chronione foldery działają tylko w miejscu „Na tym Macu”.
- Zablokowanie aplikacji nie zatrzymuje trwającego nagrania.
- Udostępnianie ekranu jest wykrywane po oknach znanych aplikacji, więc można je przeoczyć.
- Chroniony folder otwiera się tylko kluczem z Pęku kluczy danego Maca. Jeśli klucz przepadnie, zawartości nie da się odzyskać. Zobacz [Blokada aplikacji i folderów](/docs/app-lock/).

## Kopie zapasowe

- Kopie nie obejmują dźwięku, nagrań ekranu, zadań, kosza ani chronionych folderów.
- Pliki kopii nie są szyfrowane.
- Nie ma kopii według harmonogramu. Zobacz [Kopie zapasowe](/docs/backups/).

## Praca offline

- Miejsce „Na tym Macu” działa offline po pobraniu modeli, o ile używasz Ivy na tym Macu.
- Osobiste i organizacje potrzebują połączenia za pierwszym razem. Potem możesz otwierać kopię na Macu offline, a Twoje zmiany zostaną wysłane po powrocie do sieci.
- Claude Code, Codex, Ivy w sieci i połączone usługi wymagają połączenia.

## Osobiste i organizacje

- Gdy na koncie skończy się miejsce na dane, nowe nagrania i przesyłanie na konto są wstrzymane. Zobacz [Miejsce na dane](/docs/storage/).
- Źródła w odpowiedziach Ivy pokazują czas w nagraniu tylko w Osobistych i organizacjach. W miejscu „Na tym Macu” źródło otwiera nagranie bez czasu.
