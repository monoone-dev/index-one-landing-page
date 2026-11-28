---
title: Języki i tłumaczenie
description: Wybierz język notatek, tłumacz notatkę i transkrypcję spotkania, tłumacz napisy na żywo i korzystaj z wtyczki Languages oraz jej glosariusza.
keywords: języki, tłumaczenie, tłumacz, język notatek, drugi język, porównaj z oryginałem, tłumaczenie na żywo, tłumaczenie transkrypcji, glosariusz, wtyczka languages, wielojęzyczność
---

IndexOne potrafi pisać notatki w wybranym przez Ciebie języku, niezależnie od tego, w jakim języku odbyło się spotkanie, a potem przetłumaczyć notatkę i transkrypcję spotkania. Oryginał nigdy się nie zmienia. Napisy na żywo można tłumaczyć w trakcie nagrywania. Wtyczka Languages dodaje drugą kopię każdej notatki, przycisk języka przy każdym spotkaniu i glosariusz.

## Język Twoich notatek

Settings › Notes › **Notes language** określa język, w którym Ivy pisze notatki:

- **Auto — match the meeting**: cała notatka, razem z nagłówkami, jest pisana w języku, w którym mówiono na spotkaniu.
- Wybrany język: każda notatka jest pisana w tym języku, niezależnie od tego, co było mówione.

To ustawienie jest dostępne bez wtyczki. Transkrypcja zachowuje wykryty język albo ten, który ustawisz w Settings › Transcription.

Settings › Notes ma też **Workspace glossary**: jedna pisownia w wierszu, z opcjonalnymi aliasami po znaku równości, aby nazwy wychodziły tak samo w każdej notatce.

## Tłumaczenie spotkania

Każde spotkanie z notatką lub transkrypcją można przetłumaczyć na angielski, polski, niemiecki, hiszpański, francuski, włoski, portugalski, ukraiński, niderlandzki, chiński lub japoński.

1. Otwórz notatkę lub transkrypcję spotkania.
2. Na pasku tłumaczenia wybierz język i naciśnij **Translate**.
3. Gdy tłumaczenie jest gotowe, przełącznik pozwala przechodzić między **Original** a każdym tłumaczeniem.

- Tłumaczenia są tylko do odczytu. Aby edytować notatkę, przełącz na Original.
- W przetłumaczonej transkrypcji **Show original** wstawia oryginalny wiersz pod każdym przetłumaczonym.
- Gdy oryginał się zmieni, jego tłumaczenie dostaje oznaczenie **Outdated**. **Re-translate** aktualizuje je.
- Każdy język można usunąć osobno przyciskiem kosza.
- Tłumaczenia są przechowywane razem ze spotkaniem i są blokowane oraz odblokowywane razem z jego folderem.

Tłumaczenie korzysta z AI wybranego dla przestrzeni w Settings › AI Models, z tymi samymi ustawieniami prywatności i anonimizacją co notatki.

## Tłumaczenie na żywo

Podczas nagrywania otwórz menu **Translate** na górze panelu Live transcript i wybierz język. Każda linia napisów dostaje pod spodem swoje tłumaczenie. Wybierz **Translate: Off**, aby przestać.

Przy AI działającym na urządzeniu tłumaczenie na żywo nie może działać razem z napisami na żywo. IndexOne informuje o tym, a końcowa transkrypcja jest tłumaczona dopiero po zatrzymaniu nagrywania.

## Wtyczka Languages

Bezpłatna wtyczka Languages działa na Macu i w sieci, dla Ciebie lub dla całej organizacji. Zainstaluj ją w **Plugins** na lewym pasku. Musisz być zalogowany. Zobacz [Wtyczki](/docs/plugins/).

Jej ustawienia znajdziesz w Settings, w Plugins › Languages:

| Ustawienie | Co robi |
| --- | --- |
| Notes language | To samo ustawienie co Settings › Notes. |
| Also write every note in | Druga kopia każdej notatki, pisana jednocześnie w innym języku. Wybierz None, aby wyłączyć. |
| Quick languages | Języki wymienione na początku listy przy tłumaczeniu. |
| Translate the transcript too | Każdy wiersz transkrypcji dostaje tłumaczenie, a obok niego oryginał. |
| Glossary | Nazwy i terminy, które Ivy zostawia bez zmian albo tłumaczy po Twojemu. |

### Przy nagraniu

Ekran nagrywania dostaje wiersz **Note language**. Ustawia język notatki tylko tego jednego nagrania i pokazuje, z jakiego zwykle korzystasz.

### Przy spotkaniu

Wtyczka dodaje do notatki przycisk języka:

- **Read in** wymienia oryginał i każdy język, który ma spotkanie, także Twoją drugą kopię.
- **Translate to another language…** tłumaczy spotkanie później. Nowy język jest dodawany do przycisku, a możesz też przetłumaczyć transkrypcję.
- **Compare with original** pokazuje tłumaczenie i oryginał obok siebie.

Baner nad przetłumaczoną notatką mówi, z jakiego języka została przetłumaczona. Tłumaczenie podąża za edycjami oryginału i aktualizuje się, gdy ten się zmieni.

### Glosariusz

Użyj **Add term**, aby dodać nazwę lub termin. Dla każdego wybierz, czy zostawić go bez zmian (**Never translate**), czy podać słowo, którego należy użyć w danym języku. Tłumaczenia pokazują „glossary applied”, gdy glosariusz został użyty.

### W organizacji

Właściciele i administratorzy ustawiają języki dla całej organizacji w jej ustawieniach:

- **Notes language** zastępuje własne ustawienie członków wewnątrz organizacji. Członkowie widzą w swoich ustawieniach „Notes in (language) — set by (organization)”.
- **Also write every note in** dodaje drugą kopię dla całej organizacji.
- **Members can translate for themselves** decyduje, czy członkowie mogą dodawać własne tłumaczenia.
- Organizacja może prowadzić własny glosariusz, używany razem z Twoim.

## Powiązane strony

- [Nagrywanie i transkrypcja](/docs/recording/)
- [Modele AI](/docs/ai-models/)
- [Redakcja danych](/docs/redaction/)
