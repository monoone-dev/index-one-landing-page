---
title: Nagrywanie i transkrypcja
description: Jak IndexOne nagrywa Twój mikrofon, a przy włączonym przechwytywaniu dźwięku systemowego i udzielonym uprawnieniu w macOS także drugą stronę rozmowy, transkrybuje na Macu przez Whisper w trybie lokalnym albo na serwerach IndexOne w trybie serwerowym, pokazuje napisy na żywo i ratuje nieudane nagranie.
keywords: nagrywanie, transkrypcja, whisper, napisy na żywo, dźwięk systemowy, mikrofon, me others, process later, odzyskiwanie nagrania, ponowne generowanie notatki, limit czterech godzin, echo, mówcy
---

IndexOne nagrywa Twój mikrofon, a przy włączonym przechwytywaniu dźwięku systemowego i udzielonym uprawnieniu w macOS także drugą stronę rozmowy, zamienia oba strumienie w jedną transkrypcję, a potem każe Ivy napisać notatkę. W trybie lokalnym IndexOne transkrybuje nagranie na Macu za pomocą Whisper. W trybie przetwarzania na serwerach IndexOne (Ivy on the web) transkrypcja powstaje na serwerach. Ta strona opisuje, co dzieje się podczas nagrywania, jakie ustawienia na to wpływają i co zrobić, gdy nagranie nie zamieni się w notatkę.

![Trwające nagranie, w którym Ivy odpowiada na pytanie obok transkrypcji na żywo](shot:record-ivy "Nagrywanie z transkrypcją na żywo po prawej i otwartym Ask Ivy nad notatką")

## Dwa strumienie, jedna transkrypcja

IndexOne nagrywa dwa źródła osobno:

- **Me**: Twój mikrofon. Wybierzesz go w Settings › Audio & Capture › Microphone. „System default” podąża za wejściem w macOS. Wybrane urządzenie wraca do domyślnego, jeśli zostanie odłączone.
- **Others**: dźwięk rozmowy na Twoim Macu, z Zoom, Meet, Teams lub dowolnej innej aplikacji. Włączysz go lub wyłączysz przez **Capture system audio** w Settings › Audio & Capture. Przy pierwszym razie macOS prosi o zezwolenie dla IndexOne w Screen & System Audio Recording.

Każdy strumień jest transkrybowany osobno, a oba są scalane według czasu w jedną transkrypcję Me / Others.

> [!TIP]
> Noś słuchawki, gdy przechwytujesz dźwięk systemowy. Na głośnikach głosy pozostałych uczestników trafiają też do Twojego mikrofonu. Jeśli jednak nagrywasz na głośnikach, opcja **Remove speaker echo from recordings** w Settings › Audio & Capture po każdym nagraniu usuwa ich głosy ze ścieżki Twojego mikrofonu, na Twoim Macu.

## Rozpoczynanie i zatrzymywanie

Nagrywanie rozpoczniesz z ekranu nagrywania, z pływającego paska nagrywania albo z ikony IndexOne na pasku menu. Pasek można wysunąć z głównego okna, dzięki czemu zostaje nad Twoją rozmową.

Zanim zaczniesz, wiersz **Saves to** na ekranie nagrywania pokazuje, dokąd trafia nagranie (On this Mac, Personal albo przestrzeń w organizacji), plakietkę z miejscem, gdzie powstają transkrypcja i notatka, oraz to, jak długo możesz nagrywać. Przy pierwszym nagraniu IndexOne przypomina, abyś powiedział wszystkim na spotkaniu, że jest nagrywane. O nagrywaniu do przestrzeni przeczytasz w [Organizacje](/docs/organizations/).

Gdy zatrzymasz nagranie, wybierasz:

- **Stop and create the note now**: IndexOne kończy transkrypcję, a Ivy pisze notatkę.
- **Process later**: nagranie czeka na tym Macu w kolejce przetwarzania (Browse › Processing queue). Użyj **Process now** dla jednego nagrania albo **Process all** dla wszystkich. Nic nie jest zapisywane ani wysyłane, dopóki go nie przetworzysz.

Możesz dalej pracować, gdy długie nagranie jest transkrybowane.

> [!NOTE]
> W przestrzeni „Na tym Macu” (On this Mac) pojedyncze nagranie jest ograniczone do 4 godzin. Nagranie przetwarzane na serwerach IndexOne zatrzymuje się po 2 godzinach, a zapisywane w organizacji domyślnie po 2 godzinach. IndexOne ostrzega Cię kilka minut przed limitem, a potem zatrzymuje nagranie i pisze notatkę. Gdy nagrywasz na swoje konto, pozostały czas może być też ograniczony Twoją pamięcią.

### Rozpoczęcie bez rąk

Gdy włączone jest **Voice trigger** (Settings › Audio & Capture), powiedz „start recording”, a IndexOne zacznie nagrywać. W stanie bezczynności nasłuchuje przy użyciu Twojego modelu Whisper, na Twoim Macu.

## Transkrypcja

