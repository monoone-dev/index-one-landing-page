---
title: Graf, osoby i analityka
description: Osoby i projekty, które IndexOne znajduje w Twoich spotkaniach, pełny graf Ivy oraz Analytics, w tym zapis wszystkiego, co opuściło Twojego Maca.
keywords: graf, graf wiedzy, osoby, projekty, encje, dossier, zobowiązania, fakty, rejestr decyzji, pełny graf ivy, analityka, statystyki, wątki tematyczne, tygodniowe podsumowanie, co opuszcza maca, wywołania chmury, tokeny
---

Gdy nagrywasz i piszesz, IndexOne rozpoznaje osoby i projekty, o których mówisz, i łączy je w graf, na Twoim Macu. Browse › Graph i Browse › People pozwalają go przeglądać, strona Ivy rysuje wszystko jako jedną mapę, a Browse › Analytics pokazuje, ile masz spotkań i co dokładnie opuściło Twojego Maca.

## Graf tworzy się sam

Każda notatka ze spotkania wymienia osoby i projekty, o których mowa. IndexOne łączy je między spotkaniami automatycznie, bez konfiguracji: otwórz osobę lub projekt, a zobaczysz każde spotkanie, w którym się pojawiły. **Link people & projects** w menu More spotkania łączy osoby i projekty z jego notatki.

Graf pokazuje tylko to, co możesz otworzyć. Elementy w zablokowanym folderze są ukryte, dopóki go nie odblokujesz, a strona informuje, gdy coś jest ukryte. On this Mac pokazuje tylko spotkania, które nie należą do organizacji.

## Graph

Browse › **Graph** wymienia osoby i projekty ze wszystkich Twoich spotkań, wraz z liczbą wzmianek o każdym z nich.

![Strona Graph z People i Projects, każde z liczbą wzmianek](shot:graph "Browse › Graph")

- **Search people and projects…** zawęża listę.
- **All**, **People** i **Projects** filtrują według rodzaju.
- **Sort** według **Most mentioned** lub **Name**.

Otwórz element, aby zobaczyć szczegóły: spotkania, w których jest wspomniany (**Mentioned in**), encje, z którymi występuje, oraz rejestr decyzji **Changes** z ostatnich 90 dni lub z całego czasu. Każdy wpis prowadzi do spotkania źródłowego. Zobacz [Potwierdzenia](/docs/receipts/).

## People

Browse › **People** wymienia wszystkich ze wszystkich Twoich spotkań: jak niedawno rozmawialiście, ile mają otwartych zobowiązań i znanych faktów. Otwórz osobę, aby zobaczyć jej dossier:

- **Timeline**: spotkania, w których się pojawia.
- **Who owes what**: otwarte zobowiązania, z terminami.
- **Facts**: co IndexOne wie o niej teraz, oraz **What changed** w czasie.
- **Also appears with**: osoby i projekty, z którymi pojawia się najczęściej.

## Pełny graf Ivy

Na stronie Ivy (Browse › Ivy) **Full Ivy graph** rysuje wszystko, czyli spotkania, notatki, dokumenty, osoby i projekty, jako jedną mapę.

![Pełny graf Ivy ze skupiskami spotkań, notatek, dokumentów i osób](shot:ivy-graph "Pełny graf Ivy w układzie Clusters")

- **Layers** lub **Clusters** ustawia układ mapy.
- **Nodes** pokazuje lub ukrywa People & projects, Meetings, Notes i Documents.
- **Links** pokazuje lub ukrywa każdy rodzaj połączenia: Co-occurrence, Mentions, Wikilinks, Companion, Manual i Semantic, a także połączenia **Suggested**.
- Rozmiar pokazuje, jak mocno element jest powiązany, a grubość linii pokazuje siłę połączenia. Przeciągnij, aby przesuwać, przewiń, aby powiększać, kliknij, aby skupić się na elemencie, i kliknij dwukrotnie, aby go otworzyć. **List** pokazuje te same elementy jako listę, a **Fit** dopasowuje mapę do okna.

Z grafu można korzystać także z klawiatury: strzałki przechodzą do najbliższego elementu, Page Up i Page Down przechodzą po wszystkich, Enter otwiera zaznaczony, a Escape czyści zaznaczenie.

## Analytics

Browse › **Analytics** podsumowuje Twoje spotkania:

- **Total meetings**, **Total time**, **This week** i **Avg length**.
- **Activity**: spotkania na dzień w ostatnich 30 dniach.
- **By status**, **Longest session**, **Notes created** i **Recording since**.
- **Topic threads**: tematy, które wracają w kolejnych spotkaniach.

### Tygodniowe podsumowanie

Wybierz 7 lub 30 dni i naciśnij **Generate digest**, aby dostać napisane podsumowanie tego okresu. Tworzy je AI wybrane dla przestrzeni, z zachowaniem zwykłej anonimizacji.

### Co opuszcza tego Maca

To zapis stojący za anonimizacją: każde wywołanie chmurowego AI, które wykonał IndexOne, z 7, 30 lub 90 dni.

- **Cloud calls** i **Tokens sent** (token to mniej więcej ¾ słowa).
- **Emails, phones and cards removed** przed wysłaniem i przywrócone w Twoich notatkach, a także liczba zamaskowanych imion i nazwisk, gdy maskowanie nazw jest włączone.
- Zestawienia **By model** i **By day** oraz **Recent calls**, wraz z wysłanymi obrazami.
- Wywołanie wysłane bez maskowania nazw ma oznaczenie **Names not masked**. Wywołanie wysłane podczas nagrywania zawiera adnotację, że zastosowano tylko anonimizację wzorców, ponieważ model nazw działający na urządzeniu był wstrzymany.

Gdy nic nie zostało wysłane, widać informację, że wszystko zostało na tym Macu. Zobacz [Redakcja danych](/docs/redaction/) i [Przepływ danych](/docs/data-flow/).
