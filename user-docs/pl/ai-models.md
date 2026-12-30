---
title: Wybierz swoje AI
description: Wybierz, które AI pisze notatki i odpowiedzi w każdym miejscu, od Ivy na tym Macu lub w sieci po Claude Code, Codex i Twój własny serwer.
keywords: przetwarzanie, modele ai, ivy na tym macu, ivy w sieci, claude code, codex, przetwarzanie w chmurze, whisper, model transkrypcji, pobierz ivy
---

To Ty decydujesz, które AI pisze notatki i odpowiedzi i czy dzieje się to na Twoim Macu. Na tym Macu, Osobiste i każda organizacja mają osobny wybór.

![Strona Przetwarzanie w ustawieniach miejsca „Na tym Macu”: tekst pisze Ivy na tym Macu, niżej sekcje przetwarzania w chmurze oraz obrazów i maskowania](shot:settings-ai "Ustawienia › Przetwarzanie")

## Zmień AI dla miejsca

1. Przejdź do miejsca w przełączniku u góry paska bocznego.
2. Otwórz Ustawienia › Przetwarzanie.
3. Przy pozycji **Wykonawca tekstu** wybierz **Zmień**.
4. Wskaż AI. IndexOne pokaże, co zostanie wysłane i dokąd, a potem poprosi o potwierdzenie.

Zmiana działa od następnej notatki lub pytania. To, co już masz, się nie zmienia. **Przejrzyj** obok pozycji **Zapytanie próbne** pokazuje, którą drogą idzie teraz Twój tekst.

## Co robi każdy wybór

| Wybór | Transkrypcja | Notatki i odpowiedzi |
| --- | --- | --- |
| **Ivy na tym Macu** | Na tym Macu | Na tym Macu |
| **Ivy w sieci** (tylko Osobiste i organizacje) | Na serwerach IndexOne | Na serwerach IndexOne |
| **Claude Code** | Na tym Macu | Wysyłane do Claude Code |
| **Codex** | Na tym Macu | Wysyłane do Codex |
| **Lokalny serwer AI** (po skonfigurowaniu) | Na tym Macu | Na Twoim serwerze |

Domyślnie wybrana jest Ivy na tym Macu. W Osobistych i organizacjach Mac, który ma na nią za mało pamięci, zaczyna od Ivy w sieci.

Z Ivy na tym Macu nic nie trafia do zewnętrznego AI. W Osobistych lub organizacji gotowe nagranie, transkrypcja i notatka i tak są zapisywane w tym miejscu. Pełny obraz daje strona [Co opuszcza Twojego Maca](/docs/data-flow/).

## Pobierz Ivy

Ivy na tym Macu potrzebuje modelu, który pobierasz raz. Otwórz Ustawienia › Przetwarzanie › Więcej. Wiersz **Ivy na tym Macu** pokazuje rozmiar i przycisk **Pobierz** albo napis **Gotowe**, gdy model jest na miejscu. Jeśli Twój Mac nie może go uruchomić, wiersz o tym informuje.

## Użyj Claude Code lub Codex

Oba korzystają z narzędzia wiersza poleceń zainstalowanego na Twoim Macu i z Twojego logowania w nim.

1. Zainstaluj narzędzie i zaloguj się w nim. Codex musi być w wersji 0.147 lub nowszej.
2. Otwórz Ustawienia › Przetwarzanie › Więcej i sprawdź jego kartę w sekcji **Połączenia AI**. Jeśli czegoś brakuje, karta mówi, co zrobić.
3. Wybierz narzędzie w pozycji **Wykonawca tekstu**.
4. Jeśli przetwarzanie w chmurze jest wyłączone, wybierz **Zezwól i użyj**.

To zezwolenie obejmuje oba narzędzia we wszystkich miejscach, które z nich korzystają. Aby je wycofać, wybierz **Wyłącz** w sekcji **Przetwarzanie w chmurze**. Potem nie mogą pisać nowych notatek ani odpowiedzi, dopóki nie zezwolisz ponownie.

Adresy e-mail, numery telefonów, numery kart i numery kont bankowych są maskowane przed wysłaniem tekstu. Imiona i nazwiska są maskowane tylko przy włączonym maskowaniu imion i z modelem, który już jest na Macu. W wersji 3.42 tego modelu nie da się pobrać. Zobacz [Maskowanie i przetwarzanie w chmurze](/docs/redaction/).

## Wybierz model transkrypcji

Transkrypcje tworzone na Macu korzystają z Whisper. Otwórz Ustawienia › Dźwięk i mówcy, aby ustawić **Język mowy**, zobaczyć **Model na Macu** i pobrać inny. **Własny plik** pozwala użyć pliku modelu Whisper, który już masz.

## Gdy organizacja wyłączy przetwarzanie

Właściciele i administratorzy mogą wyłączyć przetwarzanie na serwerach IndexOne. Ivy w sieci pokazuje wtedy „Wyłączone przez Twoją organizację” i nie można jej wybrać. Przetwarzanie na Twoim Macu działa dalej. Zobacz [Osobiste i organizacje](/docs/organizations/).
