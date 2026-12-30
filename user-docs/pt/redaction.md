---
title: Mascaramento e processamento na nuvem
description: Permita ou interrompa o processamento na nuvem, veja o que o IndexOne remove do texto antes de uma IA externa recebê-lo e o que não é escondido.
keywords: mascaramento, anonimização, processamento na nuvem, mascaramento de nomes, e-mails, números de telefone, cartões, iban, claude code, codex, imagens, chamadas a modelos, redaction
---

Quando você usa uma IA fora do seu Mac, o IndexOne antes remove do texto certos dados pessoais. Esta página mostra como permitir ou interromper esse tráfego e o que o mascaramento deixa passar.

![A página Processamento com a IA atual e os ajustes de processamento na nuvem e de imagens](shot:settings-ai "Ajustes › Processamento")

## Permitir ou interromper o processamento na nuvem

O Claude Code e o Codex não funcionam até você permitir o processamento na nuvem.

1. Abra Ajustes › Processamento.
2. Ao lado de **Quem escreve o texto**, escolha **Alterar** e selecione uma IA.
3. Leia onde suas notas são guardadas, o que a IA recebe e o que é removido.
4. Escolha **Permitir e usar**.

A permissão vale para o Claude Code e o Codex em todos os lugares que os usam. Para retirá-la, escolha **Desativar** em **Processamento na nuvem**. Novas notas e respostas não podem ser feitas com eles até você permitir de novo. Você pode mudar para **Ivy neste Mac**.

**Rever**, ao lado de **Pedido de teste**, mostra o caminho atual a qualquer momento.

## O que é sempre removido

O IndexOne procura estes padrões e os substitui antes de enviar:

- endereços de e-mail
- números de telefone
- números de cartão
- números de conta bancária

Os valores reais são recolocados na nota ou na resposta no seu Mac. Datas e valores são enviados, porque um resumo precisa deles.

Isso vale para o Claude Code, o Codex, um [servidor de IA próprio](/docs/local-ai-server/) em outro computador e as buscas em serviços ligados. Com a Ivy neste Mac, nada é enviado, então nada é removido.

A Ivy na web funciona de outra forma. Suas gravações vão para os servidores do IndexOne como estão. Veja [O que sai do seu Mac](/docs/data-flow/).

## Nomes

> [!WARNING]
> Na versão 3.42, o modelo de mascaramento de nomes não pode ser baixado, então não é possível ativar o mascaramento de nomes pela primeira vez. Conte que os nomes serão enviados a uma IA externa. Se um nome não pode sair do seu Mac, use a Ivy neste Mac.

O mascaramento de nomes continua funcionando nos Macs que já têm o modelo. Ele encontra nomes em textos em polonês e inglês e pode deixar passar alguns. A opção é **Ocultar e-mails e nomes antes do envio**, em Ajustes › Processamento. Os e-mails são removidos com ela ativada ou não.

Nesses Macs, o mascaramento é pausado durante uma gravação. Uma pergunta que você faz nesse momento fica retida. Escolha **Enviar sem mascaramento de nomes** para enviá-la mesmo assim, ou guarde-a até a gravação terminar.

## Imagens

O texto das imagens é lido no seu Mac e enviado com o texto da nota, depois que os mesmos padrões são removidos.

As imagens ficam no seu Mac, a menos que você ative **Enviar as imagens das notas ao modelo de IA**, que funciona com o Claude Code, ou permita imagens em um vídeo que você importa. Nada dentro de uma imagem pode ser mascarado, inclusive rostos, letra manuscrita e nomes em um slide.

## Conferir o que foi removido

Mude para **Neste Mac** e abra Ajustes › Chamadas a modelos. **Padrões removidos** mostra o total. **Detalhes**, ao lado de uma chamada, lista quantos e-mails, números de telefone, cartões e nomes foram removidos e informa quando os nomes não foram mascarados.

## O que o mascaramento não faz

O mascaramento esconde padrões. Ele não torna um texto anônimo. Cargos, nomes de empresas, projetos e a própria história ainda podem identificar alguém. Um número escrito de um jeito incomum também pode passar. Para reuniões sensíveis, mantenha o trabalho em Neste Mac com a Ivy neste Mac.
