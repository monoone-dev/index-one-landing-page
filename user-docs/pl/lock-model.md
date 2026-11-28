---
title: Model blokad
description: Jak IndexOne szyfruje Twoją bibliotekę, jak zablokowany folder dodaje drugi klucz, co pokazuje zablokowany element i co pozostaje ukryte do odblokowania.
keywords: model blokad, szyfrowanie, zablokowany folder, chroniony, pęk kluczy, touch id, sqlcipher, aes-256-gcm, udostępnianie ekranu, ukryte
---

Wszystko w On this Mac jest szyfrowane w spoczynku. Zablokowana przestrzeń Workspace, folder, notatka lub spotkanie dodaje drugą warstwę z własnym kluczem, który zwalnia tylko Touch ID lub hasło do Maca. Ta strona wyjaśnia obie warstwy i to, co nadal widać w zablokowanym elemencie.

![Pasek boczny z zablokowaną przestrzenią Workspace o nazwie Personal, pokazującą tylko nazwę i przycisk Unlock](shot:spaces-locked "Zablokowana przestrzeń Workspace pokazuje swoją nazwę i nic więcej")

## Dwie warstwy szyfrowania

**Biblioteka.** IndexOne przechowuje Twoją bibliotekę w bazie danych zaszyfrowanej przez SQLCipher. Jej klucz jest zapisany w Pęku kluczy Twojego Maca i odczytywany przy starcie IndexOne, bez pytania o Touch ID.

**Zablokowane elementy.** Gdy chronisz przestrzeń Workspace, folder, notatkę lub spotkanie, jego zawartość jest szyfrowana jeszcze raz algorytmem AES-256-GCM, kluczem przypisanym do tego folderu lub elementu. Ten klucz jest z kolei chroniony kluczem w Twoim Pęku kluczy, który zwalnia tylko Touch ID lub hasło do Maca. Jak chronić i odblokowywać elementy, opisuje [Blokada aplikacji i Touch ID](/docs/app-lock/).

Każdy zaszyfrowany fragment jest powiązany z folderem i spotkaniem, do którego należy, więc nie da się go podmienić w innym miejscu i tam odczytać.

## Co jest szyfrowane w zablokowanym elemencie

- Notatki i ich tekst.
- Transkrypcje i osie czasu spotkań.
- Nagrany dźwięk.
- Wideo z ekranu, wraz z osią czasu tytułów okien, jeśli nagrywasz ekran.
- Pliki i obrazy dołączone do notatek.

Zanim IndexOne usunie czytelną kopię, odszyfrowuje to, co przed chwilą zapisał, i sprawdza, czy się zgadza. Jeśli Mac zawiesi się w trakcie blokowania, Twoja zawartość nie przepada.

## Co pokazuje zablokowany element

- Zablokowana przestrzeń Workspace lub folder pokazuje na pasku bocznym swoją nazwę i nic więcej. Otwarcie go informuje, że jest zablokowany, i oferuje **Unlock**.
- Zablokowana notatka lub spotkanie jest wyświetlane jako **Protected** zamiast tytułu, a otwarta karta też ukrywa swój tytuł.
- Tagi spotkań w zablokowanym folderze pozostają ukryte, dopóki go nie odblokujesz.
- Kosz podaje, ile jego elementów należy do zablokowanego folderu, ale nie mówi, co to za elementy.

## Co pozostaje ukryte do odblokowania

Dopóki element jest zablokowany, jego zawartość jest pomijana w:

- wyszukiwaniu i Ask;
- Ivy;
- grafie oraz osobach i tematach, które znajduje IndexOne;
- aplikacjach AI podłączonych przez lokalny serwer MCP;
- kopiach zapasowych. Zablokowane foldery są zawsze pomijane w kopii zapasowej, nawet gdy są odblokowane na czas tej sesji.

IndexOne nie zapisuje notatek do zablokowanego folderu. Nagranie, którego folder jest zablokowany, czeka z przetworzeniem, aż go odblokujesz.

## Odblokowanie obowiązuje na czas sesji

Odblokowanie odszyfrowuje element tylko na czas tej sesji. Blokuje się on ponownie, gdy zablokujesz go ręcznie, po wybranym przez Ciebie czasie bezczynności, gdy aplikacja się blokuje oraz gdy zamkniesz okno lub zakończysz IndexOne. Zablokowanie usuwa czytelne kopie. Zaszyfrowana zawartość pod spodem się nie zmienia.

Gdy IndexOne wykryje, że rozpoczęło się udostępnianie ekranu, ponownie blokuje każdy odblokowany folder i element, aby udostępniony ekran ich nie pokazywał.

## Jeśli klucz zostanie utracony

Jeśli klucza zablokowanego folderu nie da się odczytać, folder oferuje **Can't unlock? Reset this folder…**. Reset trwale usuwa zablokowane notatki, transkrypcje i dźwięk folderu, a IndexOne wykona go tylko wtedy, gdy klucza naprawdę nie da się odzyskać.

Gdy przechodzisz na nowego Maca, klucz biblioteki nie jest przenoszony. Na poprzednim Macu zrób kopię zapasową z włączoną opcją **Restorable in IndexOne** w Settings › Backups, a potem przywróć ją na nowym w Settings › Imports. Zobacz [Kopie zapasowe](/docs/backups/).

## Gdzie obowiązuje model blokad

Blokady i ochrona dotyczą On this Mac. Przestrzenie Personal i organizacji są przechowywane na Twoim koncie IndexOne i tam ustawia się, kto może je otworzyć. Ich kopia na tym Macu jest zaszyfrowana. Zobacz [Co opuszcza Twojego Maca](/docs/data-flow/).
