---
title: Redakcja danych i chmura
description: Co IndexOne usuwa z tekstu, zanim trafi do Claude Code, Codex lub sieciowego serwera AI, jak działa maskowanie imion i nazwisk i jak zobaczyć, co wysłano.
keywords: redakcja danych, przetwarzanie w chmurze, zgoda, maskowanie imion i nazwisk, e-maile, numery telefonów, numery kart, claude code, codex, co opuszcza maca
---

Zanim tekst trafi do AI w chmurze, IndexOne usuwa z niego dane osobowe, a potem wstawia je z powrotem do Twoich notatek. Nic nie trafia do Claude Code ani Codex, dopóki raz nie zezwolisz na przetwarzanie w chmurze, a każde wywołanie jest wymienione w Analytics.


O planach chmurowych i limitach przeczytasz w [Plany i rozliczenia](/docs/plans-and-billing/). Standardowa zawartość w chmurze jest przechowywana i przetwarzana na serwerach, które operator może odczytać, bez szyfrowania end-to-end. Lokalne blokady na Macu tego nie zmieniają. Maskowanie wzorców nie jest pełną anonimizacją.

## Kiedy działa redakcja

Redakcja działa na tym Macu, zanim tekst zostanie wysłany do:

- **Claude Code**, przez program `claude` na Twoim Macu, który wysyła go do Anthropic;
- **Codex**, przez program `codex` na Twoim Macu, który wysyła go do OpenAI;
- **Local AI server** pod adresem, który nie jest na tym Macu.

Obejmuje transkrypcje, notatki, Twoje pytania, słownik i kontekst wysyłany razem z nimi. Wyszukiwania w konektorach (wyszukiwanie w sieci, Jira, Slack, Notion, ClickUp) wysyłają tylko Twoje zapytanie, oczyszczone w ten sam sposób.

**Ivy on this Mac** i Local AI server na tym Macu zachowują wszystko tutaj, więc nic nie trzeba usuwać. **Ivy on the web** działa inaczej: Twoje nagrania trafiają na serwery IndexOne, które tworzą transkrypcję i notatkę. Zobacz [Co opuszcza Twojego Maca](/docs/data-flow/).

## Co jest usuwane

IndexOne zastępuje to symbolami zastępczymi, zanim tekst wyjdzie:

- adresy e-mail;
- numery kart i numery kont bankowych;
- numery telefonów.

Gdy wraca odpowiedź lub notatka, IndexOne wstawia prawdziwe wartości z powrotem, więc Twoje notatki czyta się normalnie.

Daty i kwoty są zachowywane, więc notatka nadal mówi, kiedy coś jest do zrobienia i ile kosztuje.

## Maskowanie imion i nazwisk

Domyślnie imiona i nazwiska osób **nie** są usuwane. Dopasowywanie wzorców nie potrafi niezawodnie znajdować imion i nazwisk, więc bez maskowania wychodzą one z Maca razem z transkrypcją.

Aby maskować także imiona i nazwiska, otwórz Settings › Privacy & Security i wybierz **Turn on name masking (download model)**. IndexOne jednorazowo pobiera mały model; pobieranie nie wysyła żadnej treści spotkań. Model działa na tym Macu i zastępuje imiona i nazwiska osób, po polsku i po angielsku, zanim jakikolwiek tekst wyjdzie. Gdy jest gotowy, strona pokazuje **Name masking on**.

![Strona ustawień Privacy & Security z sekcjami o tym, co jest usuwane, zanim tekst wyjdzie, i o przetwarzaniu w chmurze](shot:settings-privacy "Co jest usuwane, zanim tekst wyjdzie, maskowanie imion i nazwisk oraz przetwarzanie w chmurze")

### Podczas nagrywania

Model maskowania imion i nazwisk nie może działać w trakcie nagrywania. Jeśli podczas nagrywania zapytasz o coś AI w chmurze, IndexOne nie wyśle pytania i o tym powie. Możesz zapytać ponownie po nagraniu albo wybrać **Send without name masking** dla tego jednego pytania. Takie wywołanie jest w Analytics oznaczone **Names not masked**.

## Zgoda na przetwarzanie w chmurze

Claude Code i Codex pozostają wyłączone, dopóki raz nie zezwolisz na przetwarzanie w chmurze. Wybierz **Allow cloud processing** w Settings › Privacy & Security › Cloud processing albo w oknie, które IndexOne pokaże, gdy po raz pierwszy będzie potrzebne AI w chmurze. Strona pokaże wtedy **Cloud processing allowed**. Pytanie Ivy w sieci wymaga tej samej zgody.

Możesz dalej używać Ivy on this Mac zupełnie bez chmury.

### Zatrzymanie przetwarzania w chmurze

IndexOne 3.19 nie ma przełącznika, który cofałby zgodę. Aby przestać wysyłać tekst do AI w chmurze, wybierz **Ivy on this Mac** w Settings › AI Models › AI in this workspace dla każdej przestrzeni roboczej, która używa Claude Code, Codex lub Ivy on the web. Zobacz [Modele AI](/docs/ai-models/).

Żądanie, które jest już w drodze, może jeszcze się zakończyć.

## Obrazy w notatkach

IndexOne odczytuje na tym Macu tekst znajdujący się wewnątrz obrazów w Twoich notatkach. Ten tekst podróżuje razem z notatką jak reszta jej tekstu i jest oczyszczany w ten sam sposób.

Same obrazy zostają na tym Macu, chyba że włączysz **Send note images to the AI model** w Settings › Privacy & Security › Images in notes. Jest to domyślnie wyłączone. Po włączeniu obrazy trafiają do Claude Code:

- w Ask do czterech obrazów z notatek, o które pytasz, jako mniejsze kopie bez metadanych;
- w notatkach ze spotkań do 36 klatek z nagrania ekranu spotkania.

Twarzy, pisma ręcznego ani niczego innego widocznego na obrazie nie da się maskować tak jak tekstu. Codex i Ivy on this Mac dostają tylko tekst rozpoznany na tym Macu.

## Automatyczne przypisywanie do folderów

Gdy AI w chmurze przypisuje notatkę do folderu za Ciebie, dostaje Twoje polecenie, tytuł elementu, do trzech etykiet, jego miesiąc i rodzaj oraz nazwy Twoich folderów. Nigdy nie dostaje transkrypcji, pełnych notatek ani dźwięku.

## Zobacz, co wysłano

Analytics ma panel **What leaves this Mac**. Dla ostatnich 7, 30 lub 90 dni pokazuje:

- **Cloud calls** i **Tokens sent**;
- ile adresów e-mail, numerów telefonów, kart i imion i nazwisk usunięto;
- tokeny **By model** i **By day**;
- **Recent calls**, z miejscem docelowym, przestrzenią roboczą, modelem, wysłanymi obrazami i oznaczeniem **Names not masked**.

Panel zapisuje liczby, rozmiary i miejsca docelowe, nigdy wysłany tekst. Zobacz [Wykresy i analityka](/docs/graph-and-analytics/).
