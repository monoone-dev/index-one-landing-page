---
title: Il plugin Screen recording
description: Registra lo schermo insieme a una riunione, scegli schermo, finestra o app, riguardalo in sincrono con la trascrizione e metti i fotogrammi nella nota.
keywords: registrazione dello schermo, plugin, voce e schermo, selettore della fonte, nascondi indexone, scheda registrazione, lettore, salva il video, schermate nelle note ia, fotogrammi, risoluzione, frequenza fotogrammi, macos 14
---

Il plugin gratuito Screen recording registra lo schermo insieme alla tua voce. Il video si riproduce in sincrono con la trascrizione e alcuni fotogrammi chiave possono finire nella nota. Finché non installi il plugin, i controlli per la registrazione dello schermo restano nascosti. Registrare lo schermo su un Mac è gratuito; salvare le registrazioni dello schermo nel cloud richiede Personal o Team.

## Installarlo

1. Accedi al tuo account IndexOne. I plugin richiedono un account; una volta installati, continuano a funzionare quando il Mac è offline.
2. Apri **Plugins** nella barra a sinistra e scegli **Screen recording**.
3. Scegli **Install** e indica dove deve funzionare: On this Mac, Personal o un'organizzazione. Il plugin funziona solo nei luoghi in cui lo installi, e ogni luogo ha le sue impostazioni. Solo gli amministratori di un'organizzazione possono installarlo per quell'organizzazione.

Vedi [Plugin](/docs/plugins/) per capire come funzionano i plugin in generale.

> [!NOTE]
> Registrare lo schermo sul Mac richiede macOS 14 o successivo. Su macOS 13 l'opzione mostra "Voice + screen needs macOS 14 or later." La prima volta, macOS ti chiede di consentire IndexOne in Screen & System Audio Recording; il selettore della fonte ha un pulsante che apre il punto giusto in System Settings.

## Solo voce o voce + schermo

Nella schermata Record e nella barra di registrazione, scegli cosa registrare:

- **Voice**: il tuo microfono e l'audio di sistema, come al solito.
- **Voice + screen**: lo stesso, più lo schermo.

L'impostazione predefinita per le nuove registrazioni si sceglie nelle impostazioni del plugin.

## Scegliere una fonte

Con Voice + screen si apre un selettore della fonte. Le sue schede elencano i tuoi schermi (**Entire screen**), le singole finestre (**Window**) di ogni scrivania e le app (**App**), con anteprime in diretta e un campo di ricerca. Ricorda l'ultima fonte che hai usato.

Una finestra ridotta a icona, nascosta o su un'altra scrivania è contrassegnata come tale. Se macOS non riesce a catturarla, IndexOne registra solo la tua voce e te lo dice.

Mentre registri puoi:

- **Hide screen**: smettere per un po' di registrare l'immagine. La tua voce continua a essere registrata.
- **Change source**: passare a un altro schermo, finestra o app. La tua voce continua a essere registrata senza interruzioni.

### Nascondere IndexOne dalle registrazioni

Quando registri uno schermo intero, **Hide IndexOne from recordings** (nella scheda Entire screen del selettore e nelle impostazioni del plugin) decide se la finestra principale di IndexOne compare nel video. È attivo di default. Disattivalo se vuoi registrare IndexOne stesso. La barra di registrazione e gli altri elementi sovrapposti di IndexOne non vengono mai registrati. L'interruttore ha effetto subito, anche durante una registrazione.

## Riguardarlo

Una riunione con una registrazione dello schermo ha una scheda **Recording**. Il lettore riproduce il video dello schermo in sincrono con l'audio, e la linea del tempo ha una corsia **Screen**: fai clic su di essa per saltare a un momento. Le parti tratteggiate della corsia mostrano dove lo schermo era nascosto ed è stata registrata solo la tua voce.

Puoi ancorare il lettore, ridurlo a un piccolo mini lettore, mostrarlo in picture in picture o a schermo intero, oppure chiuderlo.

Per conservare una copia, scegli **Save video…** nel menu More della riunione. Salva il video dello schermo insieme all'audio della riunione.

## Schermate nelle tue note

Quando una riunione ha una registrazione dello schermo, IndexOne sceglie i momenti in cui lo schermo era importante e aggiunge alla nota alcuni fotogrammi di quei momenti, come immagini.

L'interruttore è **Screens in AI notes** nelle impostazioni del plugin, sotto **All your devices**. È attivo di default e viene salvato nel tuo account.

> [!NOTE]
> Sul tuo Mac, il testo in ogni fotogramma viene letto e usato come testo. Le immagini stesse vanno all'IA solo se scegli **Allow sending images**, e le riceve solo Claude Code, fino a 36 fotogrammi per nota di riunione. Codex e Ivy on this Mac ricevono il testo riconosciuto. Volti, scrittura a mano e qualsiasi altra cosa visibile in un'immagine non si possono mascherare come il testo. Ogni invio è elencato in What leaves this Mac in Analytics. Vedi [Oscuramento](/docs/redaction/).

## Impostazioni

Apri Settings e scegli **Screen recording** sotto Plugins. Le impostazioni **This Mac** restano su questo dispositivo:

| Impostazione | Opzioni |
| --- | --- |
| Default mode | Voice o Voice + screen |
| Quality | 1080p o 720p, ciascuna con la sua dimensione per ora |
| Frame rate | 15 fps o 30 fps, ciascuno con la sua dimensione per ora |
| Hide IndexOne from recordings | On oppure off |

La pagina mostra anche circa quante ore di schermo entrano nel tuo spazio libero e se macOS consente a IndexOne di registrare lo schermo.

## Archiviazione e cartelle bloccate

I video dello schermo restano sul tuo Mac come l'audio. In una cartella bloccata sono cifrati insieme alla linea del tempo dei titoli delle finestre.

Il video dello schermo conta per il limite di archiviazione in Settings › Storage. Quando IndexOne libera spazio lì, rimuove prima il video dello schermo delle registrazioni più vecchie e poi il loro audio. Note e trascrizioni vengono conservate, e la riunione dice che il video è stato rimosso per risparmiare spazio. Vedi [Archiviazione](/docs/storage/).
