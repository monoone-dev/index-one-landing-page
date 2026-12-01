---
title: Ocultação de dados e nuvem
description: O que o IndexOne remove do texto antes de enviá-lo ao Claude Code, ao Codex ou a um servidor de IA na rede, como funciona a ocultação de nomes e como ver o que foi enviado.
keywords: ocultação de dados, redação, processamento na nuvem, consentimento, ocultação de nomes, e-mails, telefones, números de cartão, claude code, codex, o que sai deste mac
---

Antes de o texto ir para uma IA na nuvem, o IndexOne remove os dados pessoais dele e os coloca de volta nas suas notas depois. Nada vai para o Claude Code ou o Codex até você permitir o processamento na nuvem uma vez, e cada chamada fica listada no Analytics.


Para os planos e as cotas na nuvem, veja [Planos e cobrança](/docs/plans-and-billing/). O conteúdo padrão na nuvem é armazenado e processado em servidores legíveis pelo operador, sem criptografia de ponta a ponta. Os bloqueios locais do Mac não mudam esse limite. A ocultação por padrões não é anonimização completa.

## Quando a ocultação se aplica

A ocultação roda neste Mac antes de o texto ser enviado para:

- o **Claude Code**, pelo programa `claude` no seu Mac, que o envia à Anthropic;
- o **Codex**, pelo programa `codex` no seu Mac, que o envia à OpenAI;
- um **Local AI server** em um endereço que não é deste Mac.

Ela cobre transcrições, notas, suas perguntas, o glossário e o contexto enviado junto. As buscas dos conectores (busca na web, Jira, Slack, Notion, ClickUp) enviam apenas a sua consulta, ocultada do mesmo jeito.

A **Ivy on this Mac** e um Local AI server neste Mac mantêm tudo aqui, então nada precisa ser removido. A **Ivy on the web** funciona de outro jeito: suas gravações vão para os servidores do IndexOne, que fazem a transcrição e a nota. Veja [O que sai do seu Mac](/docs/data-flow/).

## O que é removido

O IndexOne troca isto por marcadores antes de o texto sair:

- endereços de e-mail;
- números de cartão e de conta bancária;
- números de telefone.

Quando a resposta ou a nota volta, o IndexOne coloca os valores reais de volta, então suas notas se leem normalmente.

Datas e valores são mantidos, então uma nota continua dizendo quando algo vence e quanto custa.

## Ocultação de nomes

Por padrão, os nomes das pessoas **não** são removidos. A busca por padrões não consegue encontrar nomes de forma confiável, então, sem a ocultação de nomes, eles saem do Mac junto com a transcrição.

Para ocultar os nomes também, abra Settings › Privacy & Security e escolha **Turn on name masking (download model)**. O IndexOne baixa um modelo pequeno uma única vez; o download não envia nenhum conteúdo de reunião. O modelo roda neste Mac e troca os nomes das pessoas, em polonês e inglês, antes de qualquer texto sair. Quando estiver pronto, a página mostra **Name masking on**.

![A página de ajustes Privacy & Security com as seções sobre o que é removido antes de o texto sair e o processamento na nuvem](shot:settings-privacy "O que é removido antes de o texto sair, ocultação de nomes e processamento na nuvem")

### Durante uma gravação

O modelo de ocultação de nomes não pode rodar enquanto você grava. Se você perguntar algo a uma IA na nuvem durante uma gravação, o IndexOne não envia a pergunta e avisa. Você pode perguntar de novo depois da gravação ou escolher **Send without name masking** para aquela pergunta. Uma chamada assim aparece marcada como **Names not masked** no Analytics.

## Permissão de processamento na nuvem

O Claude Code e o Codex ficam desativados até você permitir o processamento na nuvem uma vez. Escolha **Allow cloud processing** em Settings › Privacy & Security › Cloud processing, ou no aviso que o IndexOne mostra na primeira vez que uma IA na nuvem é necessária. A página então mostra **Cloud processing allowed**. Perguntar à Ivy on the web exige a mesma permissão.

Você pode continuar usando a Ivy on this Mac sem nuvem nenhuma.

### Parar o processamento na nuvem

O IndexOne 3.19 não tem uma chave para retirar a permissão. Para parar de enviar texto a uma IA na nuvem, escolha **Ivy on this Mac** em Settings › AI Models › AI in this workspace em cada workspace que usa o Claude Code, o Codex ou a Ivy on the web. Veja [Modelos de IA](/docs/ai-models/).

Um pedido que já está a caminho ainda pode terminar.

## Imagens nas notas

O IndexOne lê neste Mac o texto dentro das imagens das suas notas. Esse texto viaja com a nota como o resto do texto dela e é ocultado do mesmo jeito.

As imagens em si ficam neste Mac, a menos que você ative **Send note images to the AI model** em Settings › Privacy & Security › Images in notes. Ela vem desativada por padrão. Quando está ativada, as imagens vão para o Claude Code:

- no Ask, até quatro imagens das notas sobre as quais você pergunta, como cópias menores e sem metadados;
- nas notas de reunião, até 36 quadros da gravação de tela da reunião.

Rostos, caligrafia e qualquer outra coisa visível em uma imagem não podem ser ocultados como o texto. O Codex e a Ivy on this Mac recebem apenas o texto reconhecido neste Mac.

## Arquivamento automático

Quando uma IA na nuvem arquiva uma nota para você, ela recebe a sua instrução, o título do item, até três rótulos, o mês e o tipo dele e os nomes das suas pastas. Ela nunca recebe transcrições, notas completas nem áudio.

## Veja o que foi enviado

O Analytics tem um painel **What leaves this Mac**. Para os últimos 7, 30 ou 90 dias, ele mostra:

- **Cloud calls** e **Tokens sent**;
- quantos e-mails, telefones, cartões e nomes foram removidos;
- os tokens **By model** e **By day**;
- **Recent calls**, com o destino, o workspace, o modelo, as imagens enviadas e a marca **Names not masked**.

O painel registra contagens, tamanhos e destinos, nunca o texto que foi enviado. Veja [Gráfico e analytics](/docs/graph-and-analytics/).
