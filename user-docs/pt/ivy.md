---
title: Conheça a Ivy
description: A Ivy é a assistente de IA do IndexOne. Pergunte sobre suas reuniões e notas, veja as fontes de cada resposta e use-a durante uma gravação.
keywords: ivy, perguntar à ivy, assistente, perguntas, fontes, histórico de conversas, notas fixadas, escopo, espaços, modelo, qwen, janela de contexto, ao vivo, durante reuniões, frase de ativação, dicas proativas
---

A Ivy é a assistente de IA do IndexOne. Ela escreve suas notas de reunião, responde a perguntas sobre tudo o que você gravou e escreveu e trabalha dentro do editor de notas. Cada resposta se baseia nas suas próprias reuniões e notas e mostra de onde veio.

![Ask Ivy com uma resposta, as Sources e o histórico de conversas à direita](shot:ask "Ask Ivy: a resposta, as fontes e suas conversas anteriores lado a lado")

## Qual IA executa a Ivy

Cada lugar (On this Mac, Personal ou uma organização) tem um ajuste de IA em Settings › AI Models, usado para notas, Ask, tradução e tudo o mais que a Ivy faz ali:

- **Ivy on this Mac**: um modelo que roda no seu Mac. Nada sai dele. É o padrão.
- **Ivy on the web**: para Personal e organizações, a Ivy roda no servidor do IndexOne.
- **Claude Code** ou **Codex**: sua própria ferramenta de IA na nuvem. O texto é ocultado no seu Mac antes de sair.
- **Local AI server**: um modelo que você mesmo executa, por exemplo no Ollama ou no LM Studio.

Settings › AI Models mostra exatamente qual modelo escreve as notas e as respostas, por exemplo "Notes and answers: Qwen3 4B Instruct 2507 · Q4_K_M · 32K context": o modelo, a quantização e quanto texto ele consegue ler de uma vez. Se a Ivy on this Mac ainda não foi baixada, ou se o seu Mac não tem memória suficiente para ela, o IndexOne avisa e oferece outra escolha. Veja [Modelos de IA](/docs/ai-models/) e [Servidor de IA local](/docs/local-ai-server/).

## Ask Ivy

**Ask Ivy**, na barra à esquerda, abre um chat em tela cheia sobre toda a sua biblioteca. Pergunte sobre decisões, responsáveis, próximos passos ou qualquer outra coisa nas suas reuniões e notas.

- **Quem responde é uma IA.** A caixa de mensagem avisa que as respostas vêm de um sistema de IA, então confira o que for importante nas fontes.
- **Sources.** Sob cada resposta, **Sources** lista as reuniões e notas usadas, com as datas. Clique em uma para abri-la.
- **Histórico.** Suas conversas aparecem ao lado do chat, da mais nova para a mais antiga, com **New chat** e um campo de busca. Arraste a borda do histórico para redimensioná-lo; a largura fica guardada neste Mac.
- **Escopo.** Use **Sources** no campo da pergunta (**Scope to a note or meeting…**) para fixar uma nota ou reunião, e a Ivy responde só a partir dela.
- **Espaços.** Onde você pode abrir vários espaços, escolha **All workspaces** ou um espaço. Quando a Ivy lê conteúdo de Personal ou de uma organização, cada resposta diz de qual espaço ele vem.

O Ask lê apenas o que você pode abrir. O conteúdo de uma pasta bloqueada fica fora das respostas até você desbloqueá-la.

### Quando uma nota fixada está vazia

Se todas as notas que você fixou estiverem vazias, a Ivy procura nas suas outras notas como numa pergunta normal, com as mesmas pastas bloqueadas e a mesma escolha de pasta. Se nada corresponder, ela diz que a nota fixada está vazia. Se você perguntar a partir de uma nota compartilhada que está vazia ou que não está mais disponível para você, a Ivy diz isso em vez de responder com as suas próprias notas.

### Perguntar sobre uma reunião ou nota

Cada reunião tem o próprio botão **Ask Ivy**. Ele responde sobre aquela reunião e tudo o que se relaciona com ela, com fontes, e sugere perguntas como "What did we decide?" ou "Draft a follow-up message". **Add to note** coloca uma resposta direto na nota da reunião. Uma nota tem **Ask about this note** da mesma forma.

### Perguntar em uma organização

Em Personal e nas organizações, o Ask pesquisa os espaços que você pode abrir, e as conversas são salvas para você voltar a elas. Com a Ivy on the web, a Ivy roda na nuvem e pede antes a sua permissão de processamento na nuvem. Enquanto o IndexOne ainda prepara uma organização neste Mac, o Ask avisa e mostra o progresso. Veja [Organizações](/docs/organizations/).

## A Ivy durante a gravação

A Ivy continua trabalhando durante uma gravação:

- **Pergunte durante a reunião.** O botão **Ask Ivy** na tela Record pergunta sobre a reunião até agora e tudo o que se relaciona com ela. Uma resposta pode ser adicionada à sua nota.
- **Duas por vez.** Para manter a transcrição em dia, a Ivy atende no máximo dois pedidos durante uma gravação. Se você fizer um terceiro, ela pede que você tente de novo daqui a pouco.
- **Trabalho em pausa.** Alguns trabalhos no dispositivo, como a ocultação de nomes, ficam em pausa enquanto você grava, para que a transcrição continue rápida. Se uma pergunta a uma IA na nuvem precisar deles, a Ivy para antes de enviar qualquer coisa e oferece **Send without name masking** para aquela pergunta, ou **Ask after the recording**. Nada é enviado sem ocultação sem a sua escolha.

Settings › Ivy › Live during meetings tem mais duas opções:

- **In-meeting voice assistant**: a Ivy escuta a sua frase de ativação e responde ao vivo a perguntas fundamentadas, com fontes. Vem desativada por padrão e funciona só com a Ivy on this Mac; nada sai do seu Mac.
- **Proactive Ivy hints**: enquanto você grava, a Ivy mostra um cartão de lembrança, que você pode dispensar, quando a conversa toca em uma reunião passada, um compromisso em aberto ou um fato conhecido. Roda inteiramente no seu Mac e mostra no máximo um cartão a cada dois minutos.

A transcrição ao vivo também marca possíveis perguntas do outro lado, para você responder antes que o momento passe.

## A Ivy nas suas notas

Selecione um texto em uma nota e **Ask Ivy** (⌘J) oferece dezenove ações, de Refine a Draft follow-up. Veja [Notas e o editor](/docs/notes/#the-ivy-command-menu).

## Mais sobre a Ivy

- [O que a Ivy pode fazer](/docs/ivy-tools/): as ferramentas de reunião, os conectores, a memória, os resumos e a auditoria do cofre.
- [Skills da Ivy](/docs/ivy-skills/): molde como a Ivy escreve notas e respostas.
- [Receipts](/docs/receipts/): como as afirmações das notas voltam à gravação.
- [Ocultação de dados](/docs/redaction/): o que é removido antes de o texto sair do seu Mac.
