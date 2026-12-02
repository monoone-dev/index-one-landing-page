---
title: Przewodnik po Settings
description: Każda sekcja Settings w IndexOne w kolejności, w jakiej pokazuje je pasek boczny, z informacją, co zawiera i gdzie przeczytać więcej.
keywords: ustawienia, preferencje, plan i użycie, rozliczenia i miejsca, usuwanie konta, wygląd, przezroczystość okna, surface, dźwięk, transkrypcja, pamięć, notatki, modele ai, ivy, konektory, konto, prywatność, importy, kopie zapasowe, health check, developer, opinie, o aplikacji
---

Settings otwiera się nad aplikacją, a jego sekcje są na pasku bocznym po lewej. Pole **Search** na górze paska bocznego znajduje każde ustawienie po nazwie. Ta strona omawia sekcje w kolejności, w jakiej pokazuje je pasek boczny.

## General i Appearance

- **General**: **Run setup again** otwiera ponownie konfigurację pierwszego uruchomienia. Twoje obecne ustawienia są zachowane i wstępnie wypełnione.
- **Appearance**: **App language** (domyślnie System, zmiana przeładowuje okno), **Light & dark** (Light, Dark lub System), **Window transparency**, **Accent color** (domyślnie Blue, albo Warm orange, Teal, Green, Orange lub Pink) oraz miejsce **Formatting toolbar** edytora notatek (**Top bar** lub **Dock**).

IndexOne ma jeden wygląd, nazwany Surface, na Macu i w sieci. Starsze wyglądy Studio, Paper i Minimalist usunięto w [3.16](/changelog/#v3.16.0). Okno na Macu jest półprzezroczyste nad paskiem bocznym. Window transparency określa, ile Twojego pulpitu prześwituje przez matowe szkło: 0% to najbardziej matowe. Gdy w macOS włączone jest „Reduce transparency”, okno staje się nieprzezroczyste.

## Capture

- **Audio & Capture**: mikrofon, **Capture system audio**, **Smart speech detection**, **Keep high-fidelity masters**, **Split "Others" into individual speakers**, **Recognise speakers across meetings**, **Remove speaker echo from recordings** i **Voice trigger**. Zobacz [Nagrywanie](/docs/recording/).
- **Transcription**: język transkrypcji (Auto-detect lub stały język), model Whisper, który działa na tym Macu i jest pobierany raz, oraz opcjonalny **Custom model file**.
- **Storage**: ile dysku zajmują Twoje nagrania na tym Macu, limit pamięci, automatyczne usuwanie starych nagrań, **Free up space now** i nagrania do odzyskania. Zobacz [Pamięć](/docs/storage/).

## Notes & AI

- **Notes**: jak pisane i porządkowane są notatki ze spotkań: **Summary style** i własne szablony, sposób użycia **Your typed notes**, język notatek, **Workspace glossary**, **Flag potentially unsupported claims** i **Automatic filing**. Zobacz [Notatki](/docs/notes/).
- **AI Models**: kto tworzy transkrypcje, notatki i odpowiedzi w każdej przestrzeni, pobieranie Ivy on this Mac i Local AI server. Zobacz [AI w każdej przestrzeni roboczej](/docs/ai-models/) i [Lokalny serwer AI](/docs/local-ai-server/).
- **Ivy**: co robi Twój asystent i co pamięta: asystent głosowy na spotkaniu i proaktywne podpowiedzi, asystent notatek, pamięć między spotkaniami, indeks wyszukiwania, cotygodniowy audyt sejfu i to, jak długo Ivy działająca na urządzeniu pozostaje załadowana. Zobacz [Ivy](/docs/ivy/).
- **Connectors**: narzędzia, do których Ivy może sięgać (wyszukiwanie w sieci, Jira, Slack, Notion i ClickUp, każde wyłączone, dopóki nie zezwolisz), **AI connections** dla Claude Code i Codex oraz **Local server for Claude**. Zobacz [Co potrafi Ivy](/docs/ivy-tools/) i [Lokalny serwer MCP](/docs/mcp/).

## Plugins

Ta grupa pojawia się tylko wtedy, gdy w miejscu, w którym pracujesz, włączona jest wtyczka z ustawieniami, na przykład **Screen recording**, **Languages** lub **Study notes**. Ustawienia każdej wtyczki to tu osobna sekcja. Instalowanie i usuwanie wtyczek odbywa się na ekranie Plugins. Zobacz [Wtyczki](/docs/plugins/).

## Organization

- **Plan and usage** i **Billing and seats**: Twój plan, jaka część jego limitów została zużyta, oraz miejsca organizacji. Plan kupujesz i zmieniasz w aplikacji internetowej. Zobacz [Plany i rozliczenia](/docs/plans-and-billing/).
- **Account**: bez zalogowania to sam formularz logowania. Po zalogowaniu pokazuje konto, z którego korzystasz, z przyciskiem **Sign out**. Wymienia też wszystkie **Old shared links** z wycofanego udostępniania, aby można było je zatrzymać. Aby usunąć konto, zaloguj się do IndexOne w sieci i wybierz **Delete account** w Settings › Account.
- **Organization**: pojawia się, gdy w przełączniku przestrzeni wybrana jest organizacja. Ma karty General (nazwa, AI processing, dostęp), Members, Spaces & access i Storage, a także kartę dla każdej wtyczki zainstalowanej w organizacji. Zobacz [Organizacje](/docs/organizations/).

## Privacy & Data

- **Cloud storage**: pojawia się, gdy jesteś zalogowany. Wszystko, co nagrałeś lub przesłałeś na swoje konto IndexOne, w każdej przestrzeni i organizacji. Zobacz [Pamięć](/docs/storage/).
- **Privacy & Security**: **App lock**, to, co jest usuwane, zanim tekst wyjdzie (w tym maskowanie nazw), zgoda na przetwarzanie w chmurze, obrazy w notatkach, zablokowane foldery, sprawdzanie aktualizacji i **Send anonymous usage statistics**. Zobacz [Blokada aplikacji](/docs/app-lock/), [Redakcja danych](/docs/redaction/) i [Co opuszcza Twojego Maca](/docs/data-flow/).
- **Imports**: sprowadź notatki z Notion, Obsidian, plików Markdown i Apple Notes, przywróć kopię zapasową IndexOne i przenoś foldery do IndexOne w sieci i z niego. Zobacz [Importy i eksport](/docs/imports-and-export/).
- **Backups**: zapisz wszystko jako zwykły Markdown, z możliwością przywrócenia w IndexOne. Zobacz [Kopie zapasowe i Health Check](/docs/backups/).
- **Health Check**: czy wszystko, czego potrzebuje IndexOne, działa. Zobacz [Kopie zapasowe i Health Check](/docs/backups/#health-check).
- **Developer**: tryb dewelopera i dziennik aplikacji. Zobacz [Tryb dewelopera i diagnostyka](/docs/diagnostics/).

## Help

- **Feedback**: zgłoszone przez Ciebie błędy i wysłane pomysły, wraz ze statusem i odpowiedziami zespołu. Zobacz [Wyślij opinię](/docs/feedback/).
- **About**: używana wersja, **Check for updates** i instalowanie aktualizacji oraz modele open source używane przez IndexOne. Zobacz [Instalacja i aktualizacje](/docs/install-and-updates/).
