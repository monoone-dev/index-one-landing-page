---
title: O que a Ivy pode fazer
description: As ferramentas de reunião, o menu da Ivy, o que o Ask alcança, os conectores opcionais, e o conhecimento, a memória, os resumos agendados e a auditoria do cofre.
keywords: ivy, ações da reunião, menu more, re-summarize, menu da ivy, conectores, busca na web, jira, slack, notion, clickup, calendário, memória, fatos, resumos agendados, auditoria do cofre, fontes de conhecimento
---

A Ivy trabalha em vários lugares: em uma reunião, no editor de notas, no Ask e na própria página Ivy. Esta página lista o que ela pode fazer em cada um, o que ela pode alcançar e o que precisa do seu consentimento antes. Para o básico, comece por [Conheça a Ivy](/docs/ivy/).

## Em uma reunião

O menu **More** de uma reunião reúne as ferramentas de reunião da Ivy e as ações da reunião:

- **Action items**, **Smart reminders** e **Live context**: painéis que abrem ao lado da nota.
- **Re-summarize**: escreve a nota de novo a partir da transcrição.
- **Choose note template**: o padrão, uma estrutura embutida ou um dos seus próprios modelos de Settings › Notes.
- **Convert to note**: transforma a reunião em uma nota independente ligada a ela.
- **New reminder**, **Edit**, **Rename**, **Move…**, **Protect…** e **Link people & projects**.
- **Copy Markdown**, **Save Markdown…**, **Save as PDF**, **Save audio…**, **Save video…** (com uma gravação de tela) e **Export master (mic)…** / **Export master (system)…** (com masters de alta fidelidade guardados).

