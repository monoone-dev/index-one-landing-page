---
title: Local AI server
description: Pozwól, aby model uruchomiony przez Ciebie w Ollama, LM Studio, oMLX lub llama.cpp pisał notatki i odpowiedzi IndexOne, na tym Macu lub w Twojej sieci.
keywords: local ai server, lokalny serwer ai, ollama, lm studio, omlx, llama.cpp, zgodny z openai, limit kontekstu, klucz api, keychain, test połączenia, wczytaj modele, serwer w sieci
---

Jeśli już uruchamiasz własne modele, IndexOne może z nich korzystać. Sekcja Local AI server pozwala, aby Ollama, LM Studio, oMLX, llama.cpp lub inny serwer zgodny z OpenAI pisał Twoje notatki i odpowiedzi Ivy. Domyślnie nadal działa Ivy; to zaawansowana opcja, która jest wyłączona, dopóki jej nie skonfigurujesz.

## Skonfiguruj

1. Otwórz Settings › AI Models i rozwiń **Local AI server (advanced)** na dole.
2. Wpisz **Address** serwera. Zwykle są to:

   | Serwer | Adres |
   | --- | --- |
   | Ollama | `http://localhost:11434` |
   | LM Studio | `http://localhost:1234` |
   | oMLX | `http://localhost:8000` |

3. Jeśli Twój serwer o to prosi, wpisz jego **API key (optional)**.
4. Wpisz nazwę w polu **Model** albo wybierz **Load models** i wskaż jeden z modeli, które oferuje serwer.
5. Ustaw **Context allowance**.
6. Wybierz **Test connection**, a potem **Save**.

Po zapisaniu sekcja pokazuje **On**, a **Local AI server** staje się jeszcze jednym wyborem w **AI in this workspace**. Wybierz go dla każdej przestrzeni roboczej, w której chcesz go używać; zobacz [AI w każdej przestrzeni roboczej](/docs/ai-models/). Aby przestać go używać, wybierz **Turn off**.

Transkrypcja nadal działa na tym Macu z Whisper. Serwer pisze notatki i odpowiedzi.

## Limit kontekstu

Limit kontekstu (context allowance) to ilość tekstu, jaką model może przeczytać naraz: jego okno kontekstu, tak samo jak `num_ctx` w Ollama. Najmniejsza wartość to 16K (16 384 tokenów), więc żądanie notatki zawsze się mieści; domyślnie jest to 32K.

- Ollama dostaje Twój limit kontekstu z każdym żądaniem.
- W przypadku innych serwerów wczytaj model z oknem o co najmniej takiej wielkości.

Długie spotkanie jest streszczane fragment po fragmencie, tak aby zmieściło się w limicie, zamiast być ucinane. Miejsce zostające na transkrypcję jest mierzone na podstawie rzeczywistego żądania, łącznie z wpisanymi przez Ciebie notatkami i powiązanymi notatkami. Jeśli serwer zatrzyma notatkę na limicie długości, IndexOne zgłasza ją jako niekompletną i jej nie zapisuje.

## Klucz API

Pole klucza API jest dla serwerów, które o niego proszą, na przykład oMLX z ustawionym kluczem API. Klucz jest przechowywany w Keychain na Twoim Macu, nigdy w ustawieniach IndexOne, i jest wysyłany tylko pod wpisany przez Ciebie adres. Jeśli zmienisz adres, wpisz klucz ponownie. **Remove key** go usuwa.

## Test connection

Gdy serwer odpowie, Test connection pokazuje model i czas odpowiedzi, na przykład „Connected · your-model answered in 850 ms”. Gdy coś pójdzie nie tak, mówi, co się stało:

| Komunikat | Co zrobić |
| --- | --- |
| Your local AI server didn't answer. | Sprawdź, czy działa oraz czy adres i port są poprawne. |
| Your local AI server asks for an API key. | Wpisz go w polu API key. |
| Your local AI server refused the API key. | Skopiuj klucz z ustawień serwera i wpisz go ponownie. |
| Your local AI server doesn't have this model. | Naciśnij Load models i wybierz jeden z oferowanych. |
| Your local AI server ran out of memory for this model. | Zmniejsz limit kontekstu albo wybierz mniejszy model. |
| Your local AI server redirected to another address. | Wpisz adres, na który przekierowuje. |
| Something answers at this address, but it isn't an Ollama or OpenAI-compatible AI server. | Sprawdź port. |
| Your local AI server answered with an error. | Przyczynę podaje jego własne okno lub dziennik. |

## Serwer na tym Macu lub w Twojej sieci

Dokąd trafia Twój tekst, zależy wyłącznie od adresu.

- **Na tym Macu** (`localhost`, `127.0.0.1` lub `::1`): nic nie opuszcza Twojego Maca. Wybór w przestrzeni roboczej brzmi „Nothing goes to an outside AI.”
- **Gdziekolwiek indziej w Twojej sieci**: IndexOne traktuje go jak zewnętrzne AI. Sekcja ostrzega, że tekst spotkań zostanie wysłany do tego hosta, a przed zapisaniem musisz zaznaczyć **Send meeting text to** ten host. Imiona i nazwiska są wcześniej maskowane; zobacz [Redakcja danych](/docs/redaction/).

IndexOne łączy się tylko z adresem, który wpisałeś i potwierdziłeś. Nie podąża za przekierowaniami i nie używa proxy ze środowiska, więc tekst spotkań i klucz API nigdy nie trafiają do innego hosta.

> [!NOTE]
> Starsze notatki napisane z użyciem dawnego dostawcy Ollama są oznaczone „Ollama on this Mac”. Sekcja Local AI server pojawiła się w [3.17.1](/changelog/#v3.17.1); klucze API i szczegółowe komunikaty testu w [3.17.2](/changelog/#v3.17.2).
