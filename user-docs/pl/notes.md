---
title: Notatki i edytor
description: Pisz samodzielne notatki i notatki ze spotkań w edytorze Markdown IndexOne, dodawaj pliki, używaj paska formatowania i tagów oraz edytuj zaznaczenia z Ivy.
keywords: notatki, edytor, markdown, samodzielna notatka, notatka ze spotkania, pliki, załączniki, pasek formatowania, dock, menu ivy, ask ivy, tagi, łącza, blokada, podgląd, wikilinks
---

Każde spotkanie dostaje notatkę, a Ty możesz pisać też własne. Obie korzystają z tego samego edytora Markdown, leżą w tych samych folderach i Ivy czyta je tak samo. Ta strona opisuje pisanie i edycję; to, jak Ivy pisze notatkę ze spotkania, jest w [Nagrywanie i transkrypcja](/docs/recording/).

![Edytor notatek z otwartym menu poleceń Ivy nad zaznaczonym fragmentem](shot:notes-editor-ivy-menu "Zaznacz tekst, a Ask Ivy zaproponuje swoje działania")

## Notatki ze spotkań

Gdy nagranie zostanie przetworzone, Ivy pisze z transkrypcji uporządkowaną notatkę: streszczenie, decyzje, zadania i warte uwagi cytaty. Notatka spotkania leży obok jego transkrypcji i, jeśli jest, nagrania.

- **Pisanie w trakcie spotkania.** Wszystko, co wpiszesz w notatce podczas nagrywania, kształtuje streszczenie. W Settings › Notes › Your typed notes opcja **Enhance** (zalecana) używa Twoich notatek jako szkicu i uzupełnia je z transkrypcji; **Append** zostawia je słowo w słowo na końcu.
- **Szablony.** Settings › Notes ustawia domyślną strukturę i możesz dodawać własne szablony. Dla jednego spotkania wybierz **Choose note template** w jego menu More.
- **Przepisywanie.** **Re-summarize** w menu More pisze notatkę od nowa z transkrypcji. Na Macu panel notatki pokazuje postęp podczas pracy i zachowuje bieżącą notatkę do czytania. Jeśli się nie uda, zobaczysz dlaczego i możesz spróbować ponownie.
- **Twierdzenia bez poparcia.** Gdy w Settings › Notes włączona jest opcja **Flag potentially unsupported claims**, IndexOne po napisaniu notatki porównuje ją z transkrypcją i oznacza wiersze, które mogą wymagać ponownego spojrzenia. Działa to na Twoim Macu. Oznaczenie to zachęta do sprawdzenia, a nie dowód w żadną stronę.
- **Convert to note.** **Convert to note** w menu More zamienia spotkanie w powiązaną, samodzielną notatkę.

## Samodzielne notatki

Utwórz notatkę przez **New note** (⌘T), **Quick note** na pasku bocznym albo z poziomu folderu. Browse › Notes wyświetla je, a **All notes** pokazuje wszystko, co możesz otworzyć w bieżącym miejscu. Napisana przez Ciebie notatka staje się częścią tego, co Ivy może czytać, tuż obok Twoich nagrań.

### Pliki w notatkach

Notatka może zawierać dowolny plik: obrazy, PDF-y, nagrania, dokumenty. Użyj **Add file**, wklej przez ⌘V albo upuść plik na notatkę. Obrazy i łącza do plików są w tekście, z podglądem obrazów, PDF-ów, dźwięku, wideo i tekstu. Notatka może zawierać do 100 plików, każdy do 2 GB.

## Pisanie

Edytor zapisuje Markdown i pokazuje go sformatowanego podczas pisania.

