---
title: Poznaj Ivy
description: Ivy to asystent AI w IndexOne. Pytaj o swoje spotkania i notatki, zobacz źródła każdej odpowiedzi i korzystaj z niego podczas nagrywania.
keywords: ivy, ask ivy, asystent, pytania, źródła, historia rozmów, przypięte notatki, zakres, przestrzenie, model, qwen, okno kontekstu, na żywo, podczas spotkań, fraza wywołująca, podpowiedzi proaktywne
---

Ivy to asystent AI w IndexOne. Pisze notatki ze spotkań, odpowiada na pytania o wszystko, co nagrałeś i napisałeś, i pracuje w edytorze notatek. Każda odpowiedź opiera się na Twoich spotkaniach i notatkach i pokazuje, skąd pochodzi.

![Ask Ivy z odpowiedzią, jej źródłami Sources i historią rozmów po prawej](shot:ask "Ask Ivy: odpowiedź, jej źródła i Twoje wcześniejsze rozmowy obok siebie")

## Jakie AI uruchamia Ivy

Każde miejsce (On this Mac, Personal lub organizacja) ma jedno ustawienie AI w Settings › AI Models. Jest ono używane do notatek, Ask, tłumaczeń i wszystkiego innego, co Ivy tam robi:

- **Ivy on this Mac**: model działający na Twoim Macu. Nic go nie opuszcza. To ustawienie domyślne.
- **Ivy on the web**: dla Personal i organizacji, Ivy działa na serwerze IndexOne.
- **Claude Code** lub **Codex**: Twoje własne narzędzie AI w chmurze. Tekst jest oczyszczany z danych wrażliwych na Twoim Macu, zanim zostanie wysłany.
- **Local AI server**: model, który uruchamiasz sam, na przykład w Ollama lub LM Studio.

Settings › AI Models pokazuje dokładnie, który model pisze notatki i odpowiedzi, na przykład „Notes and answers: Qwen3 4B Instruct 2507 · Q4_K_M · 32K context”: model, jego kwantyzację i to, ile tekstu może przeczytać naraz. Jeśli Ivy on this Mac nie jest jeszcze pobrany albo Twój Mac nie ma dość pamięci, IndexOne mówi o tym i proponuje inny wybór. Zobacz [Modele AI](/docs/ai-models/) i [Local AI server](/docs/local-ai-server/).

## Ask Ivy

**Ask Ivy** na lewym pasku otwiera czat na całą stronę, obejmujący całą Twoją bibliotekę. Pytaj o decyzje, osoby odpowiedzialne, dalsze kroki lub cokolwiek innego w swoich spotkaniach i notatkach.

- **Odpowiada AI.** Pole wiadomości przypomina, że odpowiedzi pochodzą z systemu AI, więc ważne rzeczy sprawdzaj w źródłach.
- **Sources.** Pod każdą odpowiedzią lista **Sources** pokazuje spotkania i notatki, z których skorzystano, wraz z datami. Kliknij jedną z nich, aby ją otworzyć.
- **Historia.** Twoje rozmowy są wymienione obok czatu, od najnowszej, z przyciskiem **New chat** i polem wyszukiwania. Przeciągnij krawędź historii, aby zmienić jej szerokość; szerokość jest zapamiętywana na tym Macu.
- **Zakres.** Użyj **Sources** w polu pytania (**Scope to a note or meeting…**), aby przypiąć notatkę lub spotkanie, tak by Ivy odpowiadał tylko na ich podstawie.
- **Przestrzenie.** Tam, gdzie możesz otworzyć kilka przestrzeni, wybierz **All workspaces** albo jedną przestrzeń. Gdy Ivy czyta treści z Personal lub organizacji, każda odpowiedź podaje, z której przestrzeni pochodzi.

Ask czyta tylko to, co możesz otworzyć. Treści z zablokowanego folderu nie trafiają do odpowiedzi, dopóki go nie odblokujesz.

### Gdy przypięta notatka jest pusta

