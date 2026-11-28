---
title: O modelo de bloqueio
description: Como o IndexOne criptografa sua biblioteca, como uma pasta bloqueada acrescenta uma segunda chave, o que um item bloqueado ainda mostra e o que fica oculto até você desbloqueá-lo.
keywords: modelo de bloqueio, criptografia, pasta bloqueada, protegido, keychain, touch id, sqlcipher, aes-256-gcm, compartilhamento de tela, oculto
---

Tudo em On this Mac é criptografado em repouso. Um Workspace, pasta, nota ou reunião bloqueado acrescenta uma segunda camada com chave própria, liberada somente pelo Touch ID ou pela senha do seu Mac. Esta página explica as duas camadas e o que um item bloqueado ainda mostra.

![A barra lateral com um Workspace bloqueado chamado Personal, mostrando apenas o nome e um botão Unlock](shot:spaces-locked "Um Workspace bloqueado mostra o nome e mais nada")

## Duas camadas de criptografia

**A biblioteca.** O IndexOne guarda sua biblioteca em um banco de dados criptografado com SQLCipher. A chave dele fica no Keychain do seu Mac e é lida quando o IndexOne inicia, sem pedir o Touch ID.

**Itens bloqueados.** Quando você protege um Workspace, pasta, nota ou reunião, o conteúdo é criptografado de novo com AES-256-GCM, usando uma chave para aquela pasta ou item. Essa chave, por sua vez, é protegida por uma chave no seu Keychain que só é liberada pelo Touch ID ou pela senha do seu Mac. Como proteger e desbloquear itens está em [App lock e Touch ID](/docs/app-lock/).

Cada parte criptografada fica vinculada à pasta e à reunião a que pertence, então não pode ser trocada de lugar e lida em outro.

## O que é criptografado em um item bloqueado

- Notas e seus textos.
- Transcrições e linhas do tempo das reuniões.
- Áudio gravado.
- Vídeo da tela, com a linha do tempo dos títulos de janela, se você gravou a tela.
- Arquivos e imagens anexados às notas.

Antes de o IndexOne remover a cópia legível, ele descriptografa o que acabou de gravar e confere se é idêntico. Se o Mac travar durante o bloqueio, seu conteúdo não se perde.

## O que um item bloqueado mostra

- Um Workspace ou pasta bloqueado mostra o nome na barra lateral e mais nada. Ao abri-lo, aparece o aviso de que está bloqueado e a opção **Unlock**.
- Uma nota ou reunião bloqueada aparece como **Protected** no lugar do título, e uma aba aberta também oculta o título.
- As tags das reuniões em uma pasta bloqueada ficam ocultas até você desbloqueá-la.
- A lixeira diz quantos dos seus itens pertencem a uma pasta bloqueada, mas não quais são.

## O que fica oculto até você desbloquear

Enquanto um item está bloqueado, o conteúdo dele fica de fora de:

- pesquisa e Ask;
- Ivy;
- o grafo e as pessoas e os tópicos que o IndexOne encontra;
- apps de IA conectados pelo servidor MCP local;
- backups. As pastas bloqueadas ficam sempre de fora de um backup, mesmo quando estão desbloqueadas nesta sessão.

O IndexOne não grava notas em uma pasta bloqueada. Uma gravação cuja pasta está bloqueada espera você desbloqueá-la antes de ser processada.

## Desbloquear vale para esta sessão

Desbloquear descriptografa o item apenas nesta sessão. Ele é bloqueado de novo quando você o bloqueia manualmente, depois do tempo de inatividade que você escolheu, quando o app é bloqueado e quando você fecha a janela ou sai do IndexOne. Bloquear remove as cópias legíveis. O conteúdo criptografado por baixo não é alterado.

Quando o IndexOne detecta que o compartilhamento de tela começou, ele bloqueia de novo todas as pastas e itens desbloqueados, para que a tela compartilhada não os mostre.

## Se uma chave for perdida

Se a chave de uma pasta bloqueada não puder ser lida, a pasta oferece **Can't unlock? Reset this folder…**. Redefinir exclui permanentemente as notas, transcrições e áudios bloqueados da pasta, e o IndexOne só prossegue se a chave realmente não puder ser recuperada.

Quando você muda para um novo Mac, a chave da biblioteca não vai junto. Crie um backup com **Restorable in IndexOne** ativado em Settings › Backups no seu Mac anterior e depois restaure-o em Settings › Imports no novo. Veja [Backups](/docs/backups/).

## Onde o modelo de bloqueio se aplica

Bloqueios e proteção se aplicam a On this Mac. Os espaços Personal e de organizações ficam guardados na sua conta IndexOne, e quem pode abri-los é definido lá. A cópia deles neste Mac é criptografada. Veja [O que sai do seu Mac](/docs/data-flow/).
