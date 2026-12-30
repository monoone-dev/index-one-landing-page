---
title: Instalacja i aktualizacja IndexOne
description: Zainstaluj IndexOne na Macu, sprawdź pobrany plik, aktualizuj aplikację i przenieś notatki oraz spotkania ze starego Maca na nowy.
keywords: instalacja, pobieranie, dmg, suma kontrolna, aktualizacja, sprawdź wersję, ponowne uruchomienie, wymagana aktualizacja, nowy mac, kopia zapasowa, apple silicon
---

Na tej stronie dowiesz się, jak zainstalować IndexOne, aktualizować go i przenieść swoją pracę na nowego Maca. Potrzebujesz Maca z układem Apple (M1 lub nowszym) i macOS 13.4 lub nowszym. Nie ma wersji na komputery Mac z procesorem Intel.

## Instalacja

1. Pobierz plik `.dmg` z [najnowszego wydania](https://github.com/monoone-dev/index-one-landing-page/releases/latest).
2. Otwórz plik i przeciągnij IndexOne do folderu **Aplikacje**.
3. Otwórz IndexOne z folderu Aplikacje.
4. Przejdź konfigurację. Zobacz [Pierwsze nagranie](/docs/first-recording/).

### Sprawdź pobrany plik

Ten krok jest opcjonalny. Każde wydanie zawiera plik `SHA256SUMS.txt`. Zapisz go w tym samym folderze co plik `.dmg`, otwórz Terminal w tym folderze i uruchom:

```bash
shasum -a 256 --ignore-missing -c SHA256SUMS.txt
```

Wiersz dotyczący pliku `.dmg` powinien kończyć się słowem `OK`. Jeśli tak nie jest, usuń plik i pobierz go ponownie.

## Aktualizacja

1. Otwórz Ustawienia › Aktualizacje.
2. Wybierz **Sprawdź wersję**.
3. Jeśli jest nowsza wersja, wybierz **Pobierz**. IndexOne sprawdzi podpis pliku.
4. Wybierz **Zainstaluj aktualizację**.
5. W dogodnej chwili wybierz **Uruchom ponownie**.

Najpierw zakończ trwające nagranie lub przetwarzanie. IndexOne nie instaluje aktualizacji ani nie uruchamia się ponownie, gdy któreś z nich trwa. Co się zmieniło, sprawdzisz przyciskiem **Co nowego?** na tej samej stronie.

### Sprawdzanie przy uruchomieniu

Przejdź do Ustawienia › Aktualizacje › **Więcej** i użyj przełącznika **Sprawdzaj aktualizacje przy uruchomieniu**. Gdy jest włączony, IndexOne przy każdym uruchomieniu raz pyta GitHub, czy jest nowa wersja. Zapytanie identyfikuje aplikację i jej wersję. Nie zawiera żadnych Twoich treści.

### Gdy IndexOne prosi o aktualizację

Czasem pasek u góry informuje, że dostępna jest nowa wersja. Wybierz **Aktualizuj i uruchom ponownie**, aby zrobić wszystko w jednym kroku.

Jeśli Twoja wersja przestała działać z IndexOne, zobaczysz komunikat **Zaktualizuj IndexOne, aby kontynuować**. Tam także wybierz **Aktualizuj i uruchom ponownie**. Twoje notatki zostają na Macu. Trwające nagranie nie jest przerywane: komunikat czeka, aż je zakończysz.

Jeśli aktualizacja się nie powiedzie, pobierz najnowszą wersję i zainstaluj ją na starej.

## Przenosiny na nowego Maca

To, nad czym pracujesz w Osobistych i organizacjach, jest na Twoim koncie. Zaloguj się na nowym Macu, aby to zobaczyć. To, co masz w miejscu **Na tym Macu**, skopiuj i przywróć.

Na starym Macu:

1. Otwórz Ustawienia › Kopie i eksport.
2. Wybierz folder, który możesz przenieść na nowego Maca, na przykład na dysku zewnętrznym.
3. Ustaw format **Markdown + struktura**. Z innych formatów nie da się odtworzyć folderów.
4. Wybierz **Zapisz kopię**.

Na nowym Macu:

1. Zainstaluj IndexOne i przejdź konfigurację.
2. Otwórz Ustawienia › Import danych i wybierz **Kopia zapasowa IndexOne**.
3. Wybierz **Wybierz i skanuj** i wskaż folder z kopią.
4. Sprawdź podsumowanie, a potem rozpocznij przywracanie.

> [!WARNING]
> Kopia nie obejmuje nagrań dźwięku i ekranu, zadań, kosza ani chronionych folderów. Zanim ją zrobisz, wyeksportuj nagrania, które chcesz zachować, i usuń ochronę z folderów, które chcesz zabrać. Sprawdź nowego Maca, zanim wymażesz stary.

Więcej o kopiach i formatach: [Kopie zapasowe](/docs/backups/).

## Ponowna konfiguracja

Aby jeszcze raz przejść konfigurację z pierwszego uruchomienia, otwórz Ustawienia › Aktualizacje › **Więcej** i wybierz **Uruchom konfigurację ponownie**.
