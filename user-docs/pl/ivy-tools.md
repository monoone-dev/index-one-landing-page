---
title: Z czego Ivy korzysta i co pamięta
description: Podłącz do Ivy wyszukiwanie w sieci, Jirę, Slack, Notion lub ClickUp, zarządzaj jej pamięcią o Tobie oraz ustaw briefy i przegląd notatek.
keywords: pamięć ivy, połączenia z usługami, wyszukiwanie w sieci, brave, jira, slack, notion, clickup, o mnie, ustalenia, źródła, briefy, przegląd wiedzy, sprzeczności
---

Ivy odpowiada na podstawie spotkań, notatek i dokumentów. Możesz też podłączyć inne usługi, decydować, co pamięta, i zlecić jej przygotowywanie briefów oraz sprawdzanie notatek.

## Podłącz usługę

Połączenia z usługami działają w aplikacji na Maca i są wyłączone, dopóki ich nie skonfigurujesz.

1. Otwórz Ustawienia › Połączenia z usługami.
2. Wybierz **Połącz** obok usługi.
3. Przeczytaj, co opuszcza Twojego Maca, i zapisz własny klucz lub token. Trafia do Pęku kluczy macOS.
4. Wyraź jednorazową zgodę, na przykład **Zezwól na wyszukiwanie w sieci**.

| Usługa | Co Ivy może czytać | Czego potrzebujesz |
| --- | --- | --- |
| Brave | Wyniki wyszukiwania w sieci | Klucz API Brave Search |
| Jira | Zgłoszenia | Adres witryny, e-mail konta, token API |
| Slack | Wiadomości, które możesz otworzyć | Token użytkownika z dostępem do wyszukiwania |
| Notion | Strony i bazy udostępnione integracji | Token integracji |
| ClickUp | Ostatnio zaktualizowane zadania | ID przestrzeni roboczej, token API |

W przypadku Brave, Jiry, Slacka i Notion do usługi trafia Twoje zapytanie po maskowaniu danych. Z ClickUp IndexOne odczytuje Twoje ostatnie zadania. Notatki i transkrypcje nie są wysyłane do żadnej z tych usług. To, co Ivy znajdzie w Jirze i Slacku, przechodzi też przez AI wybrane w Ustawienia › Przetwarzanie.

**Wyłącz** sprawia, że Ivy przestaje czytać z usługi. Klucz zostaje w Pęku kluczy, dopóki nie wybierzesz **Usuń klucz**.

Aby podłączyć inne narzędzie, użyj pozycji **Serwer MCP** na tej samej stronie. Jak pozwolić aplikacjom AI czytać Twoje spotkania, opisuje [Połącz aplikacje AI przez MCP](/docs/mcp/).

## Zarządzaj tym, co Ivy pamięta

Otwórz **Zapytaj Ivy** i wybierz **Pamięć**. Są tam trzy zakładki:

- **Ustalenia**: decyzje i inne twierdzenia z Twoich materiałów, każde ze źródłem. Na tym Macu przy propozycji możesz wybrać **Przyjmij**, **Edytuj** lub **Odrzuć**.
- **O mnie**: fakty o Tobie, na przykład o Twoim sposobie pracy.
- **Źródła**: spotkania, notatki i dokumenty, które Ivy może czytać. **Dodaj materiał** dodaje dokument.

![Pamięć Ivy z zakładkami Ustalenia, O mnie i Źródła](shot:ivy "Pamięć Ivy na tym Macu")

Na tym Macu opcja **Importuj** w zakładce **O mnie** przyjmuje tekst wklejony z ChatGPT lub Claude i wyciąga z niego fakty. Aby Ivy przestała się o Tobie uczyć, wyłącz **Zapamiętuj fakty o mnie** w Ustawienia › Pamięć i indeks Ivy, w sekcji **Więcej**.

Na koncie **Dodaj wpis** pozwala dodać fakt samodzielnie, maksymalnie 100. Tę pamięć widzisz tylko Ty. Ustalenia należą do przestrzeni, a Twoja rola w niej decyduje, czy je zmieniasz, czy proponujesz zmianę.

> [!WARNING]
> Na tym Macu zapomnienie jednego faktu lub wyczyszczenie wszystkich usuwa też historię Zapytaj Ivy na tym Macu, również rozmowy niezwiązane z tym faktem. Spotkania, transkrypcje i notatki zostają.

## Regularne briefy

Briefy streszczają ostatnie materiały zgodnie z harmonogramem. Działają w miejscu „Na tym Macu”.

1. Otwórz Więcej › **Briefy** i wybierz **Dodaj harmonogram**.
2. Wpisz nazwę, dzień (lub codziennie), godzinę i liczbę dni do objęcia, od 1 do 90. Temat jest opcjonalny.
3. Wybierz **Zapisz**.

Gdy brief czeka na przejrzenie, wybierz **Zapisz w Notatkach** lub **Odrzuć**. Harmonogram możesz wstrzymać albo wybrać **Odśwież teraz**. Brief nie jest pokazywany, dopóki któreś z jego źródeł jest zablokowane.

## Sprawdź notatki pod kątem problemów

Więcej › **Przegląd wiedzy** szuka sprzeczności, nieaktualnych odniesień, starszych notatek, niepołączonych wzmianek i notatek, do których nic nie prowadzi. Działa w miejscu „Na tym Macu”.

1. Wybierz **Sprawdź teraz** albo zaznacz **Sprawdzaj co tydzień**.
2. Obok znaleziska wybierz **Przejrzyj**. **Wyjaśnij** pyta wybrane AI, dlaczego to ważne.
3. Zastosuj proponowaną poprawkę, jeśli jest, albo wybierz **Odrzuć**.

Nic się nie zmienia bez Twojego potwierdzenia. Foldery z blokadą są pomijane.

## Powiązane strony

- [Zapytaj Ivy](/docs/ivy/)
- [Mapa wiedzy, osoby i analityka](/docs/graph-and-analytics/)
- [Co opuszcza Twojego Maca](/docs/data-flow/)
