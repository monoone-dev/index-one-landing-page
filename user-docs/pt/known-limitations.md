---
title: Limitações conhecidas
description: Veja do que o IndexOne precisa e onde ele para, como versões de Mac e macOS, duração das gravações, mascaramento de nomes, bloqueios e uso offline.
keywords: limitações conhecidas, requisitos, apple silicon, macos, limite de gravação, duração do vídeo, memória, offline, mascaramento de nomes, backups, known limitations
---

Confira esta página antes de contar com o IndexOne para algo importante, ou quando faltar um recurso no seu Mac.

## Mac e macOS

- O IndexOne precisa de um Mac com Apple Silicon (M1 ou posterior) e macOS 13.4 ou posterior. Ele não roda em Macs Intel.
- A [Gravação de tela](/docs/screen-recording/) precisa do macOS 14 ou posterior.
- A Ivy neste Mac precisa de memória suficiente. Se a sua for pequena demais, Ajustes › Processamento › Mais informa **Este Mac não tem memória suficiente para a Ivy.** Você pode escolher outra IA ali. Veja [Escolha sua IA](/docs/ai-models/).

## Duração das gravações

| O que você grava ou importa | Duração máxima |
| --- | --- |
| Uma gravação em Neste Mac, ou em Pessoal quando o seu Mac faz a transcrição | 4 horas |
| Uma gravação processada nos servidores do IndexOne | 2 horas |
| Uma gravação salva em uma organização | 2 horas |
| Um vídeo importado | 2 horas |

O IndexOne avisa 10 minutos antes de uma gravação atingir o limite. Para uma reunião mais longa, conclua a gravação e comece outra. Pouco armazenamento na conta pode encurtar ainda mais o tempo.

## Privacidade

- **Os nomes são enviados à IA externa.** Na versão 3.42, o modelo de mascaramento de nomes não pode ser baixado, então o mascaramento só funciona em Macs que já o têm. Mesmo neles, pode deixar passar nomes. Veja [Mascaramento e processamento na nuvem](/docs/redaction/).
- **Imagens não podem ser mascaradas.** Se você permitir o envio de imagens, rostos, letra manuscrita e texto nelas vão como estão.
- **O conteúdo da conta não tem criptografia de ponta a ponta.** Veja [O que sai do seu Mac](/docs/data-flow/).

## Bloqueios

- Pastas protegidas funcionam apenas em Neste Mac.
- Bloquear o app não interrompe uma gravação em andamento.
- O compartilhamento de tela é detectado pelas janelas de apps conhecidos, então um compartilhamento pode passar despercebido.
- Uma pasta protegida só abre com a chave no Keychain daquele Mac. Se a chave for perdida, o conteúdo não pode ser recuperado. Veja [Bloquear o app e as pastas](/docs/app-lock/).

## Backups

- Os backups deixam de fora áudio, gravações de tela, tarefas, a lixeira e pastas protegidas.
- Os arquivos de backup não são criptografados.
- Não há backups programados. Veja [Backups](/docs/backups/).

## Trabalhar offline

- Neste Mac funciona offline depois de baixados os modelos, desde que você use a Ivy neste Mac.
- Pessoal e as organizações precisam de conexão na primeira vez. Depois disso, você pode abrir a cópia no seu Mac offline, e suas edições são enviadas quando você volta a ficar online.
- Claude Code, Codex, Ivy na web e serviços ligados precisam de conexão.

## Lugares de conta

- Quando o armazenamento da conta está cheio, novas gravações e envios para a conta são pausados. Veja [Armazenamento](/docs/storage/).
- As fontes nas respostas da Ivy mostram o horário na gravação apenas em Pessoal e nas organizações. Em Neste Mac, a fonte abre a gravação sem um horário.