Jeśli każda przypięta przez Ciebie notatka jest pusta, Ivy przeszukuje Twoje pozostałe notatki tak jak przy zwykłym pytaniu, z tymi samymi zablokowanymi folderami i wyborem folderu. Jeśli nic nie pasuje, mówi, że przypięta notatka jest pusta. Jeśli pytasz z udostępnionej notatki, która jest pusta lub nie jest już dla Ciebie dostępna, Ivy mówi o tym, zamiast odpowiadać na podstawie Twoich notatek.

### Pytanie o jedno spotkanie lub notatkę

Spotkanie ma własny przycisk **Ask Ivy**. Odpowiada on na pytania o to spotkanie i wszystko, co z nim związane, ze źródłami, i podpowiada pytania, takie jak „What did we decide?” lub „Draft a follow-up message”. **Add to note** wstawia odpowiedź prosto do notatki spotkania. Notatka ma w taki sam sposób przycisk **Ask about this note**.

### Pytanie w organizacji

W Personal i organizacjach Ask przeszukuje przestrzenie, które możesz otworzyć, a rozmowy są zapisywane, więc możesz do nich wrócić. Przy Ivy on the web Ivy działa w chmurze i najpierw prosi o Twoją zgodę na przetwarzanie w chmurze. Gdy IndexOne wciąż przygotowuje organizację na tym Macu, Ask o tym informuje i pokazuje postęp. Zobacz [Organizacje](/docs/organizations/).

## Ivy podczas nagrywania

Ivy działa dalej podczas nagrywania:

- **Pytaj w trakcie spotkania.** Przycisk **Ask Ivy** na ekranie Record pyta o spotkanie do tej pory i wszystko, co z nim związane. Odpowiedź można dodać do notatki.
- **Dwa naraz.** Aby transkrypcja była na bieżąco, Ivy obsługuje podczas nagrywania najwyżej dwa zapytania. Jeśli zadasz trzecie, poprosi, byś spróbował za chwilę.
- **Wstrzymana praca.** Część pracy na urządzeniu, na przykład maskowanie imion i nazwisk, jest wstrzymywana na czas nagrywania, aby transkrypcja pozostała szybka. Jeśli pytanie do AI w chmurze by tego wymagało, Ivy zatrzymuje się przed wysłaniem czegokolwiek i oferuje **Send without name masking** dla tego jednego pytania albo **Ask after the recording**. Nic nie jest wysyłane bez maskowania bez Twojego wyboru.

Settings › Ivy › Live during meetings ma jeszcze dwie opcje:

- **In-meeting voice assistant**: Ivy nasłuchuje Twojej frazy wywołującej i odpowiada na pytania na żywo, na podstawie Twoich danych, ze źródłami. Jest domyślnie wyłączony i działa tylko z Ivy on this Mac; nic nie opuszcza Twojego Maca.
- **Proactive Ivy hints**: podczas nagrywania Ivy pokazuje kartę przypomnienia, którą możesz odrzucić, gdy rozmowa dotyka dawnego spotkania, otwartego zobowiązania lub znanego faktu. Działa w całości na Twoim Macu i pokazuje najwyżej jedną kartę na dwie minuty.

Transkrypcja na żywo oznacza też możliwe pytania drugiej strony, abyś mógł na nie odpowiedzieć, zanim chwila minie.

## Ivy w Twoich notatkach

Zaznacz tekst w notatce, a **Ask Ivy** (⌘J) zaproponuje dziewiętnaście działań, od Refine do Draft follow-up. Zobacz [Notatki i edytor](/docs/notes/#the-ivy-command-menu).

## Więcej o Ivy

- [Co potrafi Ivy](/docs/ivy-tools/): narzędzia do spotkań, konektory, pamięć, podsumowania i audyt zbioru notatek.
- [Umiejętności Ivy](/docs/ivy-skills/): kształtują sposób, w jaki Ivy pisze notatki i odpowiada.
- [Paragony](/docs/receipts/): jak twierdzenia w notatkach prowadzą z powrotem do nagrania.
- [Redakcja danych](/docs/redaction/): co jest usuwane, zanim tekst opuści Twojego Maca.
