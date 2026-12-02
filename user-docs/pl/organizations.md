---
title: Organizacje i Personal
description: Zaloguj się, aby używać Personal i organizacji: utwórz organizację lub dołącz, zapraszaj osoby, nagrywaj do przestrzeni i pracuj offline.
keywords: organizacje, personal, konto, logowanie, zaproszenie, role, przestrzenie, foldery, nagrywanie do organizacji, wysyłanie, jeszcze nie wysłano, offline, kopia konfliktu, przetwarzanie ai, współdzielone notatki
---

Personal i organizacje to miejsca, które żyją na Twoim koncie IndexOne. Personal jest tylko dla Ciebie, a organizacja jest współdzielona z zespołem. Są to te same miejsca, które widzisz w IndexOne w sieci, i oba otwierają się na Twoim Macu na tych samych ekranach co On this Mac.


O planach chmurowych i limitach przeczytasz w [Plany i rozliczenia](/docs/plans-and-billing/). Standardowa zawartość w chmurze jest przechowywana i przetwarzana na serwerach, które operator może odczytać, bez szyfrowania end-to-end. Lokalne blokady na Macu tego nie zmieniają. Maskowanie wzorców nie jest pełną anonimizacją.

## Logowanie

On this Mac nie wymaga konta. Aby korzystać z Personal i organizacji, zaloguj się na konto IndexOne w Settings › Account albo wybierz **Sign in to open your workspaces** w przełączniku przestrzeni. Konto może założyć każdy, używając adresu e-mail.

Po zalogowaniu Settings › Account pokazuje konto z przyciskiem **Sign out**. Twoje notatki w On this Mac zostają na tym Macu po wylogowaniu.

## Personal i organizacje

Po zalogowaniu przełącznik przestrzeni wymienia **On this Mac**, **Personal** i każdą organizację, do której należysz.

- **Personal** („Just you”) to osobista przestrzeń Twojego konta. Widzisz ją tylko Ty.
- **Organizacja** zawiera **przestrzenie**. Każda przestrzeń jest otwarta dla wszystkich w organizacji albo tylko dla osób, które dodasz. Członkowie widzą przestrzenie, które mogą otworzyć, te same co w sieci.

