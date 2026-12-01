---
title: Lokalny serwer MCP i aplikacje AI
description: Pozwól Claude i innym aplikacjom AI czytać Twoje spotkania: serwer MCP tylko do odczytu na Macu i zdalny dla przestrzeni w chmurze, z osobistym tokenem.
keywords: mcp, serwer lokalny, zdalny mcp, token mcp, claude desktop, claude code, aplikacje ai, konfiguracja, token bearer, tylko do odczytu, przestrzenie robocze, organizacje, przewodnik dla agenta, pakiet umiejętności, vault skills
---

IndexOne może uruchomić na Twoim Macu mały serwer, który pozwala aplikacjom AI, takim jak Claude Desktop i Claude Code, czytać Twoje spotkania i notatki. Korzysta z MCP, czyli Model Context Protocol. Serwer jest tylko do odczytu, nasłuchuje wyłącznie na tym Macu i jest wyłączony, dopóki go nie włączysz.

## Czym jest ten serwer

- **Tylko lokalnie.** Nasłuchuje pod adresem `127.0.0.1:8765`. Nic na nim nie jest dostępne z internetu, a żądania kierowane do jakiejkolwiek innej nazwy hosta są odrzucane.
- **Tylko do odczytu.** Aplikacja AI może przeszukiwać i czytać Twoje spotkania, ale nigdy ich zapisywać ani zmieniać.
- **Chroniony kluczem.** Każde żądanie musi zawierać prywatny klucz z Twojej konfiguracji.
- **O dalszym losie danych decyduje podłączona aplikacja.** Serwer odpowiada tylko na tym Macu, ale aplikacja AI, która czyta Twoje spotkania, może wysłać przeczytane treści do własnego modelu w chmurze. Podłączaj tylko aplikacje, którym powierzasz te treści.
- **Szanuje blokady.** Spotkania w zablokowanym folderze pozostają ukryte przed aplikacjami AI, chyba że odblokujesz ten folder w IndexOne, a kopie Personal i Twoich organizacji nie są czytelne, gdy sam IndexOne jest zablokowany. Zobacz [Model blokad](/docs/lock-model/).

Aplikacje AI mogą przeszukiwać spotkania, transkrypcje, notatki i zaimportowane dokumenty, według słów lub według znaczenia; czytać notatkę, transkrypcję i tematy spotkania; wyświetlać otwarte zobowiązania; budować podsumowanie wszystkiego o danej osobie lub projekcie; oraz przeglądać Twoje przestrzenie robocze, foldery notatek, projekty i zadania organizacji.

## Włączanie

1. Otwórz Settings › Connectors i znajdź **Local server for Claude**.
2. Włącz **Turn on the local server**. Claude Desktop i Claude Code mogą się połączyć tylko wtedy, gdy jest włączony.
3. W sekcji **Config** wybierz **Copy config**.
4. Dodaj ją do konfiguracji Claude, a potem uruchom Claude ponownie.

Skopiowana konfiguracja wygląda tak, z Twoim własnym kluczem w miejscu symbolu zastępczego:

```json
{
  "mcpServers": {
    "index-one": {
      "type": "http",
      "url": "http://127.0.0.1:8765",
      "headers": {
        "Authorization": "Bearer <your-token>"
      }
    }
  }
}
```

> [!WARNING]
> Konfiguracja zawiera prywatny klucz do Twojego lokalnego serwera. Każdy, kto go ma, może czytać Twoje spotkania, więc zachowaj go dla siebie i nigdy nie wklejaj go do zgłoszenia ani na czat.

Jeśli karta informuje, że inna aplikacja używa portu, zamknij tę aplikację. IndexOne połączy się sam, bez ponownego uruchamiania.

## Wybierz, które przestrzenie mogą czytać aplikacje AI

W sekcji **Workspaces Claude can read** każda przestrzeń ma własny przełącznik: On this Mac (notatki i spotkania przechowywane na tym Macu), Personal i każda z Twoich organizacji.

- On this Mac i Personal są włączone, dopóki ich nie wyłączysz.
- **Organizacje są wyłączone**, dopóki ich nie włączysz.
- Aplikacja AI czyta organizację tylko wtedy, gdy w swoim żądaniu poda jej nazwę.

Jeśli aplikacja AI korzystała z organizacji przed [3.17](/changelog/#v3.17.0), włącz tę organizację ponownie.

## Programy uruchamiane przez IndexOne

Zanim IndexOne uruchomi program w Twoim imieniu, na przykład nową ścieżkę do Claude Code ustawioną w Settings › Connectors, prosi Cię o potwierdzenie w oknie, które podaje nazwę programu. Jeśli odmówisz, nic się nie uruchomi.

## Zdalny MCP dla przestrzeni w chmurze

Przestrzenie Personal i organizacji znajdują się w IndexOne w sieci i mają własny serwer MCP tylko do odczytu pod adresem `https://api.index-one.io/mcp`. Działa bez aplikacji na Maca.

1. W IndexOne w sieci otwórz Settings › Connectors i utwórz osobisty token MCP. Wybierz, które organizacje może czytać i kiedy wygasa.
2. Skopiuj token. Jest pokazywany tylko raz.
3. Dodaj serwer do swojej aplikacji AI razem z tokenem. Na przykład w Claude Code:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

- Czyta spotkania, transkrypcje, notatki, dokumenty, osoby i zobowiązania, które możesz czytać w tych przestrzeniach, i nigdy niczego nie zapisuje.
- Treści, których nie możesz otworzyć, oraz przestrzenie z wyłączonym przetwarzaniem AI pozostają dla niego niewidoczne.
- Organizacja jest czytelna tylko wtedy, gdy jej właściciele i administratorzy zezwalają na dostęp przez MCP. W nowej organizacji jest on wyłączony.
- Usuń lub wygeneruj ponownie token w Settings › Connectors, aby natychmiast odciąć aplikację.

> [!WARNING]
> Każdy, kto ma token, może czytać treści, na które on pozwala. Zachowaj go dla siebie i nigdy nie wklejaj go do zgłoszenia ani na czat.

## Naucz swojego agenta IndexOne

Jeśli używasz Claude Code lub innego agenta na swoich notatkach, daj mu dwa publiczne przewodniki z repozytorium IndexOne. Opisują one konwencje notatek IndexOne i każde narzędzie MCP, dzięki czemu agent pyta serwer zamiast przeszukiwać pliki:

- Przewodnik dla agenta: [use-with-your-agent.md](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)
- Pakiet umiejętności: [vault-skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)
