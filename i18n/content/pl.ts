import type { SiteContent } from './types'

const content: SiteContent = {
  meta: {
    home: {
      title: 'IndexOne — prywatne notatki ze spotkań z AI na Twoim Macu',
      description: 'Nagrywaj na Macu bez bota, transkrybuj na urządzeniu, pytaj Ivy i sprawdzaj notatki z nagraniem. Aby nagrać rozmówców, włącz dźwięk systemowy i zezwól na jego przechwytywanie w macOS. Za darmo na Macu; przestrzenie w chmurze otworzysz w każdej przeglądarce.',
    },
    features: {
      breadcrumb: 'Funkcje',
      title: 'Funkcje — transkrypcja spotkań, Ivy i notatki na Maca',
      description: 'Transkrypcja dwóch strumieni na Macu (przy włączonym przechwytywaniu dźwięku systemowego i udzielonym uprawnieniu w macOS), Ivy w trakcie rozmów, pytania o wszystkie spotkania, dowody, projekty, wtyczki, lokalne serwery AI i eksport do Markdown.',
    },
    privacy: {
      breadcrumb: 'Prywatność',
      title: 'Prywatność IndexOne — AI na urządzeniu i co opuszcza Maca',
      description: 'Transkrypcja i AI na urządzeniu, zaszyfrowane notatki i transkrypcje, blokady folderów Touch ID i firewall redakcyjny. Zobacz, co i kiedy wysyła każdy wybór AI.',
    },
    pricing: {
      breadcrumb: 'Cennik',
      title: 'Cennik IndexOne — Free, Personal i Team',
      description: 'IndexOne jest darmowy na Macu. Plany w chmurze: Personal 49 zł miesięcznie, Team 75 zł netto za miejsce, oba z transkrypcją w chmurze w ramach limitów. Plany kupisz w aplikacji web.',
    },
    changelog: {
      breadcrumb: 'Lista zmian',
      title: 'Lista zmian IndexOne — wydania aplikacji na Maca',
      description: 'Informacje o każdej wersji IndexOne na Maca, od najnowszej: nowe funkcje dla Ivy, organizacji i prywatności, poprawki, pliki do pobrania i daty wydań.',
    },
    meetingBot: {
      breadcrumb: "Bot spotkań",
      title: "Bot spotkań IndexOne — informacja dla uczestników spotkań",
      description: "Spotkanie, w którym bierzesz udział, nagrywa bot IndexOne. Kto odpowiada za dane, co i po co jest nagrywane, jak długo jest przechowywane i jak skorzystać ze swoich praw.",
    },
    ogImageAlt: 'IndexOne — prywatne notatki ze spotkań z AI na Twoim Macu',
  },
  common: {
    skipToContent: 'Przejdź do treści',
    homeAria: 'IndexOne — strona główna',
    primaryNav: 'Główna',
    footerNav: 'Stopka',
    language: 'Język',
  },
  nav: {
    features: 'Funkcje',
    privacy: 'Prywatność',
    pricing: 'Cennik',
    faq: 'FAQ',
    docs: 'Dokumentacja',
    github: 'GitHub',
    changelog: 'Lista zmian',
    download: 'Pobierz',
    login: 'Zaloguj się',
  },
  theme: {
    label: 'Motyw',
    modesGroup: 'Tryb',
    modes: { light: 'Jasny', dark: 'Ciemny', system: 'Systemowy' },
  },
  hero: {
    githubAria: 'IndexOne na GitHubie',
    title: 'Notatki ze spotkań, które możesz przewinąć.',
    sub: 'IndexOne nagrywa rozmowę, tworzy transkrypcję i notatkę na Twoim Macu, a do spotkania nie dołącza żaden bot.',
    download: 'Pobierz na Maca za darmo',
    note: 'Apple Silicon (M1 lub nowszy) · macOS 13.4+ · na Macu bez zakładania konta',
  },
  home: {
    demo: {
      label: 'Prezentacja IndexOne',
      alt: 'Nagrywanie rozmowy z napisami na żywo, odpowiedź Ivy na pytanie, a potem gotowa notatka, w której jeden punkt prowadzi do możliwego źródła w transkrypcji.',
      steps: ['Nagraj', 'Zapytaj Ivy', 'Przeczytaj notatkę', 'Sprawdź źródło'],
    },
    motion: { pause: 'Wstrzymaj', play: 'Odtwórz', replay: 'Odtwórz ponownie' },
    receipts: {
      title: 'Kiedy to padło?',
      sub: 'Wybierz zdanie z przykładowej notatki i zobacz, z którego miejsca nagrania może pochodzić.',
      written: 'W notatce',
      possible: 'Możliwe źródło',
      timeline: 'Przykładowe nagranie, 47 minut',
      me: 'Ja',
      others: 'Inni',
      rows: [
        { claim: 'Atlas wychodzi 30 maja.', said: 'To zapiszmy to jako decyzję. Atlas wychodzi 30 maja.' },
        {
          claim: 'Redesign ograniczamy do onboardingu, wyszukiwania i widoku notatki.',
          said: 'Co do redesignu, chcę przyciąć zakres. Onboarding, wyszukiwanie i widok notatki. Cała reszta czeka.',
        },
        {
          claim: 'Dwóch partnerów do pilotażu Sales Engine.',
          said: 'Do pilotażu Sales Engine mamy na oku dwóch partnerów.',
        },
      ],
      open: {
        claim: 'Zmiany w cenniku przesuwamy na Q3.',
        said: 'Nie znaleziono pasującego fragmentu. Sprawdź tę informację w nagraniu.',
      },
      link: 'Jak działają dowody',
    },
    ivy: {
      title: 'Pytaj, zanim rozmowa się skończy.',
      body: 'Umknęło Ci nazwisko albo data? Zapytaj Ivy. Nagrywanie trwa dalej, a odpowiedź podaje spotkania i notatki, z których pochodzi.',
      question: 'Co ustaliliśmy w sprawie redesignu aplikacji mobilnej?',
      answer: 'Redesign ograniczamy do trzech najważniejszych obszarów: onboardingu, wyszukiwania i widoku notatki.',
      sources: 'Źródła',
      meetings: ['Rozmowa z klientem – Acme Corp', 'Planowanie roadmapy na Q2'],
      link: 'Co potrafi Ivy',
    },
    privacy: {
      title: 'Wybierz, gdzie są Twoje spotkania.',
      optional: 'Opcjonalnie',
      local: {
        title: 'Na tym Macu',
        points: [
          'Transkrypcja i Ivy na tym Macu mogą działać bez sieci, gdy modele są już pobrane.',
          'Notatki, transkrypcje i indeks wyszukiwania są przechowywane w postaci zaszyfrowanej.',
          'Zablokowane foldery otworzysz tylko Touch ID lub hasłem Maca.',
        ],
      },
      cloud: {
        title: 'W chmurze',
        points: [
          'Przestrzenie osobiste i organizacji otworzysz w każdej przeglądarce.',
          'Serwery IndexOne działają w UE (AWS, Szwecja).',
          'Ivy w chmurze wysyła tekst potrzebny do zadania do Anthropic, który może przetwarzać go poza EOG.',
        ],
      },
      note: 'Claude Code i Codex pozostają wyłączone, dopóki raz nie wyrazisz zgody, a adresy e-mail, numery przypominające karty, numery telefonów i kont bankowych są usuwane, zanim cokolwiek do nich trafi.',
      more: 'Poznaj model prywatności',
    },
    pricing: { title: 'Zacznij za darmo na Macu.' },
    schema: [
      'Pytania do Ivy w trakcie spotkania',
      'Transkrypcja rozmów na Macu',
      'Dowody prowadzące do prawdopodobnego momentu nagrania',
      'Zaszyfrowana biblioteka na Macu',
      'Foldery blokowane Touch ID',
      'Eksport do Markdown i lokalny serwer MCP',
    ],
  },
  privacy: {
    hosting: {
      title: 'Serwery i baza danych',
      body: 'Serwery i bazę danych IndexOne utrzymujemy w Unii Europejskiej (AWS, Szwecja). W domyślnym trybie Ivy w chmurze tekst potrzebny do wykonania zadania trafia do Anthropic, który może przetwarzać go poza EOG. W przypadku Notatek do nauki i pytań o obrazy trafiają tam też wybrane obrazy lub klatki wideo. Szczegóły znajdziesz w polityce prywatności.',
      policyLink: 'Polityka prywatności',
    },
    lifecycle: {
      "title": "Cykl życia danych · plany chmurowe",
      "items": [
        {
          "title": "Jak długo przechowywane są dane?",
          "body": "Audio w chmurze jest domyślnie przechowywane przez 30 dni; w Free możesz wybrać 7, 14 lub 30 dni, w Personal i Team także 90. Notatki, transkrypcje i zwykłe pliki pozostają do usunięcia przez właściciela, w ramach limitu miejsca."
        },
        {
          "title": "Co dzieje się po obniżeniu planu?",
          "body": "Anulowanie działa na koniec opłaconego okresu. Odczyt, eksport i usuwanie pozostają dostępne przy zachowanym uprawnieniu dostępu."
        },
        {
          "title": "Kto zachowuje dane organizacji po moim odejściu?",
          "body": "Treści organizacji pozostają w organizacji. Odejście lub odebranie dostępu oznacza utratę możliwości odczytu i eksportu."
        }
      ]
    },
    title: 'Co opuszcza Twojego Maca?',
    leadHtml: 'W przestrzeni «Na tym Macu» transkrypcja, wyszukiwanie i Ivy na tym Macu mogą działać <b>całkowicie bez sieci</b>, gdy modele mowy są już pobrane. To, co IndexOne wysyła sam z siebie, nie zawiera treści spotkań, a każdą z tych rzeczy opisujemy niżej. Jeśli wybierzesz Claude Code albo Codex, przed każdym wyjściem danych stoją zgoda i firewall redakcyjny.',
    requirement: 'Aplikacja IndexOne na macOS wymaga Maca z układem Apple (M1 lub nowszym).',
    cards: {
      'offline': {
        title: 'Spotkania zostają na urządzeniu',
        body: 'Z Ivy na tym Macu i modelami, które pobierasz raz, Twoje nagrania i transkrypcje nigdy nie trafiają do sieci. Całe rozumowanie dzieje się na Twoim Macu.',
      },
      'at-rest': {
        title: 'Dwie warstwy szyfrowania w spoczynku',
        body: 'Notatki, transkrypcje i indeks wyszukiwania są szyfrowane SQLCipher. Do tego blokada <b>AES-256-GCM</b> dla każdego folderu pieczętuje też nagrania, wideo i pliki, a klucze treści są opakowane kluczem głównym, który zwalnia wyłącznie <b>Touch ID</b> lub hasło Maca.',
      },
      'gated': {
        title: 'Każdy odczyt jest pilnowany',
        body: 'Zapieczętowany, zablokowany folder nie zdradza niczego — ani w aplikacji, ani w wyszukiwaniu, grafie, MCP, ani nawet w ścieżce audio. Zablokowane spotkania widać po prostu jako <b>Locked</b>.',
      },
      'seals': {
        title: 'Pieczęć najpierw sprawdza, potem usuwa',
        body: 'IndexOne sprawdza, że szyfrogram da się odszyfrować, <b>zanim</b> wyczyści tekst jawny — treść nigdy nie ginie, a blokadę zawsze można w pełni cofnąć.',
      },
      'screen-share': {
        title: 'Wie, kiedy udostępniasz ekran',
        body: 'Strażnik może automatycznie ponownie zablokować zapieczętowane foldery i usunąć klucz z pamięci w chwili wykrycia udostępniania ekranu — więc udostępniony ekran nie zdradzi prywatnych notatek.',
      },
      'firewall': {
        title: 'Firewall redakcyjny',
        body: 'Jeśli kiedykolwiek włączysz chmurowe podsumowania, najpierw zostaną usunięte adresy e-mail oraz numery telefonów, kart i kont bankowych, a nic nie zostanie wysłane, dopóki <b>nie wyrazisz zgody</b> (wystarczy raz). Imiona i nazwiska nie są usuwane: jeśli na spotkaniu nazwiska muszą zostać na Twoim Macu, użyj Ivy na tym Macu.',
      },
      'update-check': {
        title: 'Co IndexOne wysyła bez Twojej prośby',
        body: 'Przy uruchomieniu IndexOne pyta GitHub, czy jest nowsza wersja; zapytanie mówi, której wersji używasz, i nic więcej. Gdy sprawdzanie aktualizacji jest włączone (domyślnie jest) albo jeśli na tym Macu kiedykolwiek zalogowano konto, przy uruchomieniu i co godzinę pyta też serwer IndexOne, czy Twoja wersja jest nadal wspierana, bez żadnej treści. Raz dziennie wysyła jedną małą wiadomość o użyciu: losowy identyfikator instalacji, wersje aplikacji i macOS, architekturę procesora oraz język i region systemu — żadnych spotkań, notatek, nagrań ani nazwisk. Wysyła ją bez Twojego konta. Przy pierwszej transkrypcji pobiera z Hugging Face dwa małe modele mowy: do wykrywania głosu i rozdzielania mówców. Sprawdzanie aktualizacji wyłączysz w <b>Ustawienia › Aktualizacje › Więcej</b>, a wiadomość o użyciu w <b>Ustawienia › Zgłoś problem</b>. Po wyłączeniu sprawdzania aktualizacji ustaje też pytanie o wersję, chyba że na tym Macu kiedykolwiek zalogowano konto. To jedyne rzeczy na tej stronie, które dzieją się bez Twojej prośby, i właśnie dlatego się tu znalazły.',
      },
    },
    tableCaption: 'Gdzie działa każdy dostawca AI i czy tekst ze spotkań opuszcza Twojego Maca',
    tableHeaders: ['Ivy / dostawca', 'Gdzie działa', 'Czy tekst ze spotkań opuszcza Twojego Maca?'],
    providers: {
      'on-device': { name: 'Ivy na tym Macu', note: 'Bielik / Qwen', where: 'W pełni lokalnie' },
      'ivy-web': { name: 'Ivy w sieci', note: 'Osobiste i organizacje', where: 'Chmura IndexOne, z modelami Anthropic Claude', leaves: 'Tak — sama przestrzeń jest w sieci' },
      'claude-code': { name: 'Claude Code', where: 'Lokalne CLI → chmura' },
      'codex': { name: 'Codex', note: 'CLI od OpenAI, uruchamiane bez narzędzi', where: 'Lokalne CLI → chmura' },
      'local-server': { name: 'Lokalny serwer AI', note: 'Ollama, LM Studio, oMLX i inne', where: 'Twój Mac lub Twoja sieć', leaves: 'Nie z serwerem na tym Macu. Do serwera w innym miejscu sieci tylko po potwierdzeniu jego adresu; najpierw usuwane są e-maile, numery kart, telefonów i kont bankowych, imiona i nazwiska nie' },
    },
    leavesYes: 'Tylko po zgodzie, po przejściu przez firewall redakcyjny',
    leavesNo: 'Nie',
    shotAlt: 'Strona „Ochrona” w ustawieniach IndexOne: blokada aplikacji, moment ponownego zablokowania i foldery, które można chronić',
    footnote: 'IndexOne mówi prostym językiem, co dokładnie opuszcza Twojego Maca — a każde wywołanie chmurowego AI wykonane z Twojego Maca jest zapisywane i pokazywane Ci z powrotem. Każda przestrzeń ma jeden wybór AI: Ivy na tym Macu, Ivy w sieci, Claude Code, Codex albo własny lokalny serwer AI. W przestrzeni «Na tym Macu» spotkania zostają na Twoim Macu, chyba że wybierzesz Claude Code, Codex albo lokalny serwer AI w innym miejscu Twojej sieci.',
  },
  features: {
    title: 'Od rozmowy do notatki, którą da się sprawdzić.',
    lead: 'Co IndexOne robi w trakcie spotkania, po nim i ze wszystkim, co od tamtej pory zostało nagrane i zapisane.',
    items: {
      'workspaces': {
        title: 'Przestrzenie i foldery w Twoim układzie',
        body: 'Daj każdemu klientowi lub projektowi własną przestrzeń i twórz w niej foldery. Spotkania, notatki i projekty leżą razem, a to, co nie ma folderu, czeka w <b>Skrzynce</b>.',
        points: [
          'Przeciągnij element, aby go odłożyć na miejsce, albo użyj polecenia „Przenieś…”',
          'Opisz porządek, jakiego chcesz, a Ivy przygotuje plan; nic się nie przeniesie bez Twojego potwierdzenia, a zmiany można cofnąć',
          'Chroń przestrzeń lub folder za pomocą Touch ID albo hasła do Maca',
          'Na Macu kosz przechowuje usunięte elementy przez 30 dni albo przez wybrany przez Ciebie okres, maksymalnie 90 dni',
        ],
        alt: 'Folder w IndexOne ze spotkaniami i notatkami, obok pasek boczny ze Skrzynką i listą przestrzeni',
      },
      'dashboards': {
        title: 'Jedna strona na jeden temat',
        body: 'Projekt zbiera nagrania, notatki i dokumenty na jeden temat bez wyjmowania ich z folderów. Projekty działają w aplikacji na Maca, w przestrzeni «Na tym Macu».',
        points: [
          'Dodawaj osoby, obietnice ze spotkań i przypomnienia jako bloki, które wypełniają się same',
          'Trzymaj na stronie pytanie do Ivy razem z odpowiedzią i datą jej powstania; odświeżaj ją, kiedy chcesz',
          'Pytaj Ivy o źródła zebrane w projekcie',
        ],
        alt: 'Strona projektu w IndexOne: pytanie do Ivy z odpowiedzią, lista obietnic, spotkanie i dokument',
      },
      'imports': {
        title: 'Przenieś swoje dotychczasowe notatki',
        body: 'Ustawienia › Import danych wczytuje <b>eksport z Notion</b>, <b>sejf Obsidian</b>, <b>Apple Notes</b> albo folder <b>plików Markdown</b> na Macu. IndexOne najpierw skanuje źródło i pokazuje, co jest nowe, a co zostanie zaktualizowane.',
        points: [
          'Zaimportuj transkrypt z innej aplikacji: VTT, SRT, DOCX lub TXT',
          'Wczytaj nagranie MP4, MOV lub M4V i zrób z niego spotkanie',
          'W ten sam sposób przywrócisz kopię zapasową IndexOne',
        ],
        alt: 'Strona importu w ustawieniach IndexOne ze źródłem ustawionym na Notion i przyciskiem skanowania eksportu',
      },
      'ivy': {
        title: 'Pytaj Ivy w trakcie spotkania',
        body: 'Wpisz pytanie podczas nagrywania. Ivy odpowiada na podstawie rozmowy oraz tego, co masz nagrane i zapisane wcześniej, i wymienia spotkania, z których korzystała. Nagrywanie trwa dalej.',
        points: [
          'Dodaj odpowiedź do notatki jednym kliknięciem',
          'Włącz ostrzeżenie na wypadek, gdy czyjeś słowa są sprzeczne z Twoimi notatkami',
          'Ivy na tym Macu korzysta z modeli Qwen lub Bielik, które pobierasz raz; pytania i odpowiedzi zostają na Macu',
          'Jest też asystent głosowy z hasłem wywoławczym, domyślnie wyłączony',
        ],
        alt: 'Ivy odpowiada na pytanie w trakcie nagrywania i wskazuje dwa spotkania, z których pochodzi odpowiedź',
      },
      'ask': {
        title: 'Pytaj o spotkania z wielu miesięcy',
        body: 'Zapytaj o wszystko w przestrzeni albo wybierz spotkania, notatki, dokumenty lub projekt, które Ivy ma przeczytać. Każda odpowiedź ma listę źródeł, więc możesz je otworzyć i sprawdzić.',
        points: [
          'Zablokowane foldery nie trafiają do odpowiedzi, dopóki ich nie odblokujesz',
          'Wracaj do wcześniejszych rozmów w Historii',
          'Zamień odpowiedź w przypomnienie lub zadanie',
          'Korzystaj z Ivy na tym Macu, Ivy w sieci, Claude Code, Codex albo własnego lokalnego serwera AI',
        ],
        alt: 'Odpowiedź Ivy na temat projektu, a pod nią cztery źródła, z których pochodzi',
      },
      'transcription': {
        title: 'Nagrywaj i transkrybuj na Macu',
        body: 'Zezwól w macOS na dźwięk systemowy, a IndexOne nagra Twój mikrofon i pozostałych uczestników jako dwa osobne strumienie. W przestrzeni «Na tym Macu» Whisper transkrybuje oba na Twoim Macu i oznacza je jako Ja i Inni.',
        points: [
          'Napisy na żywo, własne notatki i zakładki w trakcie nagrywania',
          'Mały pasek nagrywania nad dowolną aplikacją (⌘⇧R)',
          'Modele Whisper dla różnych Maców, aż po large-v3',
          'Nagrywaj też ekran dzięki bezpłatnej wtyczce Nagrywanie ekranu (macOS 14 lub nowszy)',
        ],
        alt: 'Strona spotkania z odtwarzaczem i podsumowaniem po lewej oraz transkrypcją z oznaczeniami Ja i Inni po prawej',
      },
      'memory': {
        title: 'Osoby i projekty powiązane za Ciebie',
        body: 'IndexOne rozpoznaje osoby i projekty w Twoich spotkaniach i łączy je na mapie. Otwórz osobę, aby zobaczyć jej otwarte zobowiązania i spotkania, na których była o niej mowa.',
        points: [
          'Przyjmuj, edytuj lub odrzucaj to, co Ivy proponuje zapamiętać na tym Macu',
          'Przypomnienia i regularne briefy z ostatnich spotkań',
          'Przegląd, który szuka sprzeczności i nieaktualnych notatek',
          'Zablokowane foldery nie pojawiają się na mapie',
        ],
        alt: 'Mapa spotkań, notatek, dokumentów i osób w IndexOne z liniami między powiązanymi elementami',
      },
      'receipts': {
        title: 'Sprawdź zdanie z notatki w nagraniu',
        body: 'W spotkaniach z przestrzeni «Na tym Macu» IndexOne dopasowuje zdania notatki do momentu, z którego najprawdopodobniej pochodzą. Wybierz <b>Szczegóły, tagi i języki</b> w menu ⋯ spotkania, a potem dowód: odtwarzacz przeskoczy do tego momentu, a transkrypcja podświetli fragment.',
        points: [
          'Każdy dowód pokazuje twierdzenie, mówiącą osobę i czas',
          'Dowód wskazuje prawdopodobne źródło; nie potwierdza, że twierdzenie jest prawdziwe',
          'Zdania bez dopasowania nie dostają dowodu, więc wiesz, co sprawdzić samodzielnie',
        ],
        alt: 'Karta «Dowody» pod notatką ze spotkania: trzy twierdzenia, każde z etykietą mówiącej osoby i czasem w nagraniu',
      },
      'markdown': {
        title: 'Twoje notatki jako pliki Markdown',
        body: 'Zapisz spotkanie jako Markdown lub PDF albo skopiuj całą bibliotekę z przestrzeni «Na tym Macu» do folderu plików <code>.md</code>, które otworzysz w każdym edytorze tekstu.',
        points: [
          'Serwer MCP tylko do odczytu na Twoim Macu pozwala Claude, Codex, Cursor i innym aplikacjom przeszukiwać Twoje notatki; jest wyłączony, dopóki go nie uruchomisz',
          'Przestrzenie osobiste i organizacji mają zdalny serwer MCP, dostępny z tokenem, który możesz odwołać',
          'Eksportuj dźwięk lub wideo ze spotkania jako plik',
        ],
        alt: 'Notatka ze spotkania w IndexOne z podsumowaniem, decyzjami i zadaniami',
      },
      'notes': {
        title: 'Miejsce na resztę Twoich notatek',
        body: 'Pisz w tych samych przestrzeniach, w których są Twoje spotkania. Zaznacz tekst i naciśnij <b>⌘J</b>, a Ivy może go skrócić, poprawić styl lub przetłumaczyć, sprawdzić fakty albo wykonać Twoje polecenie. Widzisz wynik, zanim cokolwiek zostanie zastąpione.',
        points: [
          'Łącz notatki za pomocą [[ i sprawdzaj, co prowadzi z powrotem do nich',
          'Szablony i style notatek, które Ivy pisze ze spotkań',
          'Umiejętności, które zmieniają sposób pisania Ivy: od IndexOne, własne lub od społeczności',
          'Wtyczka Notatki do nauki zamienia nagrany wykład w notatkę z rozdziałami i pytaniami',
        ],
        alt: 'Notatka otwarta w edytorze z zaznaczonym fragmentem i menu Ivy: Skróć, Popraw styl, Przetłumacz i Więcej',
      },
    },
  },
  offer: {
    web: "Otwórz web",
    trialTitle: "Free co miesiąc",
    trial: "Każde darmowe konto dostaje co miesiąc kalendarzowy (UTC) 200 000 jednostek Ivy i 2 godziny transkrypcji w chmurze, bez karty. Lokalne funkcje Mac nie mają limitu planu.",
    meterTitle: "Transkrypcja w chmurze w płatnych planach",
    meter: "Plany Personal i Team obejmują transkrypcję w chmurze. Przy intensywnym użyciu kolejne nagrania mogą trafić do wolniejszej kolejki. Obowiązują limity i zasady uczciwego korzystania opisane w regulaminie. Transkrypcja wykonywana lokalnie na Macu nie podlega limitom planu.",
    fairUse: "Plany Personal i Team obejmują transkrypcję w chmurze. Przy intensywnym użyciu kolejne nagrania mogą trafić do wolniejszej kolejki. Obowiązują limity i zasady uczciwego korzystania opisane w regulaminie. Transkrypcja wykonywana lokalnie na Macu nie podlega limitom planu.",
    fairUseLink: "Przeczytaj regulamin",
    privacyTitle: "Lokalnie i w chmurze",
    privacy: "Lokalne przetwarzanie Mac zostaje na Macu. Standardowa chmura konta zapisuje i przetwarza treść na serwerach dostępnych operatorowi; nie jest szyfrowana end-to-end. Maskowanie wzorców nie oznacza pełnej anonimizacji. Plan nie daje dostępu do prywatnych przestrzeni.",
    detailsTitle: "Szczegóły planów",
    details: "Pula Free odnawia się z początkiem miesiąca kalendarzowego w UTC. W planach Personal i Team pule odnawiają się z początkiem okresu rozliczeniowego. Nagrania, które nie mieszczą się w pozostałej puli szybkiej, mogą trafić do wolniejszej kolejki w trybie ekonomicznym. Gdy nagranie nie mieści się w pozostałej puli ekonomicznej, serwis odmawia przyjęcia go do transkrypcji. Możesz zgłosić je ponownie po odnowieniu puli. Szczegóły naliczania i wartości pul podaje regulamin. Standardowa chmura konta nie jest szyfrowana end-to-end: operator może odczytać przechowywane i przetwarzane treści. Maskowanie wzorców nie jest pełną anonimizacją. Lokalne przetwarzanie na Macu pozostaje na Macu. Płatny plan nigdy nie daje dostępu do prywatnych przestrzeni.",
    more: "Więcej o rozliczeniach",
    after: "Free obejmuje podstawowe notatki, edycję, zwykłe wyszukiwanie, synchronizację, odczyt i eksport w ramach 1 GB oraz miesięczny limit w chmurze. Płatne plany dają więcej transkrypcji oraz więcej AI i miejsca w chmurze.",
    team: "Personal i każda organizacja mają osobne abonamenty i salda. Team: 2,25 mln interaktywnych jednostek Ivy i 250 tys. jednostek automatów na miejsce; automaty mają wspólną pulę. Przestrzeń dyskowa jest wspólna dla organizacji. Miejsce nie zmienia praw dostępu. Do 2 darmowych organizacji po 5 członków dzieli storage konta założyciela.",
    lifecycle: "Audio w chmurze: domyślnie 30 dni; Free: 7/14/30 dni, płatne także 90. Kosz w chmurze: 30 dni, aplikacja pokazuje, ile zostało. Anulowanie nie kasuje treści; uprawnienia płatne do końca okresu. Eksportuj audio przed końcem retencji.",
    docs: "Plany i rozliczenia",
    comparison: "Porównaj plany",
    feature: "Funkcja planu",
    local: "Lokalne narzędzia Mac",
    basics: "Notatki i synchronizacja w przeglądarce",
    ivy: "Jednostki Ivy w chmurze / mies.",
    asr: "Transkrypcja w chmurze",
    asrBasic: "{hours} / mies.",
    asrPaid: "{hours} w trybie szybkim, potem kolejka ekonomiczna (uczciwe korzystanie)",
    hours: { one: "{count} godzina", few: "{count} godziny", many: "{count} godzin", other: "{count} godziny" },
    days: { one: "{count} dzień", few: "{count} dni", many: "{count} dni", other: "{count} dnia" },
    screen: "Nagrania ekranu w chmurze",
    retention: "Przechowywanie audio w chmurze",
    storage: "Miejsce w chmurze",
    gb: "GB",
    meetBot: "Bot Google Meet",
    included: "W cenie",
    notIncluded: "Brak",
    seat: "na miejsce",
    unit: "Jednostki Ivy to budżet przetwarzania, nie surowe tokeny modelu ani gwarantowana liczba odpowiedzi. GB = miliard bajtów.",
  },
  pricing: {
    title: "Zacznij za darmo. Zyskaj więcej możliwości.",
    lead: "Lokalne narzędzia na Macu są darmowe. Wybierz plan chmurowy, gdy potrzebujesz więcej.",
    recommended: "Polecany",
    currencyLabel: "Waluta",
    note: "Personal zawiera VAT. Team od {seats} miejsc: łącznie {total} netto miesięcznie. Podatki i końcową cenę zobaczysz w aplikacji web przed zakupem.",
    billing: "Płatność w PLN ({personal} Personal, {team} netto za miejsce w Team); ceny w EUR i USD są przybliżone.",
    compareLink: "Porównaj wszystkie szczegóły",
    peek: { benefit: "Więcej transkrypcji w chmurze", link: "Zobacz plan Personal" },
    plans: {
      free: {
        name: "Free",
        audience: "Twoje pierwsze notatki ze spotkań.",
        period: "miesięcznie",
        points: [
          "Lokalne narzędzia na Macu",
          "Notatki w chmurze i synchronizacja",
          "{asr} transkrypcji w chmurze miesięcznie",
          "{ivy} jednostek Ivy miesięcznie",
          "{storage} GB w chmurze",
        ],
        cta: "Pobierz za darmo",
        trust: "Bez karty płatniczej",
      },
      personal: {
        name: "Personal",
        audience: "Więcej miejsca na Twoją pracę.",
        period: "miesięcznie, z VAT",
        points: [
          "Wszystko z Free",
          "{asr} szybkiej transkrypcji w chmurze, potem kolejka ekonomiczna (uczciwe korzystanie)",
          "{ivy} jednostek Ivy miesięcznie",
          "{storage} GB w chmurze",
          "Nagrania ekranu w chmurze",
        ],
        cta: "Wybierz Personal",
        trust: "Anuluj w dowolnej chwili",
      },
      team: {
        name: "Team",
        audience: "Wspólna przestrzeń dla zespołu.",
        period: "netto za miejsce miesięcznie, od {seats} miejsc",
        points: [
          "Wspólne notatki i przestrzeń zespołu",
          "{asr} szybkiej transkrypcji na miejsce, potem kolejka ekonomiczna (uczciwe korzystanie)",
          "{ivy} jednostek Ivy na miejsce miesięcznie",
          "{storage} GB w chmurze na miejsce",
          "Nagrania ekranu w chmurze",
          "Bot Google Meet",
        ],
        cta: "Wybierz Team",
        trust: "Zarządzaj planem w aplikacji web",
      },
    },
  },
  faq: {
    title: 'Pytania, które padają najczęściej.',
    leadHtml: 'Tu krótkie odpowiedzi; szczegóły znajdziesz w <a href="/pl/docs/">dokumentacji</a>.',
    items: [
      {
        question: 'Co obejmuje plan Free?',
        answer: 'Na Macu wszystko: nagrywanie, transkrypcję, notatki, Ivy na tym Macu i eksport, bez konta i bez limitu planu. Darmowe konto dodaje notatki, edycję, wyszukiwanie, synchronizację, odczyt i eksport w przeglądarce w ramach 1 GB oraz miesięczny przydział jednostek Ivy i transkrypcji w chmurze. Płatne plany dają więcej transkrypcji w chmurze, więcej jednostek Ivy i więcej przestrzeni. Przy intensywnym użyciu kolejne nagrania mogą trafić do wolniejszej kolejki; limity i zasady uczciwego korzystania opisuje regulamin.',
      },
      {
        question: 'Czy moje nagrania trafiają do chmury?',
        answer: 'Nie w przestrzeni «Na tym Macu»: tam transkrypcja odbywa się na Twoim Macu przez Whisper, a dźwięk zostaje na Macu. Wyjść może tekst: po redakcji do Claude Code albo Codex, gdy wyrazisz zgodę, albo po usunięciu e-maili, numerów kart, telefonów i kont bankowych do lokalnego serwera AI w Twojej sieci, gdy potwierdzisz jego adres. Obrazy i klatki wideo wychodzą tylko za Twoją zgodą: obrazy z notatek mogą trafić do Claude Code, a obrazy z importowanego wideo do Claude Code albo Codex. Przestrzenie osobiste i organizacji są w IndexOne w sieci, więc ich nagrania też są tam przechowywane; w przypadku Notatek do nauki i pytań o obrazy Ivy w sieci wysyła też wybrane obrazy lub klatki wideo do dostawcy swojego modelu AI.',
      },
      {
        question: 'Czym jest Ivy?',
        answer: 'Ivy to AI wbudowane w IndexOne. Zapytaj ją w trakcie spotkania bez zatrzymywania nagrania albo później — o wszystko, co nagrałeś i napisałeś. Każda odpowiedź wskazuje spotkania i notatki, z których pochodzi. Każda przestrzeń wybiera jedno AI: Ivy na tym Macu, Ivy w sieci dla przestrzeni osobistych i organizacji, własny lokalny serwer AI albo — po wyraźnej zgodzie — Claude Code lub Codex.',
      },
      {
        question: 'Czy potrzebuję połączenia z internetem?',
        answer: 'Raz, żeby pobrać modele mowy. Potem nagrywanie, transkrypcja, wyszukiwanie i Ivy na tym Macu działają offline. Przestrzenie osobiste i organizacji otwierają się offline z zaszyfrowanej kopii i wysyłają Twoje zmiany, gdy wrócisz do sieci. Ivy w sieci, Claude Code, Codex i konektory wymagają internetu.',
      },
      {
        question: 'Czy potrzebuję Claude Code?',
        answer: 'Nie. Każda przestrzeń ma jeden wybór AI: Ivy na tym Macu, Ivy w sieci (Osobiste i organizacje), Claude Code, Codex albo własny lokalny serwer AI, np. Ollama, LM Studio, oMLX lub llama.cpp.',
      },
      {
        question: 'Jakie języki są obsługiwane?',
        answer: 'Whisper transkrybuje wiele języków. Do AI na urządzeniu możesz wybrać wielojęzyczne modele Qwen3 albo modele Bielik, stworzone z myślą o języku polskim. Wtyczka Languages pisze każdą notatkę w wybranym języku, może dodać drugi język, tłumaczy spotkania później i prowadzi glosariusz nazw i terminów.',
      },
      {
        question: 'Dlaczego macOS prosi o uprawnienie „Nagrywanie ekranu i dźwięku systemowego”?',
        answer: 'To uprawnienie pozwala aplikacji słyszeć dźwięk z innych aplikacji — czyli pozostałych uczestników rozmowy. IndexOne zapisuje tylko ich dźwięk, chyba że włączysz wtyczkę Nagrywanie ekranu i wybierzesz „Głos + ekran”.',
      },
      {
        question: 'Czy działa ze słuchawkami i na Macach z procesorem Intel?',
        answer: 'Ze słuchawkami tak: przy włączonym przechwytywaniu dźwięku systemowego i udzielonym uprawnieniu w macOS dźwięk drugiej strony jest pobierany z systemu, a nie z głośników. Na Macach z procesorem Intel nie: aplikacja na Maca wymaga Apple Silicon (M1 lub nowszy). Na każdym innym komputerze korzystaj z IndexOne w przeglądarce.',
      },
      {
        question: 'Czy jest aplikacja na iPhone albo Windows?',
        answer: 'Aplikacja na iPhone wkrótce trafi do App Store. Na Windows, Linuksie albo Macu z procesorem Intel otwórz IndexOne w przeglądarce pod adresem app.index-one.io; nagrania z przeglądarki są transkrybowane w chmurze i liczą się do Twojego planu.',
      },
      {
        question: 'Jak usunąć konto?',
        answer: 'Zaloguj się do IndexOne w przeglądarce, otwórz Ustawienia › Konto i wybierz „Usuń konto”. Spowoduje to trwałe usunięcie konta IndexOne i przestrzeni osobistej z całą zawartością. To, co trzymasz w przestrzeni «Na tym Macu», zostaje na Macu. Jeśli nie możesz się zalogować, napisz na adres wsparcia podany na dole tej strony.',
      },
      {
        question: 'Czy IndexOne jest open source?',
        answer: 'Nie. Aplikację można bezpłatnie pobrać i używać, ale jej kod źródłowy nie jest publiczny. Wersje 2.8.0 i starsze zostały pierwotnie opublikowane na licencji GNU AGPL-3.0, gdy ich kod źródłowy był publiczny.',
      },
    ],
  },
  changelog: {
    title: 'Co nowego w IndexOne',
    lead: 'Każde wydanie aplikacji na macOS, od najnowszego. Pobierz najnowszą wersję albo zobacz wszystkie kompilacje i sumy kontrolne na GitHubie.',
    download: 'Pobierz najnowszą wersję',
    github: 'Wszystkie wydania na GitHubie',
    latest: 'Najnowsza',
    englishNote: 'Informacje o wydaniach publikujemy po angielsku.',
    versions: 'Wersje',
    filterLabel: 'Pokaż wydania',
    filters: { all: 'Wszystkie', features: 'Nowości', fixes: 'Poprawki' },
    kinds: { major: 'Duże wydanie', minor: 'Nowe funkcje', patch: 'Poprawki' },
    count: { one: '{count} wydanie', few: '{count} wydania', many: '{count} wydań', other: '{count} wydania' },
    showOlder: 'Pokaż starsze wydania',
    empty: 'Brak wydań tego rodzaju.',
  },
  meetingBot: {
    title: "Bot IndexOne nagrywa Twoje spotkanie.",
    lead: "Jesteś tutaj, bo do rozmowy w Google Meet, w której bierzesz udział, dołączył bot IndexOne do notatek. Ta strona wyjaśnia, kto nagrywa spotkanie, co dzieje się z nagraniem i co możesz z tym zrobić.",
    noticeLabel: "Wiadomość, którą bot wysyła na czacie spotkania",
    noticeNote: "Bot wysyła tę wiadomość po angielsku zaraz po wpuszczeniu do rozmowy. Zanim ją wyśle, nic nie nagrywa.",
    cards: {
      bot: { title: "Co to za bot", body: "Bot do notatek, który dołącza do Google Meet jako uczestnik, więc widać go na liście osób w rozmowie. Jego nazwa to nazwa wybrana przez organizację, która go wysłała, zwykle nazwa tej organizacji, a po niej „· IndexOne”, np. „Northwind · IndexOne”." },
      controller: { title: "Kto odpowiada za Twoje dane", body: "Organizacja, która wysłała bota, czyli ta z jego nazwy. Jest administratorem Twoich danych osobowych: decyduje o nagraniu spotkania, o jego celu i o tym, co dzieje się z nagraniem potem." },
      processor: { title: "Co robi IndexOne", body: "IndexOne jest podmiotem przetwarzającym. Nagrywa, transkrybuje i przechowuje spotkanie w imieniu tej organizacji i tylko na jej polecenie. Usługodawca IndexOne jest wskazany w polityce prywatności IndexOne." },
      recorded: { title: "Co jest nagrywane", body: "Dźwięk spotkania i zrobiona z niego transkrypcja, czyli zapis tekstowy. Wszystko, co mówisz, gdy bot jest w rozmowie, trafia do nagrania i do transkrypcji." },
      purpose: { title: "Po co", body: "Żeby organizacja miała notatki i podsumowania swojego spotkania. Nagranie trafia do przestrzeni roboczej tej organizacji w IndexOne, gdzie mogą je otworzyć osoby, którym na to pozwoli." },
      storage: { title: "Jak długo jest przechowywane", body: "O tym, jak długo nagranie zostaje w przestrzeni roboczej, decyduje organizacja. Jak długo dane przechowuje IndexOne, opisuje polityka prywatności IndexOne." },
    },
    policyLink: "Polityka prywatności IndexOne",
    rights: {
      title: "Możesz się sprzeciwić, zobaczyć swoje dane i poprosić o ich usunięcie.",
      lead: "Te prawa daje Ci RODO. Korzystaj z nich najpierw u organizacji, która wysłała bota, bo to ona decyduje o nagraniu.",
      items: {
        object: { title: "Sprzeciw", body: "Możesz sprzeciwić się nagrywaniu. W trakcie rozmowy poproś gospodarza o usunięcie bota albo opuść rozmowę. Po spotkaniu napisz organizacji, że sprzeciwiasz się wykorzystaniu nagrania." },
        access: { title: "Dostęp", body: "Możesz zapytać organizację, czy ma nagranie lub transkrypcję z Twoim udziałem, i poprosić o kopię." },
        erasure: { title: "Usunięcie", body: "Możesz poprosić organizację o usunięcie nagrania albo tych części transkrypcji, które Cię dotyczą." },
        complaint: { title: "Skarga", body: "Możesz złożyć skargę do organu nadzorczego ds. ochrony danych, np. w kraju UE, w którym mieszkasz lub pracujesz. W Polsce jest to Prezes Urzędu Ochrony Danych Osobowych (UODO)." },
      },
    },
    steps: {
      title: "Jak skorzystać ze swoich praw",
      items: [
        { title: "W trakcie spotkania", body: "Poproś gospodarza o usunięcie bota albo opuść rozmowę. Nie musisz podawać powodu." },
        { title: "Po spotkaniu", body: "Napisz do osoby, która zorganizowała spotkanie, albo do organizacji z nazwy bota. To ona odpowiada na Twój wniosek." },
        { title: "Jeśli nie możesz się z nimi skontaktować", body: "Napisz do IndexOne na dane kontaktowe z polityki prywatności IndexOne i podaj, o które spotkanie chodzi. IndexOne przekaże Twój wniosek organizacji." },
      ],
    },
    note: "Ta strona opisuje bota IndexOne ogólnie. Organizacja, która go wysłała, może mieć własną informację o prywatności z większą liczbą szczegółów; poproś ją o nią.",
  },
  cta: {
    title: 'Wypróbuj na najbliższej rozmowie.',
    compare: 'Porównaj plany',
    brew: 'Wolisz Homebrew?',
    brewCopy: 'Skopiuj polecenie',
    signup: 'Załóż darmowe konto',
    legacyHtml: 'Masz wersję 2.8.0 lub starszą? Jej sprawdzanie aktualizacji już do nas nie dociera. Pobierz raz <a href="{download}">najnowsze wydanie</a> i przeciągnij je do folderu Aplikacje, zastępując starą kopię; Twoja biblioteka, nagrania i ustawienia zostaną na miejscu. Od wersji 2.9.0 aplikacja sama znajduje nowe wersje.',
  },
  footer: {
    product: 'Produkt',
    resources: 'Materiały',
    legalHtml: '© {year} <a href="{authors}">MonoOne</a> · tekst na licencji <a href="{license}">CC BY 4.0</a>',
    legalNav: 'Informacje prawne',
    terms: 'Regulamin',
    privacyPolicy: 'Polityka prywatności',
    withdrawal: 'Prawo odstąpienia',
    dpa: 'Umowa powierzenia (DPA)',
    meetingBot: 'Bot Meet: informacja dla uczestników',
    contact: 'Kontakt z MonoOne',
    support: 'Pomoc IndexOne',
    community: 'Pytania i odpowiedzi',
  },
}

// The FAQ ends with the offer details shown on the pricing page.
content.faq.items.push(
  { question: content.offer.trialTitle, answer: content.offer.trial },
  { question: content.offer.meterTitle, answer: content.offer.meter },
  { question: content.offer.privacyTitle, answer: content.offer.privacy },
  { question: "Kto płaci za Team?", answer: content.offer.team },
  ...content.privacy.lifecycle.items.map(item => ({ question: item.title, answer: item.body })),
)

export default content
