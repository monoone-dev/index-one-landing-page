---
title: Gravação e transcrição
description: Como o IndexOne grava seu microfone e, com a captura do áudio do sistema ativada e a permissão do macOS concedida, o outro lado da chamada, transcreve com Whisper no seu Mac no modo local ou nos servidores do IndexOne no modo servidor, mostra legendas ao vivo e recupera uma gravação que falhou.
keywords: gravação, transcrição, whisper, legendas ao vivo, áudio do sistema, microfone, me others, processar depois, recuperar gravação, gerar nota de novo, limite de quatro horas, eco, falantes
---

O IndexOne grava seu microfone e, com a captura do áudio do sistema ativada e a permissão do macOS concedida, o outro lado da chamada, junta os dois em uma única transcrição e depois pede ao Ivy que escreva a nota. No modo local, o IndexOne transcreve a gravação no seu Mac com Whisper. No modo de processamento nos servidores (Ivy on the web), a transcrição é gerada nos servidores do IndexOne. Esta página explica o que acontece enquanto você grava, quais configurações influenciam o resultado e o que fazer quando uma gravação não vira uma nota.

![Uma gravação em andamento com Ivy respondendo a uma pergunta ao lado da transcrição ao vivo](shot:record-ivy "Gravando com a transcrição ao vivo à direita e Ask Ivy aberto sobre a nota")

## Dois fluxos, uma transcrição

O IndexOne grava duas fontes separadamente:

- **Me**: seu microfone. Escolha qual em Settings › Audio & Capture › Microphone. "System default" segue a entrada do seu macOS; um dispositivo escolhido volta para o padrão se for desconectado.
- **Others**: o som da chamada no seu Mac, vindo do Zoom, Meet, Teams ou de qualquer outro app. Ative ou desative com **Capture system audio** em Settings › Audio & Capture. Na primeira vez, o macOS pede que você permita o IndexOne em Screen & System Audio Recording.

Cada fluxo é transcrito separadamente, e os dois são combinados por horário em uma única transcrição Me / Others.

> [!TIP]
> Use fones de ouvido ao capturar o áudio do sistema. Com alto-falantes, as vozes dos outros participantes também chegam ao seu microfone. Se você gravar com alto-falantes, **Remove speaker echo from recordings** em Settings › Audio & Capture cancela as vozes deles na faixa do seu microfone depois de cada gravação, no seu Mac.

## Iniciar e parar

Inicie uma gravação pela tela Record, pela barra de gravação flutuante ou pelo ícone do IndexOne na barra de menus. A barra pode ser destacada da janela principal, para ficar por cima da sua chamada.

Antes de começar, a linha **Saves to** da tela Record mostra para onde a gravação vai (On this Mac, Personal ou um espaço em uma organização), um selo indicando onde a transcrição e a nota são feitas e quanto tempo você pode gravar. Na primeira vez que você grava, o IndexOne lembra você de avisar todos na reunião que ela está sendo gravada. Veja [Organizações](/docs/organizations/) para gravar em um espaço.

Ao parar, você escolhe:

- **Stop and create the note now**: o IndexOne conclui a transcrição e Ivy escreve a nota.
- **Process later**: a gravação espera neste Mac na Processing queue (Browse › Processing queue). Use **Process now** para uma gravação ou **Process all** para todas. Nada é escrito nem enviado até você processá-la.

Você pode continuar trabalhando enquanto uma gravação longa é transcrita.

> [!NOTE]
> No espaço “Neste Mac” (On this Mac), uma única gravação é limitada a 4 horas. Uma gravação processada nos servidores do IndexOne para após 2 horas, e uma salva em uma organização, após 2 horas por padrão. O IndexOne avisa alguns minutos antes do limite, depois para a gravação e escreve a nota. Quando você grava na sua conta, o tempo restante também pode ser limitado pelo seu armazenamento.

### Início sem usar as mãos

Com **Voice trigger** ativado (Settings › Audio & Capture), diga "start recording" e o IndexOne começa. Ele escuta com o seu modelo Whisper enquanto está ocioso, no seu Mac.

## Transcrição

No modo local, o IndexOne transcreve a gravação no seu Mac com Whisper. No modo de processamento nos servidores (Ivy on the web), a transcrição é gerada nos servidores do IndexOne. Para a transcrição no seu Mac, em Settings › Transcription:

