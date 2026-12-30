---
title: Maskowanie i przetwarzanie w chmurze
description: Włączaj i wyłączaj przetwarzanie w chmurze, sprawdź, co IndexOne usuwa z tekstu przed wysłaniem do zewnętrznego AI, i czego nie da się ukryć.
keywords: maskowanie, redakcja, przetwarzanie w chmurze, maskowanie imion, e-maile, numery telefonów, numery kart, iban, claude code, codex, obrazy, wywołania modeli
---

Gdy korzystasz z AI poza Twoim Makiem, IndexOne najpierw usuwa z tekstu część danych osobowych. Ta strona pokazuje, jak włączyć lub zatrzymać ten ruch i co maskowanie przeoczy.

![Strona przetwarzania z bieżącym AI, przetwarzaniem w chmurze i ustawieniami obrazów](shot:settings-ai "Ustawienia › Przetwarzanie")

## Włącz lub zatrzymaj przetwarzanie w chmurze

Claude Code i Codex nie działają, dopóki nie zezwolisz na przetwarzanie w chmurze.

1. Otwórz Ustawienia › Przetwarzanie.
2. Przy pozycji **Wykonawca tekstu** wybierz **Zmień** i wskaż AI.
3. Przeczytaj, gdzie są przechowywane notatki, co otrzymuje AI i co jest usuwane.
4. Wybierz **Zezwól i użyj**.

Zezwolenie obejmuje Claude Code i Codex we wszystkich miejscach, które z nich korzystają. Aby je wycofać, wybierz **Wyłącz** w sekcji **Przetwarzanie w chmurze**. Nowe notatki i odpowiedzi nie mogą wtedy powstawać z ich pomocą, dopóki nie zezwolisz ponownie. Zamiast tego możesz przełączyć się na **Ivy na tym Macu**.

**Przejrzyj** obok pozycji **Zapytanie próbne** w każdej chwili pokazuje bieżącą drogę.

## Co jest zawsze usuwane

IndexOne szuka tych wzorców i zastępuje je przed wysłaniem:

- adresy e-mail
- numery telefonów
- numery kart
- numery kont bankowych

Prawdziwe wartości są wstawiane z powrotem do notatki lub odpowiedzi na Twoim Macu. Daty i kwoty są wysyłane, bo potrzebuje ich podsumowanie.

Dotyczy to Claude Code, Codex, [własnego serwera AI](/docs/local-ai-server/) na innym komputerze i wyszukiwań w połączonych usługach. Z Ivy na tym Macu nic nie jest wysyłane, więc nic nie jest usuwane.

Ivy w sieci działa inaczej: Twoje nagrania trafiają na serwery IndexOne w niezmienionej postaci. Zobacz [Co opuszcza Twojego Maca](/docs/data-flow/).

## Imiona i nazwiska

> [!WARNING]
> W wersji 3.42 nie można pobrać modelu maskowania imion, więc nie da się włączyć tego maskowania po raz pierwszy. Licz się z tym, że imiona i nazwiska trafią do zewnętrznego AI. Jeśli jakieś nazwisko nie może opuścić Twojego Maca, użyj Ivy na tym Macu.

Maskowanie imion nadal działa na komputerach Mac, które mają już model. Znajduje imiona i nazwiska w tekstach po polsku i angielsku, ale niektóre może pominąć. Przełącznik to **Ukrywaj e-maile i nazwy przed wysłaniem** w Ustawienia › Przetwarzanie. Adresy e-mail są usuwane niezależnie od tego, czy jest włączony.

Na tych komputerach maskowanie jest wstrzymane podczas nagrywania. Pytanie zadane w tym czasie zostaje wstrzymane. Wybierz **Wyślij bez maskowania imion**, aby mimo to je wysłać, albo zachowaj je do końca nagrania.

## Obrazy

Tekst na obrazach jest odczytywany na Macu i wysyłany razem z tekstem notatki, po usunięciu tych samych wzorców.

Same obrazy zostają na Macu, chyba że włączysz **Wysyłaj obrazy z notatek do modelu AI**, co działa z Claude Code, albo zezwolisz na obrazy z importowanego wideo. Niczego wewnątrz obrazu nie da się zamaskować, w tym twarzy, pisma odręcznego ani nazwisk na slajdzie.

## Sprawdź, co zostało usunięte

Przełącz się na **Na tym Macu** i otwórz Ustawienia › Wywołania modeli. **Usunięte wzorce** pokazują sumę. **Szczegóły** przy wywołaniu podają, ile adresów e-mail, numerów telefonów, kart i nazwisk usunięto, i informują, gdy nazwiska nie zostały zamaskowane.

## Czego maskowanie nie potrafi

Maskowanie ukrywa wzorce. Nie czyni tekstu anonimowym: stanowiska, nazwy firm, projekty i sama historia nadal mogą wskazywać na konkretną osobę. Nietypowo zapisany numer też może się prześlizgnąć. W przypadku wrażliwych spotkań pracuj w miejscu „Na tym Macu” z Ivy na tym Macu.