- **Bloki.** Wpisz `/`, aby wstawić bloki: nagłówki, listy, listy kontrolne, cytaty, bloki kodu, tabele, separatory, wyróżnienia, obrazy i **Link to note**.
- **Wklejanie.** Wklejony tekst sformatowany, w tym tabele i obrazy, jest zamieniany na Markdown.
- **Tab** wcina elementy listy i przechodzi między komórkami tabeli.
- **Write / Preview.** Przełączaj się między edycją a podglądem tylko do odczytu.
- **Łącza.** `[[wikilinks]]` łączą notatki, spotkania i osoby. Łącza internetowe otwierają się w przeglądarce; okno IndexOne pozostaje przy IndexOne.
- **Lock.** **Lock** w menu More notatki ustawia ją tylko do odczytu („Locked — read-only”), dopóki tego nie wyłączysz. To coś innego niż blokada folderu; zobacz [Blokada aplikacji](/docs/app-lock/).
- **Front matter.** Każdy nagłówek YAML front matter, który notatka już ma, jest zachowywany bez zmian.

### Pasek formatowania

Pasek formatowania ma menu **Headings** (Heading 1 do Heading 6), pogrubienie, kursywę, przekreślenie, kod w tekście, łącze i wikilink, listy punktowane, numerowane i zadań, cytat, blok kodu, zwiększanie i zmniejszanie wcięcia oraz szablon nowej sekcji. **Ask Ivy** jest po jego prawej stronie.

Miejsce paska wybierasz w Settings › Appearance › Formatting toolbar:

- **Top bar**: zawsze przypięty nad notatką.
- **Dock**: pływający pasek na dole okna.

## Menu poleceń Ivy

Zaznacz tekst w dowolnej notatce, a obok pojawi się przycisk **Ask Ivy**. Kliknij go albo naciśnij ⌘J. Menu ma dziewiętnaście działań w pięciu grupach:

| Grupa | Działania |
| --- | --- |
| Edit | Refine, Fix grammar, Shorten, Expand, Simplify, Change tone, Translate |
| Structure | Bullet points, Table, Key points |
| From your Ivy | Enhance context, Find related, Link entities, Fact-check, Ask about this |
| Extract | Action items, Decisions |
| Create | Draft follow-up, Spin-off note |

Możesz też wpisać, czego chcesz, w **Ask Ivy to edit…** i nacisnąć Return, aby uruchomić to jako własne polecenie. Ivy najpierw pokazuje wynik; wybierz **Accept**, **Insert** lub **Discard**. Działania z grupy „From your Ivy” korzystają z Twoich własnych spotkań i notatek, tak samo jak [Ask Ivy](/docs/ivy/).

Działania uruchamiają się na AI wybranym dla przestrzeni roboczej w Settings › AI Models. Gdy to AI jest w chmurze, dane wrażliwe są usuwane, zanim tekst opuści Twojego Maca. Aby ukryć działania, których nie używasz, otwórz Settings › Ivy › Note assistant i wyłącz pojedyncze działania lub całe grupy; pozostają dostępne z pola poleceń. Więcej o każdym działaniu w [Co potrafi Ivy](/docs/ivy-tools/).

## Tagi

Dodawaj tagi do spotkania przyciskiem **+ Add tag**. Listę Meetings można filtrować według tagu, a lista notatek pokazuje kolumnę Tags. Dodane przez Ciebie tagi są oddzielone od tagów sugerowanych przez IndexOne. Są uwzględniane w kopiach zapasowych i w lokalnym serwerze MCP. Tagi spotkań w zablokowanym folderze pozostają ukryte, dopóki go nie odblokujesz.

## Notatki w organizacji

W przestrzeni organizacji notatki pochodzą z Twojego konta IndexOne i otwierają się tak samo. Jeśli masz tylko dostęp do podglądu, edytor o tym informuje. Jeśli ktoś inny zmienił notatkę, gdy ją edytowałeś, IndexOne zachowuje Twój tekst i pozwala wybrać **Load the organization's version** albo **Keep my version**. Notatka napisana offline jest zapisywana na Macu i wysyłana, gdy znów jesteś online. Zobacz [Organizacje](/docs/organizations/).

## Notatki na wynos

Menu More spotkania ma **Copy Markdown**, **Save Markdown…** i **Save as PDF**. Zobacz [Import i eksport](/docs/imports-and-export/).
