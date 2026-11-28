---
title: Lingue e traduzione
description: Scegli la lingua delle note, traduci nota e trascrizione di una riunione, traduci i sottotitoli in tempo reale e usa il plugin Languages con il suo glossario.
keywords: lingue, traduzione, tradurre, lingua delle note, seconda lingua, confronta con l'originale, traduzione in tempo reale, traduzione della trascrizione, glossario, plugin languages, multilingue
---

IndexOne può scrivere le tue note nella lingua che scegli, qualunque sia la lingua della riunione, e tradurre in seguito la nota e la trascrizione di una riunione. L'originale non viene mai modificato. I sottotitoli in tempo reale possono essere tradotti mentre registri. Il plugin Languages aggiunge una seconda copia di ogni nota, un pulsante della lingua su ogni riunione e un glossario.

## La lingua delle tue note

Settings › Notes › **Notes language** imposta la lingua in cui Ivy scrive le note:

- **Auto — match the meeting**: l'intera nota, titoli compresi, è scritta nella lingua parlata nella riunione.
- Una lingua: ogni nota è scritta in quella lingua, qualunque cosa sia stata detta.

Questa impostazione è disponibile anche senza il plugin. La trascrizione mantiene la lingua rilevata, oppure quella che hai impostato in Settings › Transcription.

Settings › Notes ha anche un **Workspace glossary**: una grafia per riga, con alias facoltativi dopo il segno di uguale, così i nomi risultano uguali in ogni nota.

## Tradurre una riunione

Qualsiasi riunione con una nota o una trascrizione può essere tradotta in inglese, polacco, tedesco, spagnolo, francese, italiano, portoghese, ucraino, olandese, cinese o giapponese.

1. Apri la nota o la trascrizione della riunione.
2. Nella barra di traduzione, scegli una lingua e premi **Translate**.
3. Quando ha finito, un selettore passa tra **Original** e ciascuna traduzione.

- Le traduzioni sono di sola lettura. Passa a Original per modificare la nota.
- In una trascrizione tradotta, **Show original** mette la riga originale sotto ogni riga tradotta.
- Quando l'originale cambia, la sua traduzione viene contrassegnata come **Outdated**. **Re-translate** la aggiorna.
- Ogni lingua si può eliminare da sola con il pulsante del cestino.
- Le traduzioni vengono conservate con la riunione e si bloccano e sbloccano insieme alla sua cartella.

La traduzione usa l'IA scelta per il workspace in Settings › AI Models, con le stesse impostazioni di privacy e la stessa oscuratura delle note.

## Traduzione in tempo reale

Durante una registrazione, apri il menu **Translate** in alto nel pannello Live transcript e scegli una lingua. Ogni riga dei sottotitoli riceve la sua traduzione sotto. Scegli **Translate: Off** per fermarla.

Con un'IA sul dispositivo, la traduzione in tempo reale non può funzionare insieme ai sottotitoli in tempo reale. IndexOne lo segnala, e la trascrizione finale viene tradotta dopo che hai fermato la registrazione.

## Il plugin Languages

Il plugin gratuito Languages funziona sul Mac e sul web, per te o per un'intera organizzazione. Installalo da **Plugins** nella barra a sinistra: devi aver effettuato l'accesso. Vedi [Plugins](/docs/plugins/).

Le sue impostazioni si trovano in Settings, sotto Plugins › Languages:

| Impostazione | Cosa fa |
| --- | --- |
| Notes language | La stessa impostazione di Settings › Notes. |
| Also write every note in | Una seconda copia di ogni nota, scritta contemporaneamente in un'altra lingua. Scegli None per disattivarla. |
| Quick languages | Le lingue elencate per prime quando traduci. |
| Translate the transcript too | Ogni riga della trascrizione riceve la sua traduzione, con l'originale accanto. |
| Glossary | Nomi e termini che Ivy lascia invariati o traduce come vuoi tu. |

### Per ogni registrazione

La schermata Record ottiene una riga **Note language**. Imposta la lingua della nota di quella singola registrazione e mostra quella che usi di solito.

### Su una riunione

Il plugin aggiunge alla nota un pulsante della lingua:

- **Read in** elenca l'originale e tutte le lingue della riunione, compresa la tua seconda copia.
- **Translate to another language…** traduce la riunione più tardi. La nuova lingua viene aggiunta al pulsante, e puoi tradurre anche la trascrizione.
- **Compare with original** mostra una traduzione e l'originale affiancati.

Un banner sopra una nota tradotta indica da quale lingua è stata tradotta. Una traduzione segue le modifiche dell'originale e si aggiorna quando questo cambia.

### Glossario

Usa **Add term** per aggiungere un nome o un termine. Per ciascuno, scegli di lasciarlo com'è (**Never translate**) oppure indica la parola da usare in una lingua. Le traduzioni mostrano "glossary applied" quando è stato usato.

### In un'organizzazione

Proprietari e amministratori impostano le lingue per l'intera organizzazione nelle sue impostazioni:

- **Notes language** sostituisce l'impostazione personale dei membri all'interno dell'organizzazione. I membri vedono "Notes in (language) — set by (organization)" nelle proprie impostazioni.
- **Also write every note in** aggiunge una seconda copia per l'intera organizzazione.
- **Members can translate for themselves** decide se i membri possono aggiungere le proprie traduzioni.
- L'organizzazione può avere un proprio glossario, usato insieme al tuo.

## Pagine correlate

- [Recording and transcription](/docs/recording/)
- [AI models](/docs/ai-models/)
- [Redaction](/docs/redaction/)
