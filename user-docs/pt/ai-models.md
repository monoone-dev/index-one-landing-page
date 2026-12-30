---
title: Escolha sua IA
description: Escolha qual IA escreve suas notas e respostas em cada lugar, da Ivy neste Mac ou na web ao Claude Code, Codex ou seu próprio servidor.
keywords: processamento, modelos de ia, ivy neste mac, ivy na web, claude code, codex, processamento na nuvem, whisper, modelo de transcrição, baixar ivy, ai models
---

Você decide qual IA escreve suas notas e respostas e se isso acontece no seu Mac. Neste Mac, Pessoal e cada organização guardam a própria escolha.

![A página Processamento dos ajustes de Neste Mac: a Ivy neste Mac escreve o texto, com as seções Processamento na nuvem e Imagens e mascaramento abaixo](shot:settings-ai "Ajustes › Processamento")

## Mudar a IA de um lugar

1. Vá até o lugar no seletor no topo da barra lateral.
2. Abra Ajustes › Processamento.
3. Ao lado de **Quem escreve o texto**, escolha **Alterar**.
4. Escolha uma IA. O IndexOne mostra o que seria enviado e para onde, e depois pede que você confirme.

A mudança vale a partir da próxima nota ou pergunta. O que você já tem fica como está. **Rever**, ao lado de **Pedido de teste**, mostra o caminho que seu texto faz agora.

## O que cada opção faz

| Opção | Transcrição | Notas e respostas |
| --- | --- | --- |
| **Ivy neste Mac** | Neste Mac | Neste Mac |
| **Ivy na web** (só Pessoal e organizações) | Nos servidores do IndexOne | Nos servidores do IndexOne |
| **Claude Code** | Neste Mac | Enviadas ao Claude Code |
| **Codex** | Neste Mac | Enviadas ao Codex |
| **Servidor de IA local** (depois de configurado) | Neste Mac | No servidor que você roda |

A Ivy neste Mac é o padrão. Em Pessoal e nas organizações, um Mac sem memória suficiente para ela começa com a Ivy na web.

Com a Ivy neste Mac, nada vai para uma IA externa. Em Pessoal ou em uma organização, a gravação terminada, a transcrição e a nota ainda são salvas naquele lugar. [O que sai do seu Mac](/docs/data-flow/) traz o quadro completo.

## Baixar a Ivy

A Ivy neste Mac precisa de um modelo, que você baixa uma vez. Abra Ajustes › Processamento › Mais. A linha **Ivy neste Mac** mostra o tamanho e um botão **Baixar**, ou **Pronto** quando o modelo já está no lugar. Se o seu Mac não puder rodá-lo, a linha informa.

## Usar o Claude Code ou o Codex

Os dois usam a ferramenta de linha de comando instalada no seu Mac e o seu próprio login nela.

1. Instale a ferramenta e entre na conta dela. O Codex precisa ser da versão 0.147 ou posterior.
2. Abra Ajustes › Processamento › Mais e confira o cartão dela em **Ligações de IA**. Se faltar algo, o cartão diz o que fazer.
3. Escolha a ferramenta em **Quem escreve o texto**.
4. Se o processamento na nuvem estiver desativado, escolha **Permitir e usar**.

Essa permissão vale para as duas ferramentas em todos os lugares que as usam. Para retirá-la, escolha **Desativar** em **Processamento na nuvem**. Depois disso, elas não podem escrever novas notas ou respostas até você permitir de novo.

E-mails, números de telefone, números de cartão e números de conta bancária são mascarados antes de o texto ser enviado. Os nomes só são mascarados quando o mascaramento de nomes está ativado e o modelo já está no seu Mac. Na versão 3.42, esse modelo não pode ser baixado. Veja [Mascaramento e processamento na nuvem](/docs/redaction/).

## Escolher o modelo de transcrição

As transcrições feitas no seu Mac usam o Whisper. Abra Ajustes › Som e intervenientes para definir o **Idioma falado**, ver o **Modelo no Mac** e baixar outro. **Ficheiro próprio** permite usar um arquivo de modelo Whisper que você já tem.

## Quando uma organização desativa o processamento

Proprietários e administradores podem desativar o processamento nos servidores do IndexOne. A Ivy na web então mostra “Desativado pela sua organização” e não pode ser escolhida. O processamento no seu Mac continua funcionando. Veja [Pessoal e organizações](/docs/organizations/).