- **Language**: Auto-detect, ou um idioma fixo. Fixar ajuda quando você fala quase sempre um só idioma, porque a detecção automática pode errar em trechos curtos.
- **Model**: o IndexOne recomenda um tamanho para o seu Mac e o baixa uma vez. **Show every size** lista os outros. Modelos maiores são mais precisos e mais lentos.
- **Custom model file**: aponte o IndexOne para o seu próprio arquivo de modelo Whisper.

Extras opcionais em Settings › Audio & Capture:

- **Smart speech detection** pula os silêncios para transcrições mais limpas e rápidas. Recomendado.
- **Keep high-fidelity masters** mantém um arquivo separado em qualidade total para o seu microfone e outro para o áudio do sistema. Isso quase dobra o espaço em disco que uma reunião usa. Exporte-os pelo menu More da reunião com **Export master (mic)…** e **Export master (system)…**.
- **Split "Others" into individual speakers** identifica as pessoas do outro lado como Speaker 1, 2, 3. É experimental, exige o áudio do sistema e baixa cerca de 40 MB de modelos na primeira vez.
- **Recognise speakers across meetings** reconhece o mesmo falante em reuniões futuras, no seu Mac. É experimental e opcional, e guarda uma impressão de voz dos participantes remotos. **Forget** remove uma, **Forget all** remove todas.

## Legendas ao vivo

Enquanto você grava, o painel **Live transcript** mostra as legendas conforme as pessoas falam. Elas vêm de um pequeno modelo de legendas no dispositivo, que o IndexOne baixa junto com o seu modelo de transcrição. O IndexOne nunca roda um modelo grande ao vivo, para manter o seu Mac frio. O status do painel mostra de quem ele consegue acompanhar a voz, por exemplo **Me + Others** ou **Me only**.

As legendas são apenas uma prévia. A transcrição salva é feita a partir da gravação completa depois que você para. Se as legendas pararem, entrarem em pausa para o seu Mac esfriar ou ficarem ocultas porque uma pasta está bloqueada, a gravação em si continua. **Restart captions** tenta de novo.

O painel também pode traduzir as legendas conforme chegam. Escolha um idioma no menu **Translate**, no alto do painel. Veja [Idiomas e tradução](/docs/languages/).

Ivy pode responder a perguntas durante a reunião. Veja [Conheça o Ivy](/docs/ivy/#ivy-while-you-record).

## Quando a captura dá errado

O IndexOne avisa você na tela em vez de seguir em silêncio:

- Se o áudio do sistema parar inesperadamente, o IndexOne avisa e mantém a gravação do microfone, para você saber que o outro lado pode estar faltando.
- Se um problema de dispositivo ou de armazenamento interromper o áudio, o IndexOne guarda o que foi gravado e escreve a nota a partir disso.
- Uma gravação sem fala mostra "Nothing to send — no speech was recorded" e fica neste Mac.

### Uma gravação que não virou nota

Seu áudio não é excluído quando algo falha. Ele só é removido depois que uma nota foi feita.

- **Transcribe again**: a transcrição não terminou, mas a gravação ainda está no disco. Execute de novo para obter a transcrição e a nota.
- **Recover recording**: a reunião terminou com erro, mas ainda tem o áudio. O IndexOne o transcreve e escreve a nota. Se falhar de novo, ele mostra o motivo, e **Copy error** o copia para um relatório.
- **Generate note again**: a transcrição está pronta, mas a nota falhou. Isso escreve a nota a partir da transcrição salva, sem transcrever a gravação de novo.

**Settings › Storage › Recordings to recover** lista as gravações mantidas que não têm reunião. **Recover** transforma uma delas em uma reunião com transcrição e nota. **Export as WAV** salva uma cópia na sua pasta Downloads e nunca altera o original. A lista só aparece quando há algo a recuperar.

## Páginas relacionadas

- [Sua primeira gravação](/docs/first-recording/)
- [O plugin Screen recording](/docs/screen-recording/)
- [Armazenamento](/docs/storage/): limites de quanto espaço as gravações usam.
- [Atalhos](/docs/shortcuts/)
