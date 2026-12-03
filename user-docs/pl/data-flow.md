---
title: Co opuszcza Twojego Maca
description: Co IndexOne trzyma na Macu, trzy małe komunikaty wysyłane domyślnie i co wychodzi tylko na Twoje życzenie, wraz ze sposobem wyłączenia każdego z nich.
keywords: prywatność, przepływ danych, sieć, sprawdzanie aktualizacji, statystyki użycia, telemetria, logowanie, chmura, offline, co opuszcza maca
---

IndexOne jest zbudowany tak, aby przede wszystkim działać na Twoim Macu. Ta strona wymienia każdy rodzaj ruchu sieciowego w IndexOne: co nigdy nie opuszcza Maca, trzy małe komunikaty wysyłane domyślnie i wszystko, co wychodzi dopiero po Twoim wyborze.


O planach chmurowych i limitach przeczytasz w [Plany i rozliczenia](/docs/plans-and-billing/). Standardowa zawartość w chmurze jest przechowywana i przetwarzana na serwerach, które operator może odczytać, bez szyfrowania end-to-end. Lokalne blokady na Macu tego nie zmieniają. Maskowanie wzorców nie jest pełną anonimizacją.

## Zostaje na tym Macu

Dopóki pracujesz w **On this Mac** i jako AI masz **Ivy on this Mac**, Twoja zawartość nie opuszcza Maca:

- Dźwięk nagrań i wideo z ekranu, jeśli nagrywasz ekran.
- Transkrypcje. Whisper transkrybuje na tym Macu.
- Notatki, spotkania, zadania, przypomnienia oraz osoby i tematy, które IndexOne w nich znajduje.
- Odpowiedzi od Ivy działającej na tym Macu i indeks wyszukiwania stojący za funkcją Ask.
- Klucze szyfrujące Twoją bibliotekę i zablokowane foldery.

Lokalny serwer MCP, który pozwala aplikacjom AI na Twoim Macu czytać IndexOne, również działa na tym Macu. Zobacz [MCP](/docs/mcp/).

## Wychodzi domyślnie

Trzy małe komunikaty są wysyłane bez Twojego udziału. Żaden z nich nie zawiera spotkań, notatek, transkrypcji ani nagrań, a sprawdzanie aktualizacji i statystyki użycia możesz wyłączyć. Sprawdzanie wersji kończy się razem ze sprawdzaniem aktualizacji, chyba że na tym Macu kiedykolwiek zalogowano jakieś konto.

| Co | Dokąd trafia | Co wysyła | Jak to wyłączyć |
| --- | --- | --- | --- |
| Sprawdzanie aktualizacji | GitHub, gdzie publikowany jest IndexOne | Zapytanie o najnowszą wersję IndexOne. Bez spotkań, notatek i danych konta | Settings › Privacy & Security › Update check › **Check for updates on launch** |
| Sprawdzanie wersji | Serwer IndexOne | Przy uruchomieniu, a potem co godzinę: pytanie, czy Twoja wersja jest nadal obsługiwana, wraz z wersją aplikacji. Bez spotkań, notatek i danych konta | Działa, dopóki **Check for updates on launch** jest włączone. Jeśli na tym Macu kiedykolwiek zalogowano jakieś konto, działa dalej mimo wyłączonego przełącznika |
| Statystyki użycia | Serwer IndexOne | Raz dziennie: losowy identyfikator instalacji, wersja aplikacji, wersja macOS, typ procesora, język systemu i informacja, czy jesteś zalogowany | Settings › Privacy & Security › Usage statistics › **Send anonymous usage statistics** |

Sprawdzanie aktualizacji działa raz przy uruchomieniu. Sprawdzanie wersji działa przy uruchomieniu, a potem co godzinę, i pyta serwer IndexOne tylko o to, czy używana przez Ciebie wersja jest nadal obsługiwana. Przy wyłączonym sprawdzaniu aktualizacji przycisk **Check for updates** w Settings › About nadal działa, bo to Ty o to prosisz. Gdy zgodzisz się na aktualizację, IndexOne pobiera ją z publicznej strony wydań na GitHubie i przed instalacją sprawdza jej podpis. Zobacz [Instalacja i aktualizacje](/docs/install-and-updates/).

