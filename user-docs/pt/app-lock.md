---
title: Bloqueio do app e Touch ID
description: Bloqueie o IndexOne com Touch ID ou a senha do Mac, escolha quando ele bloqueia, bloqueie ao compartilhar a tela e proteja pastas, notas ou reuniões.
keywords: bloqueio do app, touch id, senha do mac, bloquear após, compartilhamento de tela, proteger, proteção, bloquear tudo, desbloquear, inatividade, app lock
---

O IndexOne pode pedir Touch ID ou a senha do Mac antes de abrir e se bloquear sozinho quando você se afasta ou compartilha a tela. Você também pode proteger um único Workspace, pasta, nota ou reunião, para que o conteúdo fique criptografado até você desbloquear.

![A página de ajustes Privacy & Security com a seção App lock no topo](shot:settings-privacy "Settings › Privacy & Security")

## Bloquear o app inteiro

Abra Settings › Privacy & Security › App lock.

- **Require Touch ID or your Mac password to open IndexOne** ativa o bloqueio. O IndexOne pede Touch ID ou a senha antes de salvar essa opção, para você não ficar trancado fora de um app que não consegue abrir.
- **Lock after** define quando o bloqueio acontece: **Immediately**, ou depois de **1 minute**, **5 minutes** (o padrão), **15 minutes** ou **1 hour** sem atividade. **Immediately** bloqueia assim que você troca para outro app ou oculta a janela.
- **Lock when screen sharing starts** bloqueia o IndexOne quando ele detecta Zoom, Teams, Meet, Webex, Slack ou outro app de compartilhamento de tela. Essa opção vem ativada por padrão.
- **Lock now** aparece quando o bloqueio está ativado e bloqueia o app na hora.

Desativar o bloqueio, escolher um tempo maior ou desativar **Lock when screen sharing starts** também exige Touch ID ou a senha.

Com o bloqueio ativado, o IndexOne sempre abre bloqueado. Um app bloqueado mostra apenas "IndexOne is locked". Escolha **Unlock** e use o Touch ID ou a senha do Mac.

Bloquear o app também bloqueia todas as pastas, notas e reuniões protegidas que você tinha desbloqueado.

> [!NOTE]
> A gravação e os apps conectados continuam funcionando com o IndexOne bloqueado. Um app de IA conectado pelo servidor MCP local ainda pode ler os workspaces que você permitiu. Para manter algo longe dos apps conectados, proteja o item (veja abaixo) ou desative o workspace nos ajustes de MCP. Veja [MCP](/docs/mcp/).

## Proteger um Workspace, pasta, nota ou reunião

Em On this Mac, você pode proteger um item individual:

- um Workspace ou uma pasta: escolha **Protect…** no menu dele na barra lateral;
- uma nota ou reunião: escolha **Protect…** no menu dela.

O painel lateral **Protect** abre. Ative **Require Touch ID or your Mac password**. O item, ou tudo o que está dentro de um Workspace ou pasta, fica então criptografado e oculto da busca, da Ivy e dos apps conectados até você desbloquear.

**Lock again after inactivity** define por quanto tempo um item desbloqueado fica aberto sem atividade: **Never**, **1 minute**, **5 minutes**, **15 minutes** ou **1 hour**. **Lock now** bloqueia o item imediatamente.

Algumas regras:

- Uma nota que pertence a uma reunião é protegida pela reunião.
- Uma nota ou reunião dentro de uma pasta bloqueada já está protegida pelo bloqueio da pasta.
- Para remover a proteção, abra **Protection…** e desligue a chave. O IndexOne pede que você confirme e pede Touch ID ou a senha. Tudo é descriptografado e volta a ficar visível.
- Um item protegido não pode ser excluído nem movido até você remover a proteção.

A proteção está disponível em On this Mac. Os espaços Personal e de organização ficam na sua conta IndexOne e usam as regras de acesso dessa conta. Veja [Organizações](/docs/organizations/).

## Desbloquear e bloquear de novo

Selecione um item bloqueado e escolha **Unlock**, depois use o Touch ID ou a senha do Mac. O item fica desbloqueado apenas nesta sessão.

A barra lateral mostra quantos itens protegidos estão desbloqueados, com o botão **Lock all**. Bloquear uma pasta também bloqueia tudo o que está dentro dela.

Pastas e itens desbloqueados também voltam a se bloquear sozinhos quando o IndexOne detecta que o compartilhamento de tela começou, mesmo com o App lock desativado.

## Diferente do Lock de uma nota

O bloqueio do editor, que deixa uma nota somente para leitura, é outra coisa. Ele não criptografa nada. Para criptografar uma nota, proteja-a como descrito acima.

Para saber como a proteção funciona por baixo, veja [O modelo de bloqueio](/docs/lock-model/).
