---
title: Połącz aplikacje AI przez MCP
description: Pozwól Claude, Codex lub innej aplikacji AI czytać spotkania i notatki z IndexOne przez serwer na Macu albo token dla przestrzeni w chmurze.
keywords: mcp, moi agenci, lokalny serwer mcp, zdalny mcp, claude desktop, claude code, codex, cursor, token, bearer, zakres odczytu, dostęp agentów
---

Claude, Codex, Cursor i inne aplikacje obsługujące MCP mogą przeszukiwać i czytać Twoje spotkania i notatki w IndexOne. Niczego nie mogą zmienić. Do tego, co jest na Macu, użyj lokalnego serwera, a do Osobistych i organizacji w chmurze tokena.

## Połącz aplikację na Macu

1. W aplikacji na Maca otwórz Ustawienia › Moi agenci.
2. W sekcji **Lokalny serwer MCP** wybierz **Uruchom**. W nowej instalacji serwer jest wyłączony.
3. Wybierz **Kopiuj konfigurację**.
4. Wklej ją do konfiguracji MCP swojej aplikacji AI i uruchom tę aplikację ponownie.

> [!WARNING]
> Połączona aplikacja może wysyłać to, co czyta, do swojego dostawcy AI. Łącz tylko aplikacje, którym powierzasz swoje spotkania.

Skopiowana konfiguracja ma Twój klucz w miejscu `<your-token>`:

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

Klucz otwiera Twoje spotkania każdemu programowi na Macu, który go ma, więc trzymaj go w tajemnicy. Serwer nasłuchuje tylko na Twoim Macu i nie można się z nim połączyć z internetu. Działa, gdy działa IndexOne.

Jeśli karta informuje, że z portu korzysta inna aplikacja, zamknij ją. IndexOne połączy się wtedy sam.

## Wybierz, co aplikacja może czytać

**Zakres odczytu** na tej samej karcie ma dwie opcje:

- **Na tym Macu** ogranicza aplikacje do tego, co trzymasz na tym Macu.
- **Wybrane miejsca** daje każdemu miejscu osobny przełącznik.

Na tym Macu i Osobiste są włączone, dopóki tego nie zmienisz. Organizacje są wyłączone, dopóki ich nie włączysz, a aplikacja czyta organizację tylko wtedy, gdy poprosi o nią z nazwy.

Zablokowane foldery, notatki i spotkania pozostają ukryte przed aplikacjami, dopóki ich nie odblokujesz. Gdy sam IndexOne jest zablokowany, aplikacje nie mogą niczego czytać. Zobacz [Blokada aplikacji i folderów](/docs/app-lock/).

## Połącz aplikację z miejscami w chmurze

To działa bez aplikacji na Maca. Adres serwera to `https://api.index-one.io/mcp`.

1. W [aplikacji w przeglądarce](https://app.index-one.io/) otwórz Ustawienia › Moi agenci i wybierz **Nowy token**.
2. Nazwij go, wskaż, które miejsca może czytać i kiedy wygasa, a potem wybierz **Utwórz token**.
3. Skopiuj konfigurację dla **Claude Code**, **Codex** lub **Cursor i inne**. Token jest pokazywany tylko raz.

Dla Claude Code polecenie wygląda tak:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

Aplikacja widzi tylko przestrzenie, które możesz otworzyć. **Zmień** edytuje nazwę tokena i miejsca, **Odnów** zastępuje token, a **Unieważnij** natychmiast odcina każdą aplikację, która z niego korzysta.

## Zezwól na agentów w organizacji

Właściciele i administratorzy decydują, czy tokeny mogą czytać organizację. Otwórz Ustawienia › Agenci organizacji i przy pozycji **Zdalny MCP** użyj **Włącz** lub **Wyłącz**. **Ostatnie odczyty** na tej samej stronie pokazują, kto czytał organizację przez agenta, jakim narzędziem i kiedy. To ustawienie nie zmienia lokalnego serwera na niczyim Macu.

## Naucz agenta, czym jest IndexOne

[Przewodnik dla agenta](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md) i [pakiet umiejętności](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills) opisują dostępne narzędzia, dzięki czemu agent wie, kiedy pytać IndexOne.

Aby Ivy czytała z innych usług, zobacz [Z czego Ivy korzysta i co pamięta](/docs/ivy-tools/).
