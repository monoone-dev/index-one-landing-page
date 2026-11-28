---
title: A IA em cada workspace
description: Escolha uma IA por workspace em Settings › AI Models: Ivy neste Mac, Ivy na web, Claude Code, Codex ou seu próprio servidor de IA local.
keywords: ai models, modelos de ia, ai in this workspace, ivy on this mac, ivy on the web, claude code, codex, servidor de ia local, whisper, transcrição, baixar o ivy, processamento de ia da organização
---

Cada workspace no IndexOne tem uma configuração de IA. Essa escolha decide quem faz a transcrição, a nota e as respostas do Ivy para tudo o que está nesse workspace. Você a define em Settings › AI Models.

## Uma escolha por workspace

Settings › AI Models começa com **AI in this workspace**. O subtítulo mostra a qual workspace a escolha se aplica, por exemplo "Applies only to On this Mac." Troque de workspace no seletor de espaços para definir os outros: On this Mac, Personal e cada uma das suas organizações têm a própria escolha.

A escolha vale para transcrição, notas, Ask Ivy, pessoas e tópicos, fatos, tradução e o assistente durante a reunião.

![A página de configurações AI Models com Ivy on this Mac selecionado para On this Mac, a linha de download do Ivy on this Mac e a seção Local AI server recolhida](shot:settings-models "Settings › AI Models para On this Mac")

## As opções e para onde vai o seu texto

Cada opção traz um selo que indica onde o trabalho acontece.

| Opção | Onde é oferecida | O que acontece |
| --- | --- | --- |
| Ivy on this Mac | Todos os workspaces | Feito neste Mac. Em On this Mac, nada vai para uma IA externa. Em Personal ou em uma organização, a gravação, a transcrição e a nota são salvas nesse workspace, sem IA externa. |
| Ivy on the web | Personal e organizações | As gravações vão para os servidores do IndexOne, que fazem a transcrição, a nota e as respostas. |
| Claude Code | Todos os workspaces | Transcrito neste Mac. Notas e respostas vão para o Claude Code, antes redigidas (com dados sensíveis removidos). |
| Codex | Todos os workspaces | Transcrito neste Mac. Notas e respostas vão para o Codex, antes redigidas (com dados sensíveis removidos). |
| Local AI server | Todos os workspaces, depois de você configurar um | Transcrito neste Mac. Um modelo que você mesmo executa escreve as notas e as respostas. Veja [Servidor de IA local](/docs/local-ai-server/). |

Ivy on this Mac é a opção padrão. Em Personal ou em uma organização, um Mac sem memória suficiente para o Ivy começa com Ivy on the web.

Claude Code e Codex são configurados uma vez em Settings › Connectors, em **AI connections**, e depois podem ser escolhidos em qualquer workspace. Uma opção que ainda não está pronta mostra **Needs setup**. Antes de o primeiro pedido sair deste Mac, o IndexOne pede sua permissão única, e todo pedido é redigido antes. Veja [Redação](/docs/redaction/) e [O que sai do seu Mac](/docs/data-flow/).

- **Claude Code** usa a ferramenta de linha de comando do Claude instalada no seu Mac. Você pode apontar o IndexOne para outro binário do Claude em Connectors. O IndexOne pede sua confirmação antes de usar um programa novo.
- **Codex** usa a ferramenta de linha de comando do Codex instalada. Se o cartão dela disser que é preciso configurar, execute `codex login` no Terminal. Cada pedido é efêmero, e as ferramentas do Codex, a leitura do workspace, a busca na web e os conectores ficam desativados.

> [!NOTE]
> Ollama, a API da Anthropic, o AI gateway e a transcrição Parakeet foram removidos como provedores separados na [3.15](/changelog/#v3.15.0). Ollama e servidores semelhantes voltaram pela seção Local AI server na [3.17.1](/changelog/#v3.17.1). Se um workspace usava um dos provedores removidos, ele passa a usar Ivy on this Mac, e o IndexOne avisa uma única vez.

## Baixar o Ivy

Ivy on this Mac precisa do modelo dele no seu Mac. Nada vem junto com o app. Abaixo das opções do workspace, a linha **Ivy on this Mac** mostra o estado:

- **Not downloaded**, com o tamanho e um botão **Download**.
- Uma barra de progresso durante o download.
- **Ready**, com o tamanho em disco, quando tudo está pronto.
- "This Mac doesn't have enough memory for Ivy." em um Mac que não consegue executá-lo.

Quando o Ivy está pronto, a linha também mostra o modelo usado para notas e respostas, com a quantização e a janela de contexto. Depois do download, Ivy on this Mac funciona sem rede.

## Transcrição com Whisper

Quando um workspace faz as transcrições neste Mac (todas as opções, exceto Ivy on the web), a fala é transcrita pelo Whisper, no seu Mac. Escolha o idioma e o modelo de transcrição em Settings › Transcription. O modelo é baixado uma vez e reutilizado em todas as gravações. Você também pode apontar o IndexOne para o seu próprio arquivo de modelo Whisper em **Custom model file**.

Com Ivy on the web, quem faz a transcrição é o servidor do IndexOne.

## Processamento de IA em uma organização

Uma organização tem uma configuração **AI processing** para todos os seus espaços, inclusive os novos. Proprietários e administradores a alteram em Settings › Organization › General.

Quando uma organização desativa o processamento nos servidores do IndexOne:

- Ivy on the web mostra "Turned off by your organization" e não pode ser escolhido.
- Um workspace que usava Ivy on the web passa para Ivy on this Mac, e o IndexOne avisa uma vez.
- Uma gravação salva em um espaço processado no servidor fica sem transcrição e sem nota até que um proprietário ou administrador volte a ativar o processamento.

Veja [Organizações](/docs/organizations/) para o restante das configurações da organização.
