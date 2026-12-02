---
title: O plugin Screen recording
description: Grave a tela junto com a reunião, escolha uma tela, janela ou app, reveja em sincronia com a transcrição e coloque quadros importantes na nota.
keywords: gravação de tela, plugin, voz e tela, seletor de fonte, ocultar indexone, aba recording, player, salvar vídeo, telas nas notas de ia, quadros, resolução, taxa de quadros, macos 14
---

O plugin gratuito Screen recording grava a sua tela junto com a sua voz. O vídeo toca em sincronia com a transcrição, e alguns quadros importantes podem ir para a nota. Até você instalar o plugin, os controles de gravação de tela ficam ocultos. Gravar a sua tela em um Mac é gratuito; salvar gravações de tela na nuvem exige Personal ou Team.

## Instalar

1. Faça login na sua conta IndexOne. Os plugins precisam de uma conta; depois de instalados, continuam funcionando com o Mac offline.
2. Abra **Plugins** na barra à esquerda e escolha **Screen recording**.
3. Escolha **Install** e selecione onde ele deve funcionar: On this Mac, Personal ou uma organização. O plugin funciona apenas nos lugares em que você o instala, e cada lugar tem os próprios ajustes. Só os administradores de uma organização podem instalá-lo para ela.

Veja [Plugins](/docs/plugins/) para saber como os plugins funcionam em geral.

> [!NOTE]
> Gravar a tela no Mac exige o macOS 14 ou posterior. No macOS 13, a opção mostra "Voice + screen needs macOS 14 or later." Na primeira vez, o macOS pede que você permita o IndexOne em Screen & System Audio Recording; o seletor de fonte tem um botão que abre o lugar certo nos Ajustes do Sistema.

## Só voz ou voz + tela

Na tela Record e na barra de gravação, escolha o que gravar:

- **Voice**: seu microfone e o áudio do sistema, como de costume.
- **Voice + screen**: o mesmo, mais a tela.

O padrão para as novas gravações é definido nos ajustes do plugin.

## Escolher uma fonte

Com Voice + screen, abre-se um seletor de fonte. As abas dele listam suas telas (**Entire screen**), janelas individuais (**Window**) de todas as áreas de trabalho e apps (**App**), com miniaturas ao vivo e um campo de busca. Ele lembra da última fonte que você usou.

Uma janela minimizada, oculta ou em outra área de trabalho aparece marcada como tal. Se o macOS não conseguir capturá-la, o IndexOne grava só a sua voz e avisa.

Enquanto grava, você pode:

- **Hide screen**: parar de gravar a imagem por um tempo. Sua voz continua sendo gravada.
- **Change source**: trocar para outra tela, janela ou app. Sua voz continua sendo gravada sem interrupção.

### Ocultar o IndexOne das gravações

Quando você grava uma tela inteira, **Hide IndexOne from recordings** (na aba Entire screen do seletor e nos ajustes do plugin) decide se a janela principal do IndexOne aparece no vídeo. Vem ativada por padrão. Desative se quiser gravar o próprio IndexOne. A barra de gravação e as outras sobreposições do IndexOne nunca são gravadas. A chave vale na hora, também durante uma gravação.

## Reveja a gravação

Uma reunião com gravação de tela tem uma aba **Recording**. O player toca o vídeo da tela em sincronia com o áudio, e a linha do tempo tem uma faixa **Screen**: clique nela para pular para um momento. As partes hachuradas da faixa mostram onde a tela esteve oculta e só a sua voz foi gravada.

Você pode acoplar o player, reduzi-lo a um miniplayer, mostrá-lo em picture in picture ou em tela cheia, ou fechá-lo.

Para guardar uma cópia, escolha **Save video…** no menu More da reunião. Ele salva o vídeo da tela junto com o áudio da reunião.

## Telas nas suas notas

Quando uma reunião tem gravação de tela, o IndexOne escolhe os momentos em que a tela importou e adiciona alguns quadros deles à nota como imagens.

A chave é **Screens in AI notes**, nos ajustes do plugin, em **All your devices**. Vem ativada por padrão e é salva na sua conta.

> [!NOTE]
> No seu Mac, o texto de cada quadro é lido e usado como texto. As imagens em si só vão para a IA se você escolher **Allow sending images**, e só o Claude Code as recebe, até 36 quadros por nota de reunião. O Codex e a Ivy on this Mac recebem o texto reconhecido. Rostos, caligrafia e qualquer outra coisa visível em uma imagem não podem ser ocultados como o texto. Cada envio fica listado em What leaves this Mac no Analytics. Veja [Ocultação de dados](/docs/redaction/).

## Ajustes

Abra Settings e escolha **Screen recording** em Plugins. Os ajustes de **This Mac** ficam neste dispositivo:

| Ajuste | Opções |
| --- | --- |
| Default mode | Voice ou Voice + screen |
| Quality | 1080p ou 720p, cada uma com o tamanho por hora |
| Frame rate | 15 fps ou 30 fps, cada uma com o tamanho por hora |
| Hide IndexOne from recordings | Ativado ou desativado |

A página também mostra quantas horas de tela cabem, aproximadamente, no seu espaço livre e se o macOS permite que o IndexOne grave a sua tela.

## Armazenamento e pastas bloqueadas

Os vídeos de tela ficam no seu Mac como o áudio. Em uma pasta bloqueada, eles são criptografados junto com a linha do tempo dos títulos de janela.

O vídeo de tela conta para o limite de armazenamento em Settings › Storage. Quando o IndexOne libera espaço ali, ele remove primeiro o vídeo de tela das gravações mais antigas e depois o áudio delas. Notas e transcrições são mantidas, e a reunião informa que o vídeo foi removido para economizar espaço. Veja [Armazenamento](/docs/storage/).
