---
title: Tryb dewelopera i diagnostyka
description: Włącz tryb dewelopera, aby czytać dziennik aplikacji IndexOne, filtrować go i zapisać pakiet diagnostyczny, gdy chcesz zbadać problem.
keywords: tryb dewelopera, dzienniki, dziennik aplikacji, pakiet diagnostyczny, debugowanie, awaria, rozwiązywanie problemów, przechowywanie, poprzednia sesja, pokaż w finderze
---

Tryb dewelopera jest domyślnie wyłączony. Włącz go, gdy coś poszło nie tak i chcesz zobaczyć, co aplikacja faktycznie zrobiła. Nie zmienia on niczego w tym, jak IndexOne nagrywa, transkrybuje i tworzy notatki.

## Włącz tryb dewelopera

W Settings › Developer włącz **Developer mode**. Na pasku bocznym pojawi się grupa **Developer mode** z dziennikiem aplikacji. Możesz też wybrać **Open logs** w wierszu **Logs** tej samej strony.

## Dziennik aplikacji

Dziennik to czytelna lista tego, co IndexOne robił podczas działania: etapy, liczby i błędy. Zawiera identyfikatory i nazwy etapów, nigdy tekst Twoich notatek, tekst transkrypcji, tytuły ani klucze.

- Przełączaj się między sesją **Current** a **Previous**. IndexOne zachowuje dziennik poprzedniej sesji, aby po ponownym uruchomieniu można było odczytać awarię, łącznie z ostatnimi słowami przebiegu, który się zawiesił.
- Filtruj według poziomu (**All**, **Errors**, **Warnings**, **Info**, **Debug**) albo według tekstu komunikatu.
- Kliknij wiersz, aby zobaczyć cały wpis z czasem, poziomem, celem, komunikatem i surowym tekstem, oraz przycisk **Copy entry**.
- Użyj **Auto-refresh**, **Refresh**, **Copy**, **Reveal in Finder** lub **Clear**.

## Jak długo dziennik jest przechowywany

Dziennik znajduje się tylko na tym Macu. Przeglądarka dziennika pokazuje ostatnie 24 godziny; starsze wpisy zostają tylko w pliku dziennika. Sam plik usuwa wpisy starsze niż siedem dni i nigdy nie rośnie powyżej 16 MB, zależnie od tego, który limit zadziała wcześniej, więc długa lub gadatliwa sesja nie zapełni dysku.

## Pakiet diagnostyczny

**Save diagnostics bundle** na stronie dziennika zapisuje jeden plik tekstowy obok dzienników; **Reveal in Finder** otwiera ten folder. Zawiera on:

- wersję aplikacji, system operacyjny i architekturę chipa
- ustawienia dziennika
- nazwy plików modeli mowy zapisanych na dysku
- wpisy dziennika bieżącej i poprzedniej sesji

Odczytuje tylko dzienniki i nazwy plików modeli, nigdy Twoje notatki, nagrania ani transkrypcje. Może jednak zawierać ścieżki plików z Twojego Maca, a te mogą zawierać Twoją nazwę użytkownika macOS.

> [!WARNING]
> Nie dołączaj pakietu diagnostycznego do publicznego zgłoszenia ani dyskusji. Opisz tam problem albo użyj [Send feedback](/docs/feedback/). Jeśli zespół będzie potrzebować pakietu, poprosi o niego prywatnie.

Plik zostaje na Twoim Macu. Opuszcza go tylko wtedy, gdy zdecydujesz się go wysłać.
