---
title: Um tour pelas Settings
description: Cada seção das Settings do IndexOne na ordem em que a barra lateral as mostra, com o que cada uma contém e onde ler mais sobre ela.
keywords: settings, ajustes, preferências, plan and usage, billing and seats, plano e uso, cobrança e assentos, delete account, excluir conta, aparência, transparência da janela, surface, áudio, transcrição, armazenamento, notas, ai models, ivy, connectors, conta, privacidade, imports, backups, health check, developer, feedback, about
---

Settings abre sobre o app, com as seções em uma barra lateral à esquerda. Uma caixa **Search** no alto da barra lateral encontra qualquer configuração pelo nome. Esta página percorre as seções na ordem em que a barra lateral as mostra.

## General e Appearance

- **General**: **Run setup again** reabre a configuração inicial. Suas configurações atuais são mantidas e já vêm preenchidas.
- **Appearance**: o **App language** (System por padrão; mudar recarrega a janela), **Light & dark** (Light, Dark ou System), **Window transparency**, a **Accent color** (Blue por padrão, ou Warm orange, Teal, Green, Orange ou Pink) e onde fica a **Formatting toolbar** do editor de notas (**Top bar** ou **Dock**).

O IndexOne tem um só visual, chamado Surface, no Mac e na web; os visuais antigos Studio, Paper e Minimalist foram removidos na [3.16](/changelog/#v3.16.0). A janela do Mac é translúcida sobre a barra lateral. Window transparency define quanto da sua área de trabalho aparece através do vidro fosco: 0% é o mais fosco. Quando "Reduce transparency" está ativado no macOS, a janela fica opaca.

## Capture

- **Audio & Capture**: o microfone, **Capture system audio**, **Smart speech detection**, **Keep high-fidelity masters**, **Split "Others" into individual speakers**, **Recognise speakers across meetings**, **Remove speaker echo from recordings** e o **Voice trigger**. Veja [Gravação](/docs/recording/).
- **Transcription**: o idioma da transcrição (Auto-detect ou um idioma fixo), o modelo Whisper, que roda neste Mac e é baixado uma vez, e um **Custom model file** opcional.
- **Storage**: quanto disco suas gravações usam neste Mac, um limite de armazenamento, a exclusão automática de gravações antigas, **Free up space now** e as gravações a recuperar. Veja [Armazenamento](/docs/storage/).

## Notes & AI

- **Notes**: como as notas de reunião são escritas e organizadas: o **Summary style** e seus próprios modelos, como **Your typed notes** são usadas, o idioma das notas, um **Workspace glossary**, **Flag potentially unsupported claims** e **Automatic filing**. Veja [Notas](/docs/notes/).
- **AI Models**: quem faz as transcrições, as notas e as respostas em cada workspace, o download do Ivy on this Mac e o Local AI server. Veja [A IA em cada workspace](/docs/ai-models/) e [Servidor de IA local](/docs/local-ai-server/).
- **Ivy**: o que o seu assistente faz e o que ele lembra: o assistente de voz durante a reunião e as dicas proativas, o assistente de notas, a memória entre reuniões, o índice de busca, a auditoria semanal do vault e por quanto tempo o Ivy no dispositivo fica carregado. Veja [Ivy](/docs/ivy/).
- **Connectors**: ferramentas que Ivy pode acessar (busca na web, Jira, Slack, Notion e ClickUp, cada uma desativada até você permitir), as **AI connections** do Claude Code e do Codex, e o **Local server for Claude**. Veja [O que Ivy pode fazer](/docs/ivy-tools/) e [O servidor MCP local](/docs/mcp/).

## Plugins

Este grupo só aparece quando um plugin com configurações está ativado no lugar em que você está trabalhando, como **Screen recording**, **Languages** ou **Study notes**. As configurações de cada plugin são uma seção aqui; instalar e remover plugins acontece na tela Plugins. Veja [Plugins](/docs/plugins/).

## Organization

- **Plan and usage** e **Billing and seats**: o seu plano, quanto das cotas dele você já usou e os assentos de uma organização. Você compra e muda de plano no app web. Veja [Planos e cobrança](/docs/plans-and-billing/).
- **Account**: sem login, é o próprio formulário de entrada. Com login, mostra a conta em que você entrou, com **Sign out**. Também lista os **Old shared links** do compartilhamento descontinuado, para você encerrá-los. Para excluir sua conta, entre no IndexOne na web e escolha **Delete account** em Settings › Account.
- **Organization**: aparece quando uma organização é escolhida no seletor de espaços. Tem abas para General (nome, AI processing, acesso), Members, Spaces & access e Storage, além de uma aba para cada plugin instalado na organização. Veja [Organizações](/docs/organizations/).

## Privacy & Data

- **Cloud storage**: aparece enquanto você está com a conta aberta. Tudo o que você gravou ou enviou para a sua conta IndexOne, em todos os espaços e organizações. Veja [Armazenamento](/docs/storage/).
- **Privacy & Security**: o **App lock**, o que é removido antes de o texto sair (incluindo o mascaramento de nomes), o consentimento para processamento na nuvem, imagens nas notas, pastas bloqueadas, a verificação de atualizações e **Send anonymous usage statistics**. Veja [App lock](/docs/app-lock/), [Redação](/docs/redaction/) e [O que sai do seu Mac](/docs/data-flow/).
- **Imports**: traga notas do Notion, Obsidian, arquivos Markdown e Apple Notes, restaure um backup do IndexOne e mova pastas de e para o IndexOne na web. Veja [Importação e exportação](/docs/imports-and-export/).
- **Backups**: salve tudo como Markdown simples, restaurável no IndexOne. Veja [Backups e Health Check](/docs/backups/).
- **Health Check**: se tudo o que o IndexOne precisa está funcionando. Veja [Backups e Health Check](/docs/backups/#health-check).
- **Developer**: modo desenvolvedor e o registro do app. Veja [Modo desenvolvedor e diagnóstico](/docs/diagnostics/).

## Help

- **Feedback**: os bugs que você relatou e as ideias que enviou, com o status e as respostas da equipe. Veja [Enviar feedback](/docs/feedback/).
- **About**: a versão que você usa, **Check for updates** e a instalação de uma atualização, e os modelos de código aberto que o IndexOne usa. Veja [Instalar e atualizar](/docs/install-and-updates/).