O botão **Ask Ivy** ao lado do menu More pergunta sobre esta reunião. Veja [Conheça a Ivy](/docs/ivy/#asking-about-one-meeting-or-note).

## No editor de notas

Selecione um texto e escolha **Ask Ivy** (ou pressione ⌘J) para dezenove ações:

| Grupo | Ação | O que faz |
| --- | --- | --- |
| Edit | Refine | Clareza, gramática e fluidez, com o mesmo sentido |
| | Fix grammar | Só ortografia e gramática |
| | Shorten | Cerca de metade do tamanho, com todos os fatos mantidos |
| | Expand | Notas telegráficas viram texto completo |
| | Simplify | Linguagem simples, sem jargão |
| | Change tone | Professional, Casual, Confident, Friendly ou Direct |
| | Translate | Para outro idioma |
| Structure | Bullet points | Texto corrido vira uma lista organizada |
| | Table | Linhas viram uma tabela em Markdown |
| | Key points | Um resumo curto |
| From your Ivy | Enhance context | Adiciona um trecho fundamentado das suas reuniões e notas |
| | Find related | Notas, reuniões e pessoas que combinam |
| | Link entities | Transforma nomes conhecidos em `[[wikilinks]]` |
| | Fact-check | Aponta afirmações que contradizem suas notas |
| | Ask about this | Pergunta à Ivy sobre a seleção |
| Extract | Action items | Tira as tarefas e monta uma lista de verificação |
| | Decisions | Extrai as decisões tomadas |
| Create | Draft follow-up | Um e-mail ou mensagem pronto para enviar |
| | Spin-off note | Uma nova nota ligada, criada a partir da seleção |

Você também pode digitar sua própria instrução. Ative ou desative as ações em Settings › Ivy › Note assistant. Veja [Notas e o editor](/docs/notes/#the-ivy-command-menu).

## O que o Ask alcança

Quando a Ivy responde a uma pergunta, ela decide quais ferramentas usar e fundamenta a resposta no que elas devolvem. As ferramentas dela têm três níveis, e quais níveis uma pergunta pode usar é imposto pelo app, não deixado ao julgamento do modelo:

| Nível | O que a Ivy pode ler |
| --- | --- |
| Reunião atual | Somente a reunião que está sendo gravada |
| Sua biblioteca | Suas reuniões, notas, documentos, projetos, compromissos em aberto e as pessoas e os projetos do seu grafo |
| Conectores | Os conectores que você ativou, veja abaixo |

A página Ask pode usar os três. Durante uma gravação, a Ivy começa pela reunião atual e só alcança a sua biblioteca e os conectores quando a pergunta precisa.

A Ivy também pode preparar uma nota para você. Um rascunho é apenas uma proposta: ele aparece como rascunho com **Add to note** e **Dismiss**, e nada é escrito até você aceitar. A Ivy só escreve uma nota ou cria um lembrete por conta própria onde aquela tela permite isso explicitamente.

## Conectores

Os conectores permitem que a Ivy olhe além das suas notas. Configure-os em Settings › Connectors. Eles vêm **desativados por padrão**, e cada um que envia algo para fora do seu Mac pede antes um consentimento explícito, único.

| Conector | O que a Ivy pode pesquisar | O que precisa |
| --- | --- | --- |
| Busca na web | A web, pelo Brave Search | Sua própria chave de API do Brave Search |
| Jira | Suas issues do Jira | Site, e-mail e token de API |
| Slack | Suas mensagens do Slack | Um token de usuário |
| Notion | Suas páginas e bancos de dados do Notion | Um token de integração |
| ClickUp | Suas tarefas do ClickUp atualizadas recentemente | ID do workspace e token de API |

- As respostas se baseiam primeiro nas suas notas. Os resultados dos conectores entram como fontes extras, identificadas, por exemplo, como "via web" ou "via Jira".
- Só a consulta de busca sai do seu Mac, nunca as suas notas ou a transcrição, e ela é ocultada antes.
- As chaves e os tokens ficam no Keychain do seu macOS.
- Notion e ClickUp são somente leitura: o IndexOne nunca cria nem edita nada lá.

O Calendário do seu macOS funciona de outro jeito. Quando você permite o acesso ao Calendário, a Ivy pode consultar sua agenda no seu Mac, e as reuniões recebem dela os títulos e os participantes. Nada disso sai do seu Mac.

Settings › Connectors também conecta o Claude Code e o Codex e ativa o servidor local que permite que outros apps de IA leiam suas reuniões. Veja [Modelos de IA](/docs/ai-models/) e [MCP](/docs/mcp/).

## A página Ivy

Browse › Ivy mostra tudo sobre o que a Ivy pode raciocinar e o trabalho que ela faz por você.

![A página Ivy com Knowledge sources e as seções de conexões, grafo, memória, resumos e auditoria do cofre](shot:ivy "Browse › Ivy")

### Fontes de conhecimento

O topo da página conta as reuniões, os documentos e as notas que a Ivy pode ler e leva ao Ask. Escolha uma pasta e use **Add document** (arquivos Markdown ou de texto) ou **Add note** para dar mais material à Ivy. **Connections** mostra como pessoas e projetos se ligam na sua biblioteca, e **Full Ivy graph** desenha tudo como um único mapa; veja [Grafo, pessoas e analytics](/docs/graph-and-analytics/).

### O que a Ivy sabe sobre você

Com **Cross-meeting memory** ativada (Settings › Ivy), a Ivy guarda fatos curtos sobre você que aprende ao longo das reuniões, como o jeito que você gosta de trabalhar e o que é seu, para que as respostas venham com contexto. Cada fato aparece listado com onde a Ivy o aprendeu e com **Forget**; **Forget all** apaga tudo. Os fatos ficam no seu Mac e respeitam as pastas bloqueadas. Você também pode importar memórias exportadas de outro assistente. Desative a memória e nada novo é guardado.

A memória também guarda **observações** úteis, como decisões e compromissos, junto com trechos das reuniões de onde vieram. Revise-as e corrija ou encerre uma quando as coisas mudarem. Dê **aliases** e relações às pessoas para a Ivy saber que dois nomes são uma só pessoa. Os resumos podem ser atualizados quando as fontes mudam, e as suas próprias notas ficam separadas do texto que a Ivy gera. O que você vê é sempre conferido com a fonte atual e com os seus ajustes de privacidade. Na web, um Space tem a mesma memória pessoal com a evidência da fonte.

### Resumos agendados

Um resumo é um apanhado recorrente das suas reuniões recentes, das tarefas em aberto e do que o IndexOne sabe, proposto para a sua revisão. Dê a ele um **Name**, um **Day** (Daily ou um dia da semana), um **Time**, até onde **Look back** (de 1 a 90 dias) e um **Focus** opcional, e escolha **Schedule brief**. Cada agendamento pode ser pausado, retomado ou excluído.

Um resumo pronto espera até você usar **Save as note** ou **Dismiss**. Os resumos só leem conteúdo que não está bloqueado.

### Auditoria do cofre

**Audit now** verifica suas notas em busca de cinco tipos de problema: contradições, notas desatualizadas, links quebrados, menções sem link e notas órfãs. Cada achado espera a sua revisão:

- **Explain (AI)** pergunta à IA do workspace por que aquilo importa. As IAs na nuvem veem apenas texto ocultado.
- **Accept** aplica a correção sugerida. **Dismiss** esconde o achado.

Nada muda até você aceitar. Para rodar a auditoria toda semana no seu Mac, ative **Weekly vault audit** em Settings › Ivy.
