---
title: Blokada aplikacji i Touch ID
description: Zablokuj IndexOne za pomocą Touch ID lub hasła do Maca, wybierz moment blokady i chroń pojedyncze foldery, notatki lub spotkania.
keywords: blokada aplikacji, app lock, touch id, hasło do maca, blokuj po, udostępnianie ekranu, ochrona, zablokuj wszystko, odblokowanie, nieaktywność
---

IndexOne może prosić o Touch ID lub hasło do Maca przed otwarciem. Blokuje się też sam, gdy odchodzisz od komputera albo udostępniasz ekran. Możesz też chronić pojedynczą przestrzeń roboczą (Workspace), folder, notatkę lub spotkanie, aby ich zawartość pozostała zaszyfrowana do chwili odblokowania.

![Strona ustawień Privacy & Security z sekcją App lock na górze](shot:settings-privacy "Settings › Privacy & Security")

## Zablokuj całą aplikację

Otwórz Settings › Privacy & Security › App lock.

- **Require Touch ID or your Mac password to open IndexOne** włącza blokadę. Zanim IndexOne zapisze to ustawienie, poprosi o Touch ID lub hasło, więc nie zablokujesz sobie dostępu do aplikacji, której nie możesz otworzyć.
- **Lock after** określa, kiedy aplikacja się blokuje: **Immediately** albo po **1 minute**, **5 minutes** (domyślnie), **15 minutes** lub **1 hour** bez aktywności. **Immediately** blokuje aplikację od razu, gdy przełączysz się do innej aplikacji lub ukryjesz okno.
- **Lock when screen sharing starts** blokuje IndexOne, gdy wykryje Zoom, Teams, Meet, Webex, Slack lub inną aplikację do udostępniania ekranu. Ta opcja jest domyślnie włączona.
- **Lock now** pojawia się po włączeniu blokady i natychmiast blokuje aplikację.

Wyłączenie blokady, wybranie dłuższego opóźnienia lub wyłączenie opcji **Lock when screen sharing starts** również wymaga Touch ID lub hasła.

Przy włączonej blokadzie IndexOne uruchamia się zablokowany. Zablokowana aplikacja pokazuje tylko napis „IndexOne is locked”. Wybierz **Unlock**, a potem użyj Touch ID lub hasła do Maca.

Zablokowanie aplikacji blokuje też wszystkie chronione foldery, notatki i spotkania, które były odblokowane.

> [!NOTE]
> Nagrywanie i połączone aplikacje działają dalej, gdy IndexOne jest zablokowany. Aplikacja AI połączona przez lokalny serwer MCP nadal może czytać przestrzenie robocze, na które jej pozwoliłeś. Aby coś ukryć przed połączonymi aplikacjami, zabezpiecz to (opis poniżej) albo wyłącz jego przestrzeń w ustawieniach MCP. Zobacz [MCP](/docs/mcp/).

## Chroń przestrzeń roboczą, folder, notatkę lub spotkanie

W On this Mac możesz chronić pojedynczy element:

- przestrzeń roboczą lub folder: wybierz **Protect…** w jego menu na pasku bocznym;
- notatkę lub spotkanie: wybierz **Protect…** w jego menu.

Otworzy się panel boczny **Protect**. Włącz **Require Touch ID or your Mac password**. Element, albo wszystko w przestrzeni roboczej lub folderze, zostanie wtedy zaszyfrowane i ukryte przed wyszukiwaniem, Ivy i połączonymi aplikacjami do czasu odblokowania.

**Lock again after inactivity** określa, jak długo odblokowany element pozostaje otwarty bez aktywności: **Never**, **1 minute**, **5 minutes**, **15 minutes** lub **1 hour**. **Lock now** blokuje go od razu.

Kilka zasad:

- Notatka należąca do spotkania jest chroniona przez to spotkanie.
- Notatka lub spotkanie w zablokowanym folderze jest już chronione blokadą tego folderu.
- Aby zdjąć ochronę, otwórz **Protection…** i wyłącz przełącznik. IndexOne poprosi o potwierdzenie oraz o Touch ID lub hasło. Wszystko zostanie odszyfrowane i znów będzie widoczne.
- Chronionego elementu nie można usunąć ani przenieść, dopóki nie zdejmiesz ochrony.

Ochrona jest dostępna w On this Mac. Przestrzenie osobiste i organizacji znajdują się na Twoim koncie IndexOne i korzystają z reguł dostępu tego konta. Zobacz [Organizacje](/docs/organizations/).

## Odblokuj i zablokuj ponownie

Zaznacz zablokowany element i wybierz **Unlock**, a potem użyj Touch ID lub hasła do Maca. Element pozostaje odblokowany tylko przez bieżącą sesję.

Pasek boczny pokazuje, ile chronionych elementów jest odblokowanych, wraz z przyciskiem **Lock all**. Zablokowanie folderu blokuje też wszystko, co jest w środku.

Odblokowane foldery i elementy blokują się też same, gdy IndexOne wykryje rozpoczęcie udostępniania ekranu, nawet jeśli App lock jest wyłączony.

## To nie to samo co blokada notatki

Blokada w edytorze, która ustawia notatkę tylko do odczytu, to coś innego. Niczego nie szyfruje. Aby zaszyfrować notatkę, zabezpiecz ją w opisany wyżej sposób.

Jak działa ochrona od środka, przeczytasz w [Modelu blokad](/docs/lock-model/).