Statystyki użycia są wysyłane po raz pierwszy krótko po uruchomieniu, a potem najwyżej raz dziennie. Gdy przełącznik jest wyłączony, nic nie jest wysyłane.

> [!NOTE]
> Jeśli jesteś zalogowany na swoje konto IndexOne, codzienny komunikat o użyciu jest wysyłany z logowaniem Twojego konta, tak jak inne zapytania do konta. Wyłącz przełącznik, jeśli nie chcesz, aby był wysyłany.

## Wychodzi tylko na Twoje życzenie

Wszystko poniżej dzieje się dopiero wtedy, gdy to włączysz, zalogujesz się lub naciśniesz przycisk.

| Co wybierasz | Co opuszcza Twojego Maca | Dokąd trafia |
| --- | --- | --- |
| Logowanie | Twoje dane logowania albo logowanie przez Apple, Google lub GitHub | Serwer IndexOne |
| Zapis w przestrzeni Personal lub organizacji | Spotkanie lub notatka, z nagraniem, transkrypcją, notatką i plikami | Twoje konto IndexOne |
| Ivy w sieci | Nagrania i pytania, potrzebne do transkrypcji, notatki i odpowiedzi; w przypadku Study notes i pytań o obrazy także wybrane obrazy lub klatki wideo | Serwery IndexOne i jego dostawca modeli AI |
| Claude Code lub Codex | Transkrypcje, notatki i pytania, z wcześniej usuniętymi danymi osobowymi | Anthropic (Claude Code) lub OpenAI (Codex), przez program na Twoim Macu |
| Lokalny serwer AI na innym komputerze | Tekst spotkania, z wcześniej usuniętymi danymi osobowymi | Tylko adres, który wpisałeś i potwierdziłeś |
| Obrazy w notatkach | Do czterech obrazów na pytanie albo do 36 klatek nagrania ekranu na notatkę | Claude Code |
| Obrazy z importowanego wideo | Klatki wideo, odczytywane, aby umieścić w notatce do 45 zrzutów ekranu, tylko jeśli zezwolisz na to dla danego wideo | Claude Code lub Codex |
| Konektory | Twoje zapytanie wyszukiwania, z wcześniej usuniętymi danymi osobowymi | Brave, Jira, Slack, Notion lub ClickUp |
| Wtyczki i umiejętności Ivy | Twoja prośba o przeglądanie, instalację lub włączenie | Twoje konto IndexOne |
| Opinie | Twoje zgłoszenie oraz zrzut ekranu, obrazy i szczegóły techniczne, które zostawisz załączone | Serwer IndexOne |
| Raporty błędów | Tylko jeśli się zgodzisz: typ błędu, miejsce w kodzie, wersja aplikacji i systemu, szablon ekranu i losowy numer raportu. Bez spotkań, notatek, tekstu błędu, konta ani e-maila. Wyłączysz to w Settings › Privacy & Security | Serwer IndexOne |
| Pobieranie modeli | Żądanie pobrania. Bez treści spotkań | Hugging Face |

### Przestrzenie osobiste i organizacji

Przełącznik przestrzeni na górze paska bocznego ma pozycje **On this Mac**, **Personal** i Twoje organizacje. On this Mac istnieje tylko na Twoim Macu. Przestrzenie Personal i organizacji znajdują się na Twoim koncie IndexOne, więc ich zawartość jest przechowywana na serwerach IndexOne. Zobacz [Organizacje](/docs/organizations/).

Personal i każda organizacja, do której należysz, trzymają też zaszyfrowaną kopię na tym Macu, więc otwierają się bez połączenia z siecią. Zmiany zrobione offline są wysyłane, gdy znów jesteś online. Aby wyjąć nagranie z organizacji, wybierz **Move to On this Mac** w menu spotkania; od tej chwili zostaje ono tylko na tym Macu.

### Gdzie działają przestrzenie w chmurze

