---
title: O que sai do seu Mac
description: O que o IndexOne guarda no seu Mac, as três mensagens pequenas que ele envia por padrão e o que só sai se você escolher, com como desativar cada uma.
keywords: privacidade, fluxo de dados, rede, verificação de atualização, estatísticas de uso, telemetria, login, nuvem, offline, o que sai deste mac
---

O IndexOne foi feito para funcionar primeiro no seu Mac. Esta página lista cada tipo de tráfego de rede no IndexOne: o que nunca sai, as três mensagens pequenas enviadas por padrão e tudo o que só sai depois de você escolher.


Para os planos e as cotas na nuvem, veja [Planos e cobrança](/docs/plans-and-billing/). O conteúdo padrão na nuvem é armazenado e processado em servidores legíveis pelo operador, sem criptografia de ponta a ponta. Os bloqueios locais do Mac não mudam esse limite. A ocultação por padrões não é anonimização completa.

## Fica neste Mac

Enquanto você trabalha em **On this Mac** com **Ivy on this Mac** como IA, seu conteúdo não sai do Mac:

- O áudio das suas gravações e o vídeo da tela, se você gravar a tela.
- As transcrições. O Whisper transcreve neste Mac.
- Notas, reuniões, tarefas, lembretes e as pessoas e os temas que o IndexOne encontra neles.
- As respostas da Ivy on this Mac e o índice de busca por trás do Ask.
- As chaves que criptografam sua biblioteca e suas pastas bloqueadas.

O servidor MCP local, que permite que apps de IA no seu Mac leiam o IndexOne, também roda neste Mac. Veja [MCP](/docs/mcp/).

## Sai por padrão

Três mensagens pequenas são enviadas sem você fazer nada. Nenhuma delas leva reuniões, notas, transcrições ou gravações, e você pode desativar a verificação de atualização e as estatísticas de uso. A verificação de versão para junto com a verificação de atualização, a menos que uma conta já tenha feito login neste Mac.

| O quê | Para onde vai | O que envia | Como desativar |
| --- | --- | --- | --- |
| Verificação de atualização | GitHub, onde o IndexOne é publicado | Um pedido da versão mais recente do IndexOne. Sem reuniões, notas nem dados da conta | Settings › Privacy & Security › Update check › **Check for updates on launch** |
| Verificação de versão | Servidor do IndexOne | Ao abrir e depois a cada hora: uma pergunta se a sua versão ainda é compatível, com a versão do app. Sem reuniões, notas nem dados da conta | Roda enquanto **Check for updates on launch** estiver ativado. Se uma conta já fez login neste Mac, continua rodando mesmo com a chave desligada |
| Estatísticas de uso | Servidor do IndexOne | Uma vez por dia: um ID de instalação aleatório, a versão do app, a versão do macOS, o tipo de processador, o idioma do sistema e se você está logado | Settings › Privacy & Security › Usage statistics › **Send anonymous usage statistics** |

A verificação de atualização roda uma vez ao abrir. A verificação de versão roda ao abrir e depois a cada hora, e pergunta ao servidor do IndexOne apenas se a versão que você está usando ainda é compatível. Com a verificação de atualização desativada, **Check for updates** em Settings › About continua funcionando, porque é você quem pede ao apertá-lo. Quando você aceita uma atualização, o IndexOne a baixa da página pública de versões no GitHub e confere a assinatura antes de instalar. Veja [Instalação e atualizações](/docs/install-and-updates/).

As estatísticas de uso são enviadas pela primeira vez pouco depois de abrir o app e depois no máximo uma vez por dia. Com a chave desligada, nada é enviado.

> [!NOTE]
> Se você estiver logado na sua conta IndexOne, a mensagem diária de uso é enviada com o login da sua conta, como as outras solicitações à sua conta. Desligue a chave se não quiser que ela seja enviada.

## Sai somente se você escolher

Tudo abaixo só acontece depois que você ativa a opção, faz login ou aperta um botão.

| O que você escolhe | O que sai do seu Mac | Para onde vai |
| --- | --- | --- |
| Fazer login | Seus dados de login, ou um login com Apple, Google ou GitHub | Servidor do IndexOne |
| Salvar em Personal ou em um espaço de organização | A reunião ou a nota, com a gravação, a transcrição, a nota e os arquivos | Sua conta IndexOne |
| Ivy on the web | Gravações e perguntas, para a transcrição, a nota e as respostas; para Study notes e perguntas sobre imagens, também as imagens ou os quadros de vídeo selecionados | Servidores do IndexOne e o provedor do modelo de IA dele |
| Claude Code ou Codex | Transcrições, notas e perguntas, com os dados pessoais removidos antes | Anthropic (Claude Code) ou OpenAI (Codex), pelo programa no seu Mac |
| Servidor de IA local em outra máquina | Texto da reunião, com os dados pessoais removidos antes | Somente o endereço que você digitou e confirmou |
| Imagens das notas | Até quatro imagens por pergunta, ou até 36 quadros de uma gravação de tela por nota | Claude Code |
| Imagens de um vídeo importado | Quadros do vídeo, lidos para colocar até 45 capturas de tela na nota, só se você permitir para aquele vídeo | Claude Code ou Codex |
| Conectores | Sua consulta de busca, com os dados pessoais removidos antes | Brave, Jira, Slack, Notion ou ClickUp |
| Plugins e skills da Ivy | Seu pedido para navegar, instalar ou ativá-los | Sua conta IndexOne |
| Feedback | Seu relato, e a captura de tela, as imagens e os detalhes técnicos que você deixar anexados | Servidor do IndexOne |
| Relatórios de erros | Somente se você concordar: o tipo de erro, o local no código, a versão do app e do sistema, o modelo de tela e um número de relatório aleatório. Sem reuniões, notas, texto do erro, conta nem e-mail. Desative em Settings › Privacy & Security | O servidor do IndexOne |
| Download de modelos | Um pedido de download. Sem conteúdo de reunião | Hugging Face |

