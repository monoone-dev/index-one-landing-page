---
title: O que sai do seu Mac
description: Veja o que o IndexOne guarda no seu Mac, o que envia por padrão e como desativar cada item, e o que só sai quando você escolhe.
keywords: privacidade, fluxo de dados, rede, verificação de atualizações, estatísticas de uso, relatórios de erro, telemetria, processamento na nuvem, conta, offline, chamadas a modelos
---

Use esta página para decidir o que você deixa o IndexOne enviar. Ela mostra o que fica no seu Mac, o que sai por padrão e o que só sai depois que você escolhe.

## O que fica neste Mac

Quando você trabalha em **Neste Mac** e a **Ivy neste Mac** escreve o texto, o seu conteúdo é criado e guardado no seu computador:

- gravações de áudio e de tela
- transcrições, feitas por um modelo de fala no seu Mac
- notas, tarefas, lembretes, pessoas e assuntos
- perguntas à Ivy, as respostas dela e o índice de busca
- chaves de criptografia, que ficam no Keychain do macOS

Você não precisa de conta para isso. Depois de baixados os modelos, funciona sem conexão de rede.

## O que o IndexOne envia por padrão

Nenhuma destas mensagens contém reuniões, notas, transcrições ou nomes de arquivos.

| O quê | O que contém | Como desativar |
| --- | --- | --- |
| Verificação de atualizações, uma vez a cada abertura | Uma requisição ao GitHub pela versão mais nova, com o nome e a versão do app | Ajustes › Atualizações › Mais › **Verificar atualizações ao abrir** |
| Verificação de versão, ao abrir e depois a cada hora | A versão do seu app, enviada ao IndexOne para saber se ela ainda tem suporte | A mesma opção, se nenhuma conta foi usada neste Mac |
| Estatísticas de uso, no máximo uma vez por dia | Um ID de instalação aleatório, a versão do app, a versão do macOS, o tipo de processador, o idioma e a região do sistema | Ajustes › Comunicar um problema › **Enviar estatísticas de utilização** |
| Modelos auxiliares de fala, na primeira vez que uma gravação precisa deles | Uma requisição de download ao Hugging Face | Ajustes › Som e intervenientes › **Ignorar os silêncios** e **Distinguir as vozes na gravação**, antes da primeira gravação |

Depois que uma conta é usada neste Mac, a verificação de versão acontece mesmo com a opção desativada. As estatísticas de uso são enviadas sem a sua conta.

## O que só sai quando você escolhe

### Relatórios ao IndexOne

- **Relatórios de erro.** O IndexOne pergunta uma vez se deve enviá-los. Se você concordar, um relatório contém o tipo e o código do erro, o lugar no código do app, as versões do app e do macOS, o horário, o tipo de tela e um ID de relatório aleatório. Ele deixa de fora o texto do erro, o seu conteúdo e a sua conta. Mude isso em Ajustes › Comunicar um problema › **Enviar relatórios de erro**.
- **Feedback.** Um relatório que você escreve vai para o IndexOne com as imagens e os detalhes técnicos que você deixar anexados. Depois o IndexOne verifica se há respostas. Veja [Obter ajuda](/docs/diagnostics/).

### Sua conta

- **Entrar na conta** envia seus dados de login ao IndexOne, ou usa Apple, Google ou GitHub.
- **Pessoal e organizações** guardam o conteúdo nos servidores do IndexOne, ou seja, notas, transcrições e gravações. Isso inclui reuniões transcritas no seu Mac. Uma cópia criptografada fica no Mac para você poder abri-la offline.
- A **Ivy na web** envia aos servidores do IndexOne suas gravações como estão e suas perguntas. Eles fazem a transcrição, a nota e as respostas com a ajuda de provedores de IA externos.
- Enquanto você está com a conta aberta no app, o IndexOne contata regularmente os servidores para sincronizar, conferir o seu plano e procurar respostas aos seus relatórios.

> [!IMPORTANT]
> O conteúdo em Pessoal e nas organizações não tem criptografia de ponta a ponta. O IndexOne, como operador, pode lê-lo nos servidores. Os bloqueios no seu Mac não mudam isso.

A [política de privacidade](https://app.index-one.io/legal/en/privacy-policy.html) lista os provedores, os locais dos servidores e por quanto tempo os dados são mantidos.

### IA fora deste Mac

Antes, o IndexOne remove do texto e-mails, números de telefone, números de cartão e números de conta bancária. As imagens vão como estão. Os nomes permanecem, a menos que o mascaramento de nomes funcione no seu Mac. Veja [Mascaramento e processamento na nuvem](/docs/redaction/).

| O que você ativa | O que é enviado | Para onde vai |
| --- | --- | --- |
| Claude Code | Transcrições, perguntas e os trechos que a Ivy encontra | Anthropic |
| Codex | O mesmo texto | OpenAI |
| Servidor de IA local em outro computador | O mesmo texto, nunca imagens | O endereço que você confirmou |
| **Enviar as imagens das notas ao modelo de IA** | Até quatro imagens de notas com uma pergunta, ou até 36 quadros de uma gravação de tela com uma reunião | Anthropic, por meio do Claude Code |
| Imagens de um vídeo que você importa | Quadros daquele vídeo; o IndexOne pergunta a cada vez | Anthropic ou OpenAI |
| **Regras e depois perguntar ao modelo** no arquivamento automático | Sua instrução, títulos, nomes de pastas, o mês e o tipo de cada item, até três rótulos (pessoas, assuntos, tags) e a primeira linha de uma nota sem título | A IA que você usa |

O Claude Code e o Codex ficam desativados até você permitir o processamento na nuvem. Para interrompê-los, escolha **Desativar** em **Processamento na nuvem**, em Ajustes › Processamento. Um Servidor de IA local neste Mac não envia nada para fora.

### Serviços e outros apps

- Os **Serviços ligados** ficam desativados até você concordar com cada um. A busca na web da Brave, o Jira, o Slack e o Notion recebem uma consulta de busca com os mesmos dados removidos. No caso do ClickUp, o IndexOne lê as tarefas atualizadas recentemente e não envia consulta.
- Os **servidores MCP que você adiciona** recebem as consultas da Ivy depois que você concorda.
- **Os meus agentes** permite que apps de IA neste Mac leiam suas notas. A conexão fica no Mac, mas o app que lê uma nota pode enviá-la ao próprio provedor. Veja [Conectar apps de IA com MCP](/docs/mcp/).
- **Plugins e Habilidades da Ivy** do catálogo online são carregados pela sua conta.
- Os **modelos de fala, da Ivy e de busca** vêm do Hugging Face quando você os baixa.

## Conferir o que foi enviado à IA

1. Mude para **Neste Mac**.
2. Abra Ajustes › Chamadas a modelos.
3. Escolha os últimos 7, 30 ou 90 dias.
4. Em **Chamadas recentes**, escolha **Detalhes** para ver o destino, o modelo, o horário e quantos dados foram removidos.

A lista registra as chamadas, não o texto delas.
