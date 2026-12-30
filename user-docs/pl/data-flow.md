---
title: Co opuszcza Twojego Maca
description: Sprawdź, co IndexOne trzyma na Macu, co wysyła domyślnie i jak to wyłączyć, a co opuszcza Maca dopiero wtedy, gdy tak zdecydujesz.
keywords: prywatność, przepływ danych, sieć, sprawdzanie aktualizacji, statystyki użycia, raporty o błędach, telemetria, przetwarzanie w chmurze, konto, offline, wywołania modeli
---

Ta strona pomaga zdecydować, co pozwalasz IndexOne wysyłać: co zostaje na Macu, co wychodzi domyślnie, a co dopiero po Twoim wyborze.

## Co zostaje na tym Macu

Gdy pracujesz w miejscu **Na tym Macu**, a tekst pisze **Ivy na tym Macu**, Twoje treści powstają i zostają na Twoim komputerze:

- nagrania dźwięku i ekranu
- transkrypcje, tworzone przez model mowy na Twoim Macu
- notatki, zadania, przypomnienia, osoby i tematy
- pytania do Ivy, jej odpowiedzi i indeks wyszukiwania
- klucze szyfrowania, przechowywane w Pęku kluczy macOS

Nie potrzebujesz do tego konta. Po pobraniu modeli działa to bez połączenia z siecią.

## Co IndexOne wysyła domyślnie

Żadna z tych wiadomości nie zawiera spotkań, notatek, transkrypcji ani nazw plików.

| Co | Co zawiera | Jak wyłączyć |
| --- | --- | --- |
| Sprawdzanie aktualizacji, raz przy każdym uruchomieniu | Zapytanie do GitHub o najnowszą wersję, z nazwą i wersją aplikacji | Ustawienia › Aktualizacje › Więcej › **Sprawdzaj aktualizacje przy uruchomieniu** |
| Sprawdzanie wersji, przy uruchomieniu, a potem co godzinę | Wersję Twojej aplikacji, wysyłaną do IndexOne, aby sprawdzić, czy jest nadal wspierana | Tym samym przełącznikiem, jeśli na tym Macu nie używano konta |
| Statystyki użycia, najwyżej raz dziennie | Losowy identyfikator instalacji, wersję aplikacji, wersję macOS, typ procesora, język i region systemu | Ustawienia › Zgłoś problem › **Wysyłaj statystyki użycia** |
| Pomocnicze modele mowy, gdy nagranie potrzebuje ich po raz pierwszy | Żądanie pobrania z Hugging Face | Ustawienia › Dźwięk i mówcy › **Pomijaj ciszę** i **Rozróżniaj głosy w nagraniu**, przed pierwszym nagraniem |

Po tym, jak na tym Macu użyto konta, sprawdzanie wersji działa nawet przy wyłączonym przełączniku. Statystyki użycia są wysyłane bez Twojego konta.

## Co opuszcza Maca tylko za Twoim wyborem

### Zgłoszenia do IndexOne

- **Raporty o błędach.** IndexOne raz pyta, czy je wysyłać. Jeśli się zgodzisz, raport zawiera typ i kod błędu, miejsce w kodzie aplikacji, wersje aplikacji i macOS, czas, rodzaj ekranu i losowy identyfikator raportu. Pomija tekst błędu, Twoje treści i konto. Zmienisz to w Ustawienia › Zgłoś problem › **Wysyłaj raporty o błędach**.
- **Opinie.** Napisane przez Ciebie zgłoszenie trafia do IndexOne razem z obrazami i danymi technicznymi, które w nim zostawisz. IndexOne sprawdza potem, czy są odpowiedzi. Zobacz [Uzyskaj pomoc](/docs/diagnostics/).

### Twoje konto

