---
title: Własny serwer AI
description: Połącz IndexOne z modelem uruchomionym w Ollama, LM Studio, oMLX lub innym serwerze zgodnym z OpenAI, na Macu albo w swojej sieci.
keywords: lokalny serwer ai, ollama, lm studio, omlx, zgodny z openai, limit kontekstu, num_ctx, klucz api, sprawdź połączenie, local ai server
---

Jeśli masz już model w Ollama, LM Studio, oMLX lub innym serwerze zgodnym z OpenAI, może on pisać notatki i odpowiedzi w aplikacji na Maca. Transkrypcję nadal tworzy Twój Mac.

## Połącz swój serwer

1. Uruchom serwer i upewnij się, że jest w nim dostępny model.
2. Otwórz Ustawienia › Przetwarzanie › Więcej i rozwiń **Lokalny serwer AI (zaawansowane)**.
3. Wpisz **Adres**. Zwykle to `http://localhost:11434` dla Ollama, `http://localhost:1234` dla LM Studio i `http://localhost:8000` dla oMLX.
4. Jeśli serwer wymaga klucza, wpisz go w polu **Klucz API (opcjonalnie)**.
5. Wybierz **Wczytaj modele** i wskaż jeden albo wpisz jego nazwę.
6. Wybierz **Sprawdź połączenie**. Działający serwer odpowiada nazwą modelu i czasem odpowiedzi.
7. Wybierz **Zapisz**.

## Użyj go w miejscu

Zapisanie serwera jeszcze niczego nie przełącza. Przejdź do miejsca, w którym chcesz z niego korzystać, otwórz Ustawienia › Przetwarzanie, przy pozycji **Wykonawca tekstu** wybierz **Zmień** i wskaż **Lokalny serwer AI**. IndexOne sprawdza serwer stałym testowym poleceniem, które nie zawiera tekstu ze spotkań.

Jeśli serwer później przestanie odpowiadać, pozostaje AI tego miejsca i nic nie jest wysyłane gdzie indziej. Uruchom serwer ponownie albo [wybierz inne AI](/docs/ai-models/).

## Ustaw limit kontekstu

**Limit kontekstu** to ilość tekstu, jaką model może przyjąć naraz, tak jak `num_ctx` w Ollama. Domyślnie wynosi 32 768 tokenów, a minimum to 16 384.

- Ollama dostaje tę wartość przy każdym zapytaniu.
- W innych serwerach załaduj model z oknem co najmniej tej wielkości.

Zbyt długa transkrypcja jest skracana częściami, aby się zmieściła. Większy limit wymaga więcej pamięci, więc zmniejsz go lub wybierz mniejszy model, jeśli serwerowi jej zabraknie.

## Serwer na innym komputerze

Serwer pod adresem `localhost` działa na Twoim Macu, więc tekst zostaje na nim. Przy każdym innym adresie IndexOne traktuje serwer jak zewnętrzne AI:

- Tekst ze spotkań trafia na tamten komputer. Zanim zapiszesz, musisz zaznaczyć **Wysyłaj tekst spotkań do** z jego nazwą.
- Adresy e-mail, numery telefonów, numery kart i numery kont bankowych są najpierw maskowane. Imiona i nazwiska są maskowane tylko przy włączonym maskowaniu imion. Zobacz [Maskowanie i przetwarzanie w chmurze](/docs/redaction/).
- Klucz API można wysłać tylko przez HTTPS.

IndexOne łączy się tylko z wpisanym adresem. Jeśli serwer przekierowuje na inny, test to sygnalizuje, a Ty samodzielnie wpisujesz nowy adres.

## Usuń klucz lub serwer

Klucz API jest przechowywany w Pęku kluczy Maca i trafia tylko na adres, z którym został zapisany. **Usuń klucz** go usuwa. **Wyłącz** odłącza serwer, a miejsca, które z niego korzystały, wracają do domyślnego AI.
