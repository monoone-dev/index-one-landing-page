---
title: Wtyczka Screen recording
description: Nagrywaj ekran razem ze spotkaniem, wybierz ekran, okno lub aplikację, odtwarzaj nagranie zsynchronizowane z transkrypcją i wstawiaj kluczowe klatki do notatki.
keywords: nagrywanie ekranu, wtyczka, głos i ekran, wybór źródła, ukryj indexone, karta recording, odtwarzacz, zapisz wideo, ekrany w notatkach ai, klatki, rozdzielczość, liczba klatek, macos 14
---

Bezpłatna wtyczka Screen recording nagrywa ekran razem z Twoim głosem. Wideo odtwarza się zsynchronizowane z transkrypcją, a kilka kluczowych klatek może trafić do notatki. Dopóki nie zainstalujesz wtyczki, elementy sterowania nagrywaniem ekranu są ukryte. Nagrywanie ekranu na Macu jest bezpłatne, a zapisywanie nagrań ekranu w chmurze wymaga Personal lub Team.

## Zainstaluj ją

1. Zaloguj się na swoje konto IndexOne. Wtyczki wymagają konta; po zainstalowaniu działają dalej, gdy Mac jest offline.
2. Otwórz **Plugins** na lewym pasku i wybierz **Screen recording**.
3. Wybierz **Install** i wskaż, gdzie ma działać: On this Mac, Personal lub organizacja. Wtyczka działa tylko w miejscach, w których ją zainstalujesz, a każde miejsce ma własne ustawienia. Tylko administratorzy organizacji mogą ją zainstalować dla tej organizacji.

Jak działają wtyczki w ogólności, opisuje strona [Wtyczki](/docs/plugins/).

> [!NOTE]
> Nagrywanie ekranu na Macu wymaga macOS 14 lub nowszego. W macOS 13 opcja pokazuje „Voice + screen needs macOS 14 or later.” Za pierwszym razem macOS prosi o zezwolenie dla IndexOne w sekcji Screen & System Audio Recording; w oknie wyboru źródła jest przycisk, który otwiera właściwe miejsce w System Settings.

## Tylko głos albo głos + ekran

Na ekranie Record i na pasku nagrywania wybierz, co nagrywać:

- **Voice**: Twój mikrofon i dźwięk systemu, jak zwykle.
- **Voice + screen**: to samo, a do tego ekran.

Ustawienie domyślne dla nowych nagrań wybierasz w ustawieniach wtyczki.

## Wybierz źródło

Przy Voice + screen otwiera się okno wyboru źródła. Jego karty wymieniają Twoje ekrany (**Entire screen**), pojedyncze okna (**Window**) ze wszystkich pulpitów i aplikacje (**App**), z podglądami na żywo i polem wyszukiwania. Pamięta ostatnie użyte źródło.

Okno zminimalizowane, ukryte lub znajdujące się na innym pulpicie jest tak oznaczone. Jeśli macOS nie może go przechwycić, IndexOne nagrywa tylko Twój głos i o tym informuje.

Podczas nagrywania możesz:

- **Hide screen**: na jakiś czas przestać nagrywać obraz. Twój głos nadal się nagrywa.
- **Change source**: przełączyć się na inny ekran, okno lub aplikację. Twój głos nagrywa się dalej bez przerwy.

### Ukryj IndexOne w nagraniach

Gdy nagrywasz cały ekran, **Hide IndexOne from recordings** (na karcie Entire screen w oknie wyboru i w ustawieniach wtyczki) decyduje, czy główne okno IndexOne pojawia się na wideo. Jest to domyślnie włączone. Wyłącz, jeśli chcesz nagrać sam IndexOne. Pasek nagrywania i inne nakładki IndexOne nigdy nie są nagrywane. Przełącznik działa od razu, także podczas nagrywania.

## Odtwarzanie

Spotkanie z nagraniem ekranu ma kartę **Recording**. Odtwarzacz odtwarza wideo z ekranu zsynchronizowane z dźwiękiem, a na osi czasu jest ścieżka **Screen**: kliknij ją, aby przeskoczyć do danego momentu. Kreskowane części ścieżki pokazują, gdzie ekran był ukryty i nagrywano tylko Twój głos.

Odtwarzacz możesz zadokować, zmniejszyć do małego miniodtwarzacza, pokazać w trybie obraz w obrazie lub na pełnym ekranie albo zamknąć.

Aby zachować kopię, wybierz **Save video…** w menu More spotkania. Zapisuje ono wideo z ekranu razem z dźwiękiem spotkania.

## Ekrany w Twoich notatkach

Gdy spotkanie ma nagranie ekranu, IndexOne wybiera momenty, w których ekran miał znaczenie, i dodaje z nich do notatki kilka klatek jako obrazy.

Przełącznik to **Screens in AI notes** w ustawieniach wtyczki, w sekcji **All your devices**. Jest domyślnie włączony i zapisywany na Twoim koncie.

> [!NOTE]
> Na Twoim Macu tekst z każdej klatki jest odczytywany i używany jako tekst. Same obrazy trafiają do AI tylko wtedy, gdy wybierzesz **Allow sending images**, i otrzymuje je wyłącznie Claude Code, do 36 klatek na notatkę ze spotkania. Codex i Ivy on this Mac dostają rozpoznany tekst. Twarzy, pisma ręcznego ani niczego innego widocznego na obrazie nie da się maskować tak jak tekstu. Każde wysłanie jest wymienione w Analytics w sekcji What leaves this Mac. Zobacz [Redakcja danych](/docs/redaction/).

## Ustawienia

Otwórz Settings i wybierz **Screen recording** w sekcji Plugins. Ustawienia **This Mac** zostają na tym urządzeniu:

| Ustawienie | Opcje |
| --- | --- |
| Default mode | Voice lub Voice + screen |
| Quality | 1080p lub 720p, każda z rozmiarem na godzinę |
| Frame rate | 15 fps lub 30 fps, każda z rozmiarem na godzinę |
| Hide IndexOne from recordings | On lub off |

Strona pokazuje też, mniej więcej ile godzin ekranu zmieści się w Twoim wolnym miejscu, i czy macOS pozwala IndexOne nagrywać ekran.

## Miejsce i zablokowane foldery

Wideo z ekranu zostaje na Twoim Macu tak jak dźwięk. W zablokowanym folderze jest szyfrowane razem z osią czasu tytułów okien.

Wideo z ekranu wlicza się do limitu miejsca w Settings › Storage. Gdy IndexOne zwalnia tam miejsce, najpierw usuwa wideo z ekranu najstarszych nagrań, a dopiero potem ich dźwięk. Notatki i transkrypcje są zachowywane, a spotkanie informuje, że wideo usunięto, aby zaoszczędzić miejsce. Zobacz [Miejsce na dane](/docs/storage/).