W trybie lokalnym IndexOne transkrybuje nagranie na Macu za pomocą Whisper. W trybie przetwarzania na serwerach IndexOne (Ivy on the web) transkrypcja powstaje na serwerach. Dla transkrypcji na Macu w Settings › Transcription ustawisz:

- **Language**: Auto-detect albo wymuszenie jednego języka. Wymuszenie pomaga, gdy mówisz głównie w jednym języku, bo automatyczne wykrywanie może się mylić przy krótkich fragmentach.
- **Model**: IndexOne poleca rozmiar dla Twojego Maca i pobiera go raz. **Show every size** wymienia pozostałe. Większe modele są dokładniejsze i wolniejsze.
- **Custom model file**: wskaż IndexOne własny plik modelu Whisper.

Opcjonalne dodatki w Settings › Audio & Capture:

- **Smart speech detection** pomija ciszę, aby transkrypcje były czystsze i szybsze. Zalecane.
- **Keep high-fidelity masters** zachowuje osobny plik w pełnej jakości dla Twojego mikrofonu i dla dźwięku systemowego. Mniej więcej podwaja to miejsce na dysku zajmowane przez spotkanie. Wyeksportujesz je z menu More spotkania przez **Export master (mic)…** i **Export master (system)…**.
- **Split "Others" into individual speakers** oznacza osoby po drugiej stronie jako Speaker 1, 2, 3. To funkcja eksperymentalna, wymaga dźwięku systemowego i przy pierwszym razie pobiera około 40 MB modeli.
- **Recognise speakers across meetings** rozpoznaje tego samego mówcę w kolejnych spotkaniach, na Twoim Macu. To funkcja eksperymentalna, włączana na życzenie, która przechowuje odcisk głosu zdalnych uczestników. **Forget** usuwa jeden, **Forget all** usuwa wszystkie.

## Napisy na żywo

Podczas nagrywania panel **Live transcript** pokazuje napisy na bieżąco, gdy ludzie mówią. Pochodzą z małego modelu napisów działającego na urządzeniu, który IndexOne pobiera razem z Twoim modelem transkrypcji. IndexOne nigdy nie uruchamia dużego modelu na żywo, aby Twój Mac się nie przegrzewał. Stan panelu pokazuje, czyj głos może śledzić, na przykład **Me + Others** albo **Me only**.

Napisy to tylko podgląd. Zapisana transkrypcja powstaje z pełnego nagrania po zatrzymaniu. Jeśli napisy się zatrzymają, zostaną wstrzymane, by Mac ostygł, albo będą ukryte, bo folder jest zablokowany, samo nagranie trwa dalej. **Restart captions** próbuje ponownie.

Panel potrafi też tłumaczyć napisy na bieżąco. Wybierz język w menu **Translate** na górze panelu. Zobacz [Języki i tłumaczenie](/docs/languages/).

Ivy może odpowiadać na pytania w trakcie spotkania. Zobacz [Poznaj Ivy](/docs/ivy/#ivy-while-you-record).

## Gdy przechwytywanie zawiedzie

IndexOne informuje Cię na ekranie zamiast po cichu działać dalej:

- Jeśli dźwięk systemowy niespodziewanie się zatrzyma, IndexOne mówi o tym i dalej nagrywa Twój mikrofon, więc wiesz, że drugiej strony może brakować.
- Jeśli problem z urządzeniem lub pamięcią zatrzyma dźwięk, IndexOne zachowuje to, co nagrano, i pisze z tego notatkę.
- Nagranie bez mowy pokazuje „Nothing to send — no speech was recorded” i zostaje na tym Macu.

### Nagranie, które nie stało się notatką

Twój dźwięk nie jest usuwany, gdy coś się nie uda. Jest usuwany dopiero po utworzeniu notatki.

- **Transcribe again**: transkrypcja się nie zakończyła, ale nagranie nadal jest na dysku. Uruchom ją ponownie, aby dostać transkrypcję i notatkę.
- **Recover recording**: spotkanie zakończyło się błędem, ale nadal ma swój dźwięk. IndexOne transkrybuje go i pisze notatkę. Jeśli znowu się nie uda, pokazuje powód, a **Copy error** kopiuje go do zgłoszenia.
- **Generate note again**: transkrypcja jest gotowa, ale notatka się nie udała. Pisze notatkę z zapisanej transkrypcji, bez ponownego transkrybowania nagrania.

**Settings › Storage › Recordings to recover** wymienia zachowane nagrania, które nie mają spotkania. **Recover** zamienia jedno w spotkanie z transkrypcją i notatką. **Export as WAV** zapisuje kopię w folderze Pobrane i nigdy nie zmienia oryginału. Lista pojawia się tylko wtedy, gdy jest coś do odzyskania.

## Powiązane strony

- [Twoje pierwsze nagranie](/docs/first-recording/)
- [Wtyczka Screen recording](/docs/screen-recording/)
- [Pamięć](/docs/storage/): limity miejsca zajmowanego przez nagrania.
- [Skróty](/docs/shortcuts/)
