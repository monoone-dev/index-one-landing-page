---
title: Instalacja i aktualizacje
description: Pobierz i zweryfikuj plik DMG IndexOne, zainstaluj go, aktualizuj w aplikacji i przenieś bibliotekę na nowego Maca, niczego nie tracąc.
keywords: instalacja, pobieranie, dmg, sha256, suma kontrolna, aktualizacja, aktualizacja oprogramowania, intel, apple silicon, nowy mac, migracja, przywracanie, murmur
---

IndexOne jest dostępny jako podpisany plik DMG i od wersji 3.8 aktualizuje się sam z poziomu aplikacji. Ta strona opisuje pierwszą instalację, aktualizacje i przenosiny na nowego Maca.

## Pobieranie

Pobierz najnowszy plik DMG oraz `SHA256SUMS.txt` z [najnowszego wydania](https://github.com/monoone-dev/index-one-landing-page/releases/latest). Plik DMG jest podpisany i poświadczony (notarized) przez Apple.

IndexOne 3.31 działa na komputerach Mac z Apple Silicon (M1 lub nowszy) i systemem macOS 13.4 lub nowszym.

### Zweryfikuj pobrany plik

Umieść plik DMG i `SHA256SUMS.txt` w tym samym folderze, otwórz w nim Terminal i uruchom:

```
shasum -a 256 -c SHA256SUMS.txt
```

Wiersz dla pliku DMG musi kończyć się słowem `OK`. Jeśli tak nie jest, usuń plik i pobierz go ponownie.

## Instalacja

1. Otwórz plik DMG. Otworzy się jako okno instalatora.
2. Przeciągnij IndexOne na Applications.
3. Otwórz IndexOne z folderu Applications.

Pierwsze uruchomienie pokazuje krótką konfigurację. Wybierasz w niej model mowy i AI dla On this Mac, a także możesz włączyć modele Ivy działające na urządzeniu. Przeprowadzi Cię przez nią strona [Twoje pierwsze nagranie](/docs/first-recording/).

## Aktualizacje

Od wersji 3.8 IndexOne aktualizuje się w aplikacji. Nie musisz już pobierać każdego wydania ręcznie.

- **Settings › About › Software update** zawiera przycisk **Check for updates**. Gdy jest nowa wersja, aplikacja o tym informuje i podaje łącze do notatek o wydaniu.
- **Download** pobiera aktualizację i sprawdza jej podpis. Gdy pojawi się komunikat „Signature verified. Ready to install.”, wybierz **Install update**.
- Gdy aktualizacja zostanie zainstalowana, wybierz **Restart now** albo uruchom ponownie później.

IndexOne informuje też, gdy aktualizacja jest zalecana lub wymagana.

Najpierw zakończ nagrywanie lub przetwarzanie. IndexOne nie instaluje ani nie restartuje się, gdy któreś z nich trwa.

IndexOne raz przy uruchomieniu pyta też GitHub, czy jest nowsza wersja. Zapytanie nie wysyła notatek, spotkań ani niczego, co napisałeś, ale zawiera nazwę aplikacji i używaną wersję. Wyłączysz to opcją **Check for updates on launch** w Settings › Privacy & Security. **Check for updates** w Settings › About działa tak czy inaczej.

> [!NOTE]
> Jeśli używasz wersji starszej niż 3.8, pobierz bieżący plik DMG ręcznie, ten jeden raz. Kolejne wersje będą przychodzić w aplikacji.

### Komputery Mac z procesorem Intel

Od wersji 3.19 IndexOne działa tylko na Apple Silicon (M1 lub nowszy). Komputery Mac z procesorem Intel nie są już obsługiwane. Wersja 3.18.0 była ostatnim wydaniem, które działało na Intelach, a aktualizacja w aplikacji oferuje nowe wersje tylko na obsługiwanym Macu.

### Aktualizacja z Murmur

Przed wersją 3.0 IndexOne nazywał się Murmur. Jeśli nadal masz Murmur.app, IndexOne instaluje się obok niego i otwiera tę samą bibliotekę: notatki, nagrania, foldery, ustawienia i klucze w Keychain zostają tam, gdzie były. Obie aplikacje nie mogą działać jednocześnie. Gdy IndexOne się uruchomi, możesz usunąć Murmur.app.

Starsza biblioteka może też wymagać jednorazowej **Ivy engine migration**. IndexOne pokazuje komunikat, gdy jest ona potrzebna, a migracja jest również dostępna w Settings › About.

## Przenosiny na nowego Maca

To, co się przenosi, zależy od tego, gdzie jest Twoja praca.

- **Personal i organizacje** znajdują się na Twoim koncie IndexOne. Zaloguj się na nowym Macu, a otworzą się tam, z nową kopią na tym Macu.
- **On this Mac** istnieje tylko na Twoim poprzednim Macu. Przenieś je za pomocą kopii zapasowej z możliwością przywrócenia.

Aby przenieść On this Mac:

1. Na poprzednim Macu otwórz Settings › Backups i utwórz kopię z włączoną opcją **Restorable in IndexOne**.
2. Skopiuj folder `index-one.backup` na nowego Maca.
3. Na nowym Macu otwórz Settings › Imports › IndexOne backup i wybierz ten folder. Kopia z możliwością przywrócenia odtwarza Twoje przestrzenie, projekty, foldery, notatki i spotkania takimi, jakie były.
4. Zachowaj bibliotekę z poprzedniego Maca, dopóki nie sprawdzisz, że wszystko dotarło.

> [!WARNING]
> Kopia zapasowa pomija zablokowane foldery, Trash, zadania i elementy udostępnione Tobie. Jeśli chcesz, aby folder został przeniesiony, zdejmij jego blokadę przed zrobieniem kopii. Zobacz [Kopie zapasowe](/docs/backups/).

Jeśli IndexOne znajdzie zaszyfrowaną bibliotekę, której klucza nie może odczytać, co zwykle zdarza się po skopiowaniu biblioteki na nowego Maca, odmawia utworzenia nowego klucza, dzięki czemu żadne spotkanie nie stanie się nieczytelne. Zamiast tego przywróć dane z kopii zapasowej, jak opisano wyżej.