Zawartość w Personal i w organizacjach jest przechowywana na Twoim koncie IndexOne, a na Macu jest zaszyfrowana kopia. To, kto tworzy tam transkrypcje, notatki i odpowiedzi, to osobny wybór. Zobacz niżej [Przetwarzanie AI](#ai-processing).

## Tworzenie organizacji i dołączanie do niej

Otwórz przełącznik przestrzeni:

- **New organization** tworzy organizację firmową. Twoja przestrzeń Personal pozostaje osobna.
- **Join organization** przyjmuje zaproszenie wysłane na adres, którym się zalogowałeś. Wklej e-mail z zaproszeniem albo wpisz identyfikator organizacji i identyfikator zaproszenia.

## Członkowie, role i zaproszenia

Właściciele i administratorzy zapraszają osoby w Settings › Organization › **Members**: wpisz e-mail, wybierz rolę, a w **Space access** przestrzenie, które osoba może otworzyć, a potem **Send invitation**.

| Rola | Co oznacza |
| --- | --- |
| Owner | Zarządza organizacją, jej osobami i jej właścicielami. |
| Admin | Zarządza osobami i przestrzeniami. |
| Member | Widzi każdą przestrzeń otwartą dla organizacji. |
| Guest | Widzi tylko przestrzenie, które wskażesz. Gość potrzebuje co najmniej jednej przestrzeni. |

Właściciele mogą nadać każdą rolę, a administratorzy mogą zapraszać członków i gości. W przestrzeni osoba jest **Viewer**, **Editor** lub **Owner**. Role w organizacji nie omijają przestrzeni przeznaczonej tylko dla dodanych osób. Gdy ktoś odchodzi, organizacja zachowuje każdą przestrzeń i notatkę.

## Przestrzenie i foldery

Przestrzenie organizacji pojawiają się w drzewie na pasku bocznym. Od wersji 3.18 przestrzeń może zawierać foldery, także foldery w folderach, jak foldery na tym Macu:

- Twórz, zmieniaj nazwy, przenoś i usuwaj foldery z drzewa przestrzeni.
- Utwórz notatkę od razu w folderze albo przenieś notatkę do innego folderu w tej samej przestrzeni.
- Jeśli możesz tylko przeglądać przestrzeń, widzisz jej foldery, ale nie możesz ich zmieniać.

Właściciele i administratorzy tworzą przestrzenie przyciskiem **+** obok drzewa na pasku bocznym albo w Settings › Organization › **Spaces & access**. Tam **Who sees it** ustawia, czy przestrzeń jest otwarta dla wszystkich w organizacji, czy tylko dla dodanych osób.

Organizacja ma notatki, spotkania, nagrywanie, Ask Ivy, zadania, wyszukiwanie i Kosz. Nie ma projektów, przypomnień, strony Ivy, analityki, grafu, osób ani kolejki przetwarzania. Te pozycje zostają w menu Browse i mówią o tym. Nowa notatka w organizacji jest tworzona właśnie tam.

## Nagrywanie do organizacji

Na ekranie nagrywania wiersz **Saves to** wybiera miejsce docelowe: On this Mac, Personal albo przestrzeń w jednej z Twoich organizacji. Menu wymienia każdą organizację z jednym wierszem na przestrzeń. Organizacja bez przestrzeni, do której możesz nagrywać, jest wyszarzona i podaje powód.

To, gdzie powstają transkrypcja i notatka, zależy od wyboru AI dla tego miejsca w Settings › AI Models, a plakietka przetwarzania w wierszu Saves to to pokazuje:

- **Ivy on this Mac**: nagranie, transkrypcja i notatka powstają na Twoim Macu. Potem nagranie, jego transkrypcja i notatka są wysyłane do przestrzeni. Zewnętrzne AI nie bierze w tym udziału.
- **Ivy on the web**: nagranie trafia do przestrzeni, a serwery IndexOne tworzą transkrypcję, notatkę i odpowiedzi.
- **Claude Code** lub **Codex**: transkrypcja powstaje na Twoim Macu, a zanonimizowany tekst trafia do tego narzędzia, które pisze notatkę.

### Wysyłanie i znaczenie statusów

Nagranie zapisane w Personal lub w organizacji pojawia się w jej przestrzeni od razu: gdy jest nagrywane, gdy Twój Mac je przetwarza i gdy jest wysyłane. Możesz je otworzyć, zanim dotrze. Notatka, transkrypcja i dźwięk pochodzą z Twojego Maca, dopóki przestrzeń ich nie ma. Nigdy nie jest wymienione dwa razy.

Każde nagranie ma jeden status:

- **Sending…**: IndexOne je wysyła. Nic nie musisz robić.
- **Not sent yet**: czeka na Ciebie. Spotkanie i jego strona podają powód, a **Send now** pojawia się, gdy ponowne wysłanie może pomóc.

Większość nagrań jest wysyłana ponownie sama, gdy problem zniknie, na przykład gdy wrócisz online, zalogujesz się ponownie lub odblokujesz aplikację. Gdy Twoja pamięć jest pełna, zwolnij miejsce, a nagranie zostanie wysłane. Przełącznik pokazuje liczbę przy organizacji, która ma nagrania czekające na Ciebie.

Gdy nagranie dotrze na miejsce, kopia na Twoim Macu jest usuwana. Poza kopią w przestrzeni nic nie zostaje na Twoim Macu.

Aby zabrać nagranie z organizacji, wybierz **Move to On this Mac** w menu spotkania. Zostaje ono wtedy tylko na tym Macu. Nagranie, którego nie możesz otworzyć w jego organizacji, na przykład po wylogowaniu, zostaje w On this Mac razem ze swoim statusem, więc nigdy nie znika.

## Praca offline

Personal i każda organizacja, do której należysz, mają zaszyfrowaną kopię na Twoim Macu, więc otwierają się bez połączenia z siecią. Przełącznik mówi, jak świeża jest kopia: „Up to date”, „Syncing…” albo „Offline, showing your copy from” z podaną godziną.

- Zmiany wprowadzone offline czekają w kolejce, a przełącznik pokazuje, ile zmian oczekuje. Są wysyłane, gdy wrócisz online.
- Jeśli w międzyczasie ktoś zmienił tę samą notatkę, zachowane są obie wersje: ich w notatce, Twoja w notatce oznaczonej „(conflict copy)” obok niej.
- Jeśli zmian nie da się wysłać w ogóle, IndexOne zachowuje je w On this Mac, po jednej notatce na miejsce, i mówi Ci, gdzie.

Nagrania, które odtwarzasz, zostają na Twoim Macu. Aby wszystkie nagrania danego miejsca były dostępne offline, włącz **Keep recordings on this Mac** w Settings › AI Models, gdy to miejsce jest wybrane.

## Przetwarzanie AI

Każde miejsce ma jedno ustawienie AI w Settings › AI Models, w sekcji **AI in this workspace**. Dla Personal i organizacji dostępne są Ivy on this Mac, Ivy on the web, Claude Code i Codex (oraz Local AI server, jeśli go skonfigurujesz). Jest używane do transkrypcji, notatek, Ask i innych funkcji AI w tym miejscu. Zobacz [Modele AI](/docs/ai-models/).

Organizacja ma też **AI processing for this organization**, jedno ustawienie dla każdej przestrzeni, także nowych. Właściciele i administratorzy zmieniają je w Settings › Organization › General. Gdy jest wyłączone, nic z organizacji nie jest przetwarzane na serwerach IndexOne: nagranie zapisane tam z Ivy on the web nie dostaje transkrypcji ani notatki, a plakietka pokazuje **Server processing is off**. Nagrania przetwarzane na Macu nadal działają.

## Ustawienia organizacji

Gdy wybrana jest organizacja, Settings › **Organization** (albo **Settings** i **People** w przełączniku przestrzeni) otwiera jej ustawienia. Karty:

| Karta | Co zawiera |
| --- | --- |
| General | Nazwa organizacji (zmieniają ją właściciele i administratorzy), AI processing oraz **Refresh access** |
| Members | Zaproszenia, członkowie i ich role |
| Spaces & access | Przestrzenie i to, kto może otworzyć każdą z nich |
| Storage | Ile pamięci zajmuje organizacja. Właściciele i administratorzy widzą też, kto co przesłał |

Każda wtyczka zainstalowana w organizacji dodaje własną kartę. Zobacz [Wtyczki](/docs/plugins/).

Użyj **Refresh access**, gdy ktoś zmieni to, co możesz widzieć.

> [!NOTE]
> Aplikacje AI podłączone przez lokalny serwer MCP mogą czytać organizację dopiero po włączeniu jej w ustawieniach serwera MCP. Organizacje są wyłączone, dopóki tego nie zrobisz. Zobacz [Serwer MCP](/docs/mcp/).

## Co się stało ze starymi współdzielonymi notatkami

Przed wersją 3.15 IndexOne miał udostępnianie szyfrowane end-to-end z osobami, linki do udostępniania i własne zaszyfrowane organizacje. Zostały wycofane.

- Wszystko, co było Ci udostępnione, i każda stara zaszyfrowana organizacja na tym Macu przeniosły się do **On this Mac › Shared**: foldery, notatki, spotkania, transkrypcje, nagrania i pliki. IndexOne informuje Cię jeden raz, dokąd trafiły, a także ile nagrań nie udało się zachować, jeśli takie były.
- Settings › Account wymienia Twoje stare linki do udostępniania w sekcji **Old shared links**. Każdy, kto ma taki link, może otworzyć notatkę, dopóki nie wybierzesz **Stop sharing** albo link nie wygaśnie.
- Zadania ze starych organizacji zostają na tym Macu. Zobacz [Zadania i przypomnienia](/docs/tasks-and-reminders/).
