---
title: Kopie zapasowe i Health Check
description: Zrób kopię wszystkiego z tego Maca jako zwykły Markdown, przywróć ją w IndexOne na tym lub nowym Macu i sprawdź, czy wszystko w IndexOne działa.
keywords: kopia zapasowa, kopie zapasowe, backup, przywracanie, restorable in indexone, markdown, front matter, index-one.backup, nowy mac, health check, uprawnienia, modele, szyfrowana baza danych
---

Settings › Backups przechowuje pełną, czytelną kopię Twoich danych w postaci zwykłych plików Markdown. Settings › Health Check pokazuje jednym rzutem oka, czy wszystko, czego potrzebuje IndexOne, działa.

## Zrób kopię wszystkiego

Wybierz **Create backup** w Settings › Backups i wskaż folder. IndexOne zapisze w nim folder `index-one.backup`. Każda kopia trafia do nowego folderu z datą, więc wcześniejsze kopie nigdy nie są nadpisywane.

Kopia zawiera:

- **Meetings**: każdą notatkę ze spotkania i jej pełną transkrypcję.
- **Notes**: Twoje notatki i dokumenty w ich strukturze folderów.
- **Images**: każdy obraz, z odnośnikiem w notatkach, które go używają.

Wszystko jest zapisane jako zwykłe pliki `.md`, z nagłówkiem YAML front matter notatki i łączami `[[wikilinks]]` między notatkami, więc otworzysz je w dowolnej aplikacji obsługującej Markdown.

Kosz, zadania i elementy udostępnione Tobie nie są uwzględniane. Zablokowane foldery są zawsze pomijane, nawet jeśli odblokowałeś je na czas bieżącej sesji.

IndexOne pokazuje postęp, a potem liczbę plików i miejsce zapisu, wraz z przyciskiem **Show in Finder**. Lista **Your backups** pokazuje Twoje wcześniejsze kopie.

### Restorable in IndexOne

Zostaw włączoną opcję **Restorable in IndexOne**, aby kopię można było przywrócić. Dodaje ona plik `index-one-backup.json`, który zapisuje Twoje przestrzenie (Spaces), projekty, foldery, notatki i spotkania wraz z transkrypcjami. Bez niej kopia zawiera tylko pliki `.md`: czytelne w każdej aplikacji, ale po ich zaimportowaniu wrócą same notatki, bez struktury przestrzeni roboczych i bez spotkań.

## Przywróć kopię

Otwórz Settings › Imports i wybierz **Restore an IndexOne backup**. Wskaż folder `index-one.backup` (użyta zostanie najnowsza kopia w środku) albo jeden folder z datą. Zanim cokolwiek zostanie zapisane, zobaczysz, co się stanie.

- Kopia zrobiona z włączoną opcją **Restorable in IndexOne** odtwarza dokładnie Twoje przestrzenie, projekty, foldery i spotkania, a każda transkrypcja wraca na swoje miejsce. Foldery o tej samej nazwie, które już tu są, zostaną użyte ponownie, więc nic się nie zdubluje.
- Każda inna kopia wraca do nowego folderu **Restored from backup**: notatki trafiają do folderów swoich przestrzeni roboczych, notatki ze spotkań i transkrypcje do folderu **Meetings**, a obrazy zostają ponownie dołączone. Nic, co już masz, nie jest nadpisywane.

Inne źródła importu opisuje strona [Import i eksport](/docs/imports-and-export/).

### Przenosiny na nowego Maca

Twoja biblioteka jest szyfrowana kluczem przechowywanym na Macu. Aby przenieść się na nowego Maca, zrób kopię na starym z włączoną opcją **Restorable in IndexOne**, a potem przywróć ją na nowym w Settings › Imports. Zachowaj bibliotekę ze starego Maca, dopóki nie sprawdzisz nowej.

Jeśli IndexOne znajdzie zaszyfrowaną bibliotekę, której klucza nie może odczytać, nie tworzy nowego klucza, dzięki czemu żadne spotkanie nie stanie się nieczytelne, i objaśnia te kroki.

## Health Check

Settings › Health Check uruchamia się po otwarciu i ponownie po wybraniu **Run again**. Podsumowanie na górze mówi, czy wszystko ważne jest połączone, czy coś wymaga Twojej uwagi, czy coś ważnego nie działa. Kontrole są pogrupowane jako **Needs attention**, **Working** i **Optional**.

Sprawdza:

- zaszyfrowaną bazę danych i jej spójność
- klucze silnika Ivy
- dostawcę AI do notatek
- połączenie dla innych aplikacji ([lokalny serwer MCP](/docs/mcp/))
- logowanie do konta
- dostęp do mikrofonu, nagrywanie ekranu i dźwięku systemu oraz dostęp do kalendarza
- model zamiany mowy na tekst, model Ivy działający na urządzeniu, model wyszukiwania semantycznego i model maskowania imion i nazwisk

Zainstalowane wtyczki mogą dodawać własne kontrole; wtyczka Screen recording sprawdza swoje uprawnienie.

Większość wierszy proponuje naprawę. Brakujące uprawnienie ma przycisk **Allow** lub **Open System Settings**, a brakujący model lub ustawienie ma przycisk otwierający właściwą sekcję Settings. Jeśli kontrola bazy danych wykryje problem, poprosi o zrobienie kopii zapasowej, zanim cokolwiek się zmieni.