- **Logowanie** wysyła Twoje dane logowania do IndexOne albo korzysta z Apple, Google lub GitHub.
- **Osobiste i organizacje** przechowują swoje treści na serwerach IndexOne: notatki, transkrypcje i nagrania. Dotyczy to także spotkań transkrybowanych na Twoim Macu. Zaszyfrowana kopia zostaje na Macu, aby można ją było otworzyć offline.
- **Ivy w sieci** wysyła na serwery IndexOne Twoje nagrania w niezmienionej postaci i Twoje pytania. Serwery tworzą transkrypcję, notatkę i odpowiedzi z pomocą zewnętrznych dostawców AI.
- Gdy masz zalogowane konto, IndexOne regularnie łączy się ze swoimi serwerami, aby synchronizować dane, sprawdzić plan i szukać odpowiedzi na Twoje zgłoszenia.

> [!IMPORTANT]
> Treści w Osobistych i organizacjach nie są szyfrowane end-to-end. IndexOne jako operator może je czytać na swoich serwerach. Blokady na Twoim Macu tego nie zmieniają.

[Polityka prywatności](https://app.index-one.io/legal/en/privacy-policy.html) wymienia dostawców, lokalizacje serwerów i okresy przechowywania danych.

### AI poza tym Makiem

IndexOne najpierw usuwa z tekstu adresy e-mail, numery telefonów, numery kart i numery kont bankowych. Obrazy idą w niezmienionej postaci. Imiona i nazwiska zostają, chyba że na Twoim Macu działa maskowanie imion. Zobacz [Maskowanie i przetwarzanie w chmurze](/docs/redaction/).

| Co włączasz | Co jest wysyłane | Dokąd trafia |
| --- | --- | --- |
| Claude Code | Transkrypcje, pytania i fragmenty znalezione przez Ivy | Anthropic |
| Codex | Ten sam tekst | OpenAI |
| Lokalny serwer AI na innym komputerze | Ten sam tekst, nigdy obrazy | Potwierdzony przez Ciebie adres |
| **Wysyłaj obrazy z notatek do modelu AI** | Do czterech obrazów z notatek z pytaniem albo do 36 kadrów nagrania ekranu ze spotkaniem | Anthropic, przez Claude Code |
| Obrazy z importowanego wideo | Kadry tego jednego wideo; IndexOne pyta za każdym razem | Anthropic lub OpenAI |
| **Reguły, potem zapytaj model** w automatycznym odkładaniu | Twoją instrukcję, tytuły, nazwy folderów, miesiąc i rodzaj każdego elementu, do trzech etykiet (osoby, tematy, tagi) i pierwszy wiersz notatki bez tytułu | AI, z którego korzystasz |

Claude Code i Codex pozostają wyłączone, dopóki nie zezwolisz na przetwarzanie w chmurze. Aby je zatrzymać, wybierz **Wyłącz** w sekcji **Przetwarzanie w chmurze** w Ustawienia › Przetwarzanie. Lokalny serwer AI na tym Macu niczego nie wysyła na zewnątrz.

### Usługi i inne aplikacje

- **Połączenia z usługami** są wyłączone, dopóki nie zgodzisz się na każde z nich. Wyszukiwarka Brave, Jira, Slack i Notion dostają zapytanie z usuniętymi tymi samymi danymi. Z ClickUp IndexOne odczytuje ostatnio zaktualizowane zadania i nie wysyła zapytania.
- **Dodane przez Ciebie serwery MCP** dostają zapytania Ivy po Twojej zgodzie.
- **Moi agenci** pozwala aplikacjom AI na tym Macu czytać Twoje notatki. Połączenie zostaje na Macu, ale aplikacja, która czyta notatkę, może ją wysłać do swojego dostawcy. Zobacz [Połącz aplikacje AI przez MCP](/docs/mcp/).
- **Wtyczki i umiejętności Ivy** z katalogu online są wczytywane przez Twoje konto.
- **Modele mowy, Ivy i wyszukiwania** są pobierane z Hugging Face na Twoje polecenie.

## Sprawdź, co trafiło do AI

1. Przełącz się na **Na tym Macu**.
2. Otwórz Ustawienia › Wywołania modeli.
3. Wybierz ostatnie 7, 30 lub 90 dni.
4. W sekcji **Ostatnie wywołania** wybierz **Szczegóły**, aby zobaczyć cel, model, czas i liczbę usuniętych danych.

Lista zapisuje wywołania, nie zawarty w nich tekst.
