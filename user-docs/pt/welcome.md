---
title: Boas-vindas ao IndexOne
description: O que é o IndexOne, onde ficam suas notas (On this Mac, Personal, organizações), o que permanece local e o Mac necessário para rodá-lo.
keywords: boas-vindas, visão geral, primeiros passos, local-first, on this mac, personal, organizações, requisitos do sistema, apple silicon
---

O IndexOne grava suas reuniões, transcreve e escreve uma nota limpa de cada uma. De fábrica, tudo isso acontece no seu Mac, e suas notas podem sair do app como Markdown simples sempre que você quiser.


Para os planos e as cotas na nuvem, veja [Planos e cobrança](/docs/plans-and-billing/). O conteúdo padrão na nuvem é armazenado e processado em servidores legíveis pelo operador, sem criptografia de ponta a ponta. Os bloqueios locais do Mac não mudam esse limite. O mascaramento por padrões não é anonimização completa.

## Três lugares onde seu trabalho fica

O seletor de espaços, no alto da barra lateral, escolhe onde você trabalha. Há três tipos de lugar, e cada um diz em uma linha curta onde ficam as notas dele.

| Lugar | Quem vê | Onde fica guardado |
| --- | --- | --- |
| **On this Mac** | Só você | Em uma biblioteca criptografada neste Mac. Não precisa de conta. |
| **Personal** | Só você | Na sua conta IndexOne, com uma cópia criptografada neste Mac. |
| Uma **organização** | Os membros de cada espaço | Na organização, dentro da sua conta IndexOne, com uma cópia criptografada neste Mac. |

On this Mac é onde você começa. Funciona sem conta e sem conexão com a rede. Personal e as organizações aparecem depois que você entra em uma conta IndexOne. O conteúdo deles fica guardado na conta, então outras pessoas de uma organização, e o IndexOne na web, veem os mesmos espaços que você. A cópia no seu Mac também permite abri-los offline. Veja [Organizações e Personal](/docs/organizations/).

## Local-first

- **On this Mac fica neste Mac.** A gravação e a transcrição rodam no seu Mac. Por padrão, Ivy, o assistente de IA, também escreve notas e respostas com um modelo no seu Mac (Ivy on this Mac).
- **A IA na nuvem é uma escolha.** Cada lugar tem uma configuração de IA em Settings › AI Models. Claude Code, Codex e, para Personal e organizações, Ivy on the web são opcionais. Antes de o texto ir para o Claude Code ou o Codex, o IndexOne remove e-mails, números de telefone e números de cartão, e pode mascarar nomes. Veja [Modelos de IA](/docs/ai-models/).
- **Um único armazenamento.** Em On this Mac, um banco de dados criptografado guarda sua biblioteca. O app e o servidor MCP local leem o mesmo armazenamento, então nunca existe uma segunda cópia para ficar fora de sincronia.
- **Seu para guardar.** Uma reunião pode ser copiada ou salva como Markdown ou PDF, e um backup grava suas notas e transcrições como arquivos `.md` simples.

> [!NOTE]
> Algumas coisas usam a rede. O IndexOne verifica no GitHub se há uma nova versão ao abrir, envia uma pequena mensagem de uso por dia (sem notas, gravações nem nomes; anônima apenas enquanto você está sem login), e ambos podem ser desativados em Settings › Privacy & Security. O conteúdo de Personal e das organizações fica na sua conta IndexOne. Plugins e skills do Ivy exigem que você tenha entrado na conta, e um relatório de feedback que você envia vai para a equipe do IndexOne. [Fluxo de dados](/docs/data-flow/) lista tudo o que sai do seu Mac.

## Requisitos do sistema

- Um Mac com Apple Silicon (M1 ou posterior). Macs Intel não são compatíveis a partir da 3.19.
- macOS 13.4 ou posterior.
- Espaço em disco para o modelo de fala que você escolher e para as suas gravações.

## Para onde ir em seguida

- [Sua primeira gravação](/docs/first-recording/): da abertura até uma nota pronta.
- [Workspaces e pastas](/docs/workspaces/): como On this Mac é organizado.
- [Organizações e Personal](/docs/organizations/): entre na conta e compartilhe o trabalho com uma equipe.
- [Ivy](/docs/ivy/): faça perguntas sobre suas reuniões e notas.
- [Modelos de IA](/docs/ai-models/): escolha quem escreve suas transcrições, notas e respostas.
- [Fluxo de dados](/docs/data-flow/): o que fica no seu Mac e o que sai dele.
