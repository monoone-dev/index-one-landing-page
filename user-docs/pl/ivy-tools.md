---
title: Co potrafi Ivy
description: Narzędzia do spotkań, menu Ivy, do czego sięga Ask, konektory na życzenie oraz wiedza, pamięć, zaplanowane podsumowania i audyt zbioru notatek.
keywords: ivy, akcje spotkania, menu more, re-summarize, menu ivy, konektory, wyszukiwanie w sieci, jira, slack, notion, clickup, kalendarz, pamięć, fakty, zaplanowane podsumowania, audyt, źródła wiedzy
---

Ivy działa w kilku miejscach: na spotkaniu, w edytorze notatek, w Ask i na własnej stronie Ivy. Ta strona wymienia, co potrafi w każdym z nich, do czego sięga i co wymaga wcześniej Twojej zgody. Na początek przeczytaj [Poznaj Ivy](/docs/ivy/).

## Na spotkaniu

Menu **More** spotkania zawiera narzędzia Ivy do spotkań i akcje spotkania:

- **Action items**, **Smart reminders** i **Live context**: panele otwierane obok notatki.
- **Re-summarize**: napisz notatkę od nowa na podstawie transkrypcji.
- **Choose note template**: domyślny, wbudowana struktura albo jeden z Twoich szablonów z Settings › Notes.
- **Convert to note**: zamień spotkanie w powiązaną, samodzielną notatkę.
- **New reminder**, **Edit**, **Rename**, **Move…**, **Protect…** i **Link people & projects**.
- **Copy Markdown**, **Save Markdown…**, **Save as PDF**, **Save audio…**, **Save video…** (przy nagraniu ekranu) oraz **Export master (mic)…** / **Export master (system)…** (gdy zachowano wzorce w wysokiej jakości).

