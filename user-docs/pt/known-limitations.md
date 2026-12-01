---
title: Limitações conhecidas
description: O que o IndexOne não faz ou exige para funcionar, dos requisitos de Mac e macOS à duração da gravação, memória, contas e controles de privacidade.
keywords: limitações conhecidas, requisitos, apple silicon, intel, macos, limite de gravação, memória, offline, mascaramento de nomes, limites
---

Esta página lista, de forma direta, as limitações do IndexOne que você pode encontrar. Cada uma delas vale para o app como ele é entregue.

## Mac e macOS

- O IndexOne roda em Macs com Apple Silicon (M1 ou posterior) e macOS 13.4 ou posterior. Macs Intel não são mais compatíveis a partir da 3.19. Veja [Instalar e atualizar](/docs/install-and-updates/).
- Gravar a tela exige macOS 14 ou posterior e o plugin Screen recording. Em sistemas mais antigos, a opção fica oculta. Veja [Gravação de tela](/docs/screen-recording/).

## Gravação

- Uma gravação processada neste Mac para em 4 horas. O IndexOne avisa antes de ela chegar ao limite.
- Uma gravação processada nos servidores do IndexOne, com Ivy on the web, para em 2 horas.
- Quando o armazenamento da sua conta IndexOne está cheio, novos envios e gravações para a sua conta ficam em pausa até você liberar espaço. Veja [Armazenamento](/docs/storage/).
- Se uma organização desativa o processamento nos servidores do IndexOne, uma gravação salva nela não recebe transcrição nem nota do servidor até que um proprietário ou administrador volte a ativá-lo.

## Ivy neste Mac

- Cada modelo do Ivy precisa de uma quantidade mínima de memória. Se o seu Mac tiver menos do que o modelo exige, Settings › AI Models mostra "This Mac doesn't have enough memory for Ivy". O IndexOne escolhe um modelo que cabe na memória do seu Mac. Veja [Modelos de IA](/docs/ai-models/).
- Os modelos são baixados uma vez antes de poderem rodar. Até lá, Ivy on this Mac não está disponível.

## Contas e internet

- Os espaços Personal e de organizações exigem que você entre na conta e tenha conexão na primeira vez que carregam. Depois disso, a cópia deles neste Mac abre offline, e as edições são enviadas quando você volta a ficar online.
- Ivy on the web precisa de conexão.
- Navegar e instalar plugins e skills do Ivy exige a sua conta IndexOne. Os plugins instalados continuam funcionando offline.

## Controles de privacidade

- O mascaramento de nomes fica desativado até você baixar o modelo dele, e cobre apenas nomes em polonês e inglês. Ele não pode rodar durante uma gravação. Veja [Redação e processamento na nuvem](/docs/redaction/).
- Rostos, escrita à mão e qualquer outra coisa visível em uma imagem não podem ser mascarados. As imagens só saem do Mac se você ativar **Send note images to the AI model** ou permitir que o Claude Code ou o Codex vejam as imagens de um vídeo que você importar. Nos espaços Personal e de organizações, Study notes e as perguntas sobre imagens enviam as imagens ou os quadros de vídeo selecionados ao provedor de IA na nuvem.
- Depois que o processamento na nuvem é permitido, Settings não tem um interruptor para desfazer isso. Para parar, escolha Ivy on this Mac em cada workspace.
- O App lock não impede a gravação nem os apps conectados. Um app de IA conectado pelo servidor MCP local ainda pode ler os workspaces que você permitiu enquanto o app está bloqueado. Veja [App lock e Touch ID](/docs/app-lock/).
- Bloqueios e proteção estão disponíveis somente em On this Mac, não em espaços Personal ou de organizações.

## Backups e mudança para um novo Mac

- Os backups deixam de fora as pastas bloqueadas, mesmo quando elas estão desbloqueadas nesta sessão. A lixeira, as tarefas e os itens compartilhados com você também não são incluídos. Todo o resto é salvo sem criptografia na pasta que você escolher. Veja [Backups](/docs/backups/).
- A chave que criptografa a sua biblioteca fica no Keychain do seu Mac anterior. Para mudar para um novo Mac, crie um backup com **Restorable in IndexOne** ativado e restaure-o no novo Mac em Settings › Imports.