### Espaços Personal e de organização

O seletor de espaços no topo da barra lateral tem **On this Mac**, **Personal** e suas organizações. O On this Mac fica só no seu Mac. Os espaços Personal e de organização ficam na sua conta IndexOne, então o conteúdo deles é armazenado nos servidores do IndexOne. Veja [Organizações](/docs/organizations/).

O Personal e cada organização de que você faz parte também guardam uma cópia criptografada neste Mac, para abrirem sem conexão de rede. As edições feitas offline são enviadas quando você voltar a ficar online. Para tirar uma gravação da organização, escolha **Move to On this Mac** no menu da reunião; ela passa a ficar só neste Mac.

### Onde os espaços na nuvem rodam

Nós hospedamos os servidores e o banco de dados do IndexOne na União Europeia (AWS, Suécia). No modo padrão de Ivy na nuvem, o texto necessário para uma tarefa vai para a Anthropic, que pode processá-lo fora do EEE. Para Study notes e para perguntas sobre imagens, as imagens ou os quadros de vídeo selecionados também vão para lá. Veja a [Política de Privacidade](https://app.index-one.io/legal/en/privacy-policy.html) para mais detalhes.

### IA na nuvem

Cada workspace tem um ajuste de IA em Settings › AI Models › AI in this workspace. **Ivy on this Mac** e um servidor de IA local neste Mac mantêm tudo aqui. Estas escolhas enviam conteúdo para fora do Mac:

- **Ivy on the web** (Personal e organizações): as gravações vão para os servidores do IndexOne, que fazem a transcrição, a nota e as respostas. Para Study notes e perguntas sobre imagens, as imagens ou os quadros de vídeo selecionados também vão para o provedor do modelo de IA.
- **Claude Code** e **Codex**: as gravações são transcritas neste Mac. A transcrição, as notas e as perguntas vão para a Anthropic ou a OpenAI pelo programa `claude` ou `codex` no seu Mac. E-mails, números de cartão e de conta bancária e telefones são removidos antes, e os nomes também, se você ativar a ocultação de nomes.

O Claude Code e o Codex ficam desativados até você permitir o processamento na nuvem uma vez, em Settings › Privacy & Security › Cloud processing. Perguntar à Ivy on the web exige a mesma permissão. Veja [Ocultação de dados e processamento na nuvem](/docs/redaction/) para saber o que é removido e como ver o que foi enviado.

### Servidor de IA local

Um servidor de IA local em `localhost` neste Mac mantém tudo aqui. Um servidor em qualquer outro endereço só é usado depois que você confirma esse endereço exato, recebe a mesma ocultação de um provedor na nuvem, e o IndexOne contata apenas o endereço que você digitou. Veja [Servidor de IA local](/docs/local-ai-server/).

### Conectores

Busca na web, Jira, Slack, Notion e ClickUp em Settings › Connectors vêm desativados por padrão. Cada um pede um consentimento único antes de enviar qualquer coisa e envia apenas a sua consulta de busca, ocultada antes, nunca as suas notas ou transcrições. As chaves e os tokens deles ficam no Keychain do seu Mac.

### Plugins e skills da Ivy

Navegar, instalar e ativar plugins e skills da Ivy exige a sua conta IndexOne. Depois de instalados, os plugins continuam funcionando quando o Mac está offline. Veja [Plugins](/docs/plugins/) e [Skills da Ivy](/docs/ivy-skills/).

### Feedback

**Send feedback** envia seu título e seu texto para a equipe do IndexOne. Suas notas, gravações e transcrições nunca são anexadas. Uma captura de tela da janela, as imagens que você adicionar e os detalhes técnicos (a versão do app e do sistema, a tela em que você estava, o idioma e qualquer código de erro) só são enviados se você os deixar no relato. Uma captura de tela mostra tudo o que está na janela, então confira antes de enviar. Veja [Feedback](/docs/feedback/).

### Download de modelos

Os modelos Whisper, Ivy, de detecção de falantes, de busca semântica e de ocultação de nomes são baixados do Hugging Face quando você os configura ou na primeira vez que um recurso precisa de um. Um download não envia nenhum conteúdo de reunião.

## Veja o que foi enviado

O Analytics tem um painel **What leaves this Mac**. Para os últimos 7, 30 ou 90 dias, ele mostra as chamadas à nuvem, os tokens enviados, o que foi removido antes do envio e cada chamada recente com o destino e o modelo. Veja [Gráfico e analytics](/docs/graph-and-analytics/).