Serwery i bazę danych IndexOne hostujemy w Unii Europejskiej (AWS, Szwecja). W domyślnym trybie Ivy w chmurze tekst potrzebny do zadania trafia do Anthropic, który może go przetwarzać poza EOG. W przypadku Study notes i pytań o obrazy trafiają tam też wybrane obrazy lub klatki wideo. Szczegóły znajdziesz w [Polityce prywatności](https://app.index-one.io/legal/polityka-prywatnosci.html).

### AI w chmurze

Każda przestrzeń robocza ma jedno ustawienie AI w Settings › AI Models › AI in this workspace. **Ivy on this Mac** i Local AI server na tym Macu zachowują wszystko tutaj. Te wybory wysyłają treści poza Maca:

- **Ivy on the web** (Personal i organizacje): nagrania trafiają na serwery IndexOne, które tworzą transkrypcję, notatkę i odpowiedzi. W przypadku Study notes i pytań o obrazy wybrane obrazy lub klatki wideo trafiają też do dostawcy modeli AI.
- **Claude Code** i **Codex**: nagrania są transkrybowane na tym Macu. Transkrypcja, notatki i pytania trafiają do Anthropic lub OpenAI przez program `claude` lub `codex` na Twoim Macu. Adresy e-mail, numery kart i kont bankowych oraz numery telefonów są wcześniej usuwane, a także imiona i nazwiska, jeśli włączysz ich maskowanie.

Claude Code i Codex pozostają wyłączone, dopóki raz nie zezwolisz na przetwarzanie w chmurze w Settings › Privacy & Security › Cloud processing. Pytanie Ivy w sieci wymaga tej samej zgody. W [Redakcji danych i przetwarzaniu w chmurze](/docs/redaction/) znajdziesz, co jest usuwane i jak zobaczyć, co wysłano.

### Local AI server

Local AI server pod adresem `localhost` na tym Macu zachowuje wszystko tutaj. Serwer pod każdym innym adresem jest używany dopiero po potwierdzeniu przez Ciebie dokładnie tego adresu, dostaje takie samo usuwanie danych jak dostawca w chmurze, a IndexOne łączy się tylko z adresem, który wpisałeś. Zobacz [Local AI server](/docs/local-ai-server/).

### Konektory

Wyszukiwanie w sieci, Jira, Slack, Notion i ClickUp w Settings › Connectors są domyślnie wyłączone. Każdy z nich prosi o jednorazową zgodę, zanim cokolwiek wyśle, i wysyła tylko Twoje zapytanie wyszukiwania, wcześniej oczyszczone z danych, nigdy Twoje notatki ani transkrypcje. Ich klucze i tokeny zostają w Keychain na Twoim Macu.

### Wtyczki i umiejętności Ivy

Przeglądanie, instalowanie i włączanie wtyczek oraz umiejętności Ivy wymaga Twojego konta IndexOne. Po zainstalowaniu wtyczki działają dalej, gdy Mac jest offline. Zobacz [Wtyczki](/docs/plugins/) i [Umiejętności Ivy](/docs/ivy-skills/).

### Opinie

**Send feedback** wysyła zespołowi IndexOne Twój tytuł i tekst. Twoje notatki, nagrania i transkrypcje nigdy nie są załączane. Zrzut ekranu okna, dodane przez Ciebie obrazy i szczegóły techniczne (wersja aplikacji i systemu, ekran, na którym byłeś, język i ewentualny kod błędu) są wysyłane tylko wtedy, gdy zostawisz je w zgłoszeniu. Zrzut ekranu pokazuje wszystko, co jest w oknie, więc sprawdź go przed wysłaniem. Zobacz [Opinie](/docs/feedback/).

### Pobieranie modeli

Modele Whisper, Ivy, wykrywania mówców, wyszukiwania semantycznego i maskowania imion i nazwisk są pobierane z Hugging Face, gdy je konfigurujesz albo gdy funkcja po raz pierwszy ich potrzebuje. Pobieranie nie wysyła żadnej treści spotkań.

## Zobacz, co wysłano

Analytics ma panel **What leaves this Mac**. Dla ostatnich 7, 30 lub 90 dni pokazuje wywołania chmury, wysłane tokeny, to, co usunięto przed wysłaniem, oraz każde ostatnie wywołanie z jego miejscem docelowym i modelem. Zobacz [Wykresy i analityka](/docs/graph-and-analytics/).