Przycisk **Ask Ivy** obok menu More pyta o to spotkanie. Zobacz [Poznaj Ivy](/docs/ivy/#asking-about-one-meeting-or-note).

## W edytorze notatek

Zaznacz tekst i wybierz **Ask Ivy** (albo naciśnij ⌘J), aby zobaczyć dziewiętnaście działań:

| Grupa | Działanie | Co robi |
| --- | --- | --- |
| Edit | Refine | Jasność, gramatyka i płynność, to samo znaczenie |
| | Fix grammar | Tylko pisownia i gramatyka |
| | Shorten | Mniej więcej o połowę krócej, każdy fakt zachowany |
| | Expand | Zwięzłe notatki w pełną prozę |
| | Simplify | Prosty język bez żargonu |
| | Change tone | Professional, Casual, Confident, Friendly lub Direct |
| | Translate | Na inny język |
| Structure | Bullet points | Tekst ciągły w czystą listę |
| | Table | Wiersze w tabelę Markdown |
| | Key points | Krótkie streszczenie |
| From your Ivy | Enhance context | Dodaje fragment oparty na Twoich spotkaniach i notatkach |
| | Find related | Pasujące notatki, spotkania i osoby |
| | Link entities | Zamienia znane nazwy w `[[wikilinks]]` |
| | Fact-check | Oznacza twierdzenia sprzeczne z Twoimi notatkami |
| | Ask about this | Pyta Ivy o zaznaczony fragment |
| Extract | Action items | Wyciąga zadania do listy kontrolnej |
| | Decisions | Wyciąga podjęte decyzje |
| Create | Draft follow-up | Gotowy do wysłania e-mail lub wiadomość |
| | Spin-off note | Nowa, powiązana notatka z zaznaczenia |

Możesz też wpisać własne polecenie. Działania włączasz i wyłączasz w Settings › Ivy › Note assistant. Zobacz [Notatki i edytor](/docs/notes/#the-ivy-command-menu).

## Do czego sięga Ask

Gdy Ivy odpowiada na pytanie, sam decyduje, których narzędzi użyć, i opiera odpowiedź na tym, co one zwrócą. Jego narzędzia mają trzy poziomy, a to, z których poziomów może korzystać dane pytanie, wymusza aplikacja, a nie ocena modelu:

| Poziom | Co Ivy może czytać |
| --- | --- |
| Current meeting | Tylko nagrywane spotkanie |
| Your library | Twoje spotkania, notatki, dokumenty, projekty, otwarte zobowiązania oraz osoby i projekty z Twojego grafu |
| Connectors | Konektory, które włączyłeś, opisane niżej |

Strona Ask może używać wszystkich trzech. Podczas nagrywania Ivy zaczyna od bieżącego spotkania, a do biblioteki i konektorów sięga tylko wtedy, gdy pytanie tego wymaga.

Ivy może też przygotować dla Ciebie notatkę. Szkic jest tylko propozycją: pojawia się jako szkic z przyciskami **Add to note** i **Dismiss**, a nic nie jest zapisywane, dopóki go nie zaakceptujesz. Ivy sam pisze notatkę lub tworzy przypomnienie tylko tam, gdzie dane miejsce wyraźnie na to pozwala.

## Konektory

Konektory pozwalają Ivy zajrzeć poza Twoje notatki. Konfigurujesz je w Settings › Connectors. Są **domyślnie wyłączone**, a każdy, który wysyła dane poza Twojego Maca, najpierw prosi o wyraźną, jednorazową zgodę.

| Konektor | Co Ivy może przeszukiwać | Czego potrzebuje |
| --- | --- | --- |
| Web search | Sieć, przez Brave Search | Twój własny klucz API Brave Search |
| Jira | Twoje zgłoszenia w Jira | Witryna, e-mail i token API |
| Slack | Twoje wiadomości w Slack | Token użytkownika |
| Notion | Twoje strony i bazy danych w Notion | Token integracji |
| ClickUp | Twoje ostatnio zaktualizowane zadania w ClickUp | Identyfikator przestrzeni roboczej i token API |

- Odpowiedzi opierają się przede wszystkim na Twoich notatkach. Wyniki z konektorów są dodawane jako dodatkowe źródła, z oznaczeniem, na przykład „via web” lub „via Jira”.
- Z Twojego Maca wychodzi tylko zapytanie wyszukiwania, nigdy Twoje notatki ani transkrypcja, i jest ono wcześniej oczyszczane z danych.
- Klucze i tokeny są przechowywane w Keychain w macOS.
- Notion i ClickUp działają tylko do odczytu: IndexOne niczego tam nie tworzy ani nie edytuje.

Kalendarz macOS działa inaczej. Gdy zezwolisz na dostęp do Calendar, Ivy może sprawdzać Twój kalendarz na Macu, a spotkania biorą z niego tytuły i uczestników. Nic z tego nie opuszcza Twojego Maca.

Settings › Connectors łączy też Claude Code i Codex oraz włącza lokalny serwer, który pozwala innym aplikacjom AI czytać Twoje spotkania. Zobacz [Modele AI](/docs/ai-models/) i [MCP](/docs/mcp/).

## Strona Ivy

Browse › Ivy pokazuje wszystko, na czym Ivy może się opierać, i pracę, którą dla Ciebie wykonuje.

![Strona Ivy ze źródłami wiedzy Knowledge sources i sekcjami połączeń, grafu, pamięci, podsumowań i audytu](shot:ivy "Browse › Ivy")

### Źródła wiedzy

Góra strony podaje liczbę spotkań, dokumentów i notatek, które Ivy może czytać, i prowadzi do Ask. Wybierz folder, a potem użyj **Add document** (pliki Markdown lub tekstowe) albo **Add note**, aby dać Ivy więcej materiału. **Connections** pokazuje, jak osoby i projekty łączą się w Twojej bibliotece, a **Full Ivy graph** rysuje wszystko jako jedną mapę; zobacz [Graf, osoby i analityka](/docs/graph-and-analytics/).

### Co Ivy wie o Tobie

Gdy **Cross-meeting memory** jest włączona (Settings › Ivy), Ivy zachowuje krótkie fakty o Tobie, których uczy się w trakcie spotkań, na przykład jak lubisz pracować i za co odpowiadasz, aby jego odpowiedzi miały kontekst. Każdy fakt jest wymieniony wraz z miejscem, w którym Ivy się go dowiedział, i przyciskiem **Forget**; **Forget all** czyści wszystko. Fakty są przechowywane na Twoim Macu i respektują zablokowane foldery. Możesz też zaimportować wspomnienia wyeksportowane z innego asystenta. Wyłącz pamięć, a nic nowego nie będzie zachowywane.

Pamięć zachowuje też przydatne **obserwacje**, takie jak decyzje i zobowiązania, obok cytatów ze spotkań, z których pochodzą. Przeglądaj je oraz poprawiaj lub zamykaj, gdy sytuacja się zmieni. Nadawaj osobom **aliasy** i relacje, aby Ivy wiedział, że dwa nazwiska to jedna osoba. Podsumowania można odświeżyć, gdy zmienią się ich źródła, a Twoje własne notatki pozostają oddzielone od tekstu generowanego przez Ivy. To, co widzisz, jest zawsze sprawdzane z aktualnym źródłem i Twoimi ustawieniami prywatności. W wersji w sieci przestrzeń (Space) ma taką samą pamięć osobistą z dowodami ze źródeł.

### Zaplanowane podsumowania

Podsumowanie (brief) to cykliczne zestawienie Twoich ostatnich spotkań, otwartych zadań i tego, co wie IndexOne, przedstawione Ci do przeglądu. Nadaj mu **Name**, wybierz **Day** (Daily lub dzień tygodnia), **Time**, jak daleko wstecz patrzeć w **Look back** (od 1 do 90 dni) i opcjonalny **Focus**, a potem wybierz **Schedule brief**. Każdy harmonogram można wstrzymać, wznowić lub usunąć.

Gotowe podsumowanie czeka, aż wybierzesz **Save as note** lub **Dismiss**. Podsumowania czytają tylko treści, które nie są zablokowane.

### Audyt zbioru notatek

**Audit now** sprawdza Twoje notatki pod kątem pięciu rodzajów problemów: sprzeczności, nieaktualnych notatek, uszkodzonych łączy, niepołączonych wzmianek i osieroconych notatek. Każde znalezisko czeka na Twój przegląd:

- **Explain (AI)** pyta AI przestrzeni roboczej, dlaczego to ma znaczenie. AI w chmurze widzą tylko oczyszczony tekst.
- **Accept** stosuje proponowaną poprawkę. **Dismiss** ukrywa znalezisko.

Nic się nie zmienia, dopóki nie zaakceptujesz. Aby uruchamiać audyt co tydzień na swoim Macu, włącz **Weekly vault audit** w Settings › Ivy.
