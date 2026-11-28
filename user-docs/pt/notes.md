---
title: Notas e o editor
description: Escreva notas avulsas e notas de reunião no editor Markdown do IndexOne, adicione arquivos, use a barra de formatação e tags e edite qualquer seleção com a Ivy.
keywords: notas, editor, markdown, nota avulsa, nota de reunião, arquivos, anexos, barra de formatação, barra de ferramentas, dock, menu da ivy, ask ivy, tags, links, bloqueio, pré-visualização, wikilinks
---

Cada reunião ganha uma nota, e você também pode escrever as suas. As duas usam o mesmo editor Markdown, ficam nas mesmas pastas e são lidas pela Ivy do mesmo jeito. Esta página trata de escrever e editar; como a Ivy escreve a nota da reunião está em [Gravação e transcrição](/docs/recording/).

![O editor de notas com o menu de comandos da Ivy aberto sobre um trecho selecionado](shot:notes-editor-ivy-menu "Selecione um texto e o Ask Ivy oferece as ações dele")

## Notas de reunião

Quando uma gravação é processada, a Ivy escreve uma nota estruturada a partir da transcrição: um resumo, decisões, tarefas e citações importantes. A nota de uma reunião fica ao lado da transcrição e, quando existe, da gravação.

- **Digitar durante a reunião.** Tudo o que você digita na nota enquanto grava molda o resumo. Em Settings › Notes › Your typed notes, **Enhance** (recomendado) usa suas notas como roteiro e as completa com a transcrição; **Append** as mantém palavra por palavra no final.
- **Modelos.** Settings › Notes define a estrutura padrão, e você pode adicionar seus próprios modelos. Para uma reunião específica, escolha **Choose note template** no menu More dela.
- **Reescrever.** **Re-summarize** no menu More escreve a nota de novo a partir da transcrição. No Mac, o painel da nota mostra o progresso enquanto trabalha e mantém a nota atual legível. Se falhar, você vê o motivo e pode tentar de novo.
- **Afirmações sem apoio.** Com **Flag potentially unsupported claims** ativado em Settings › Notes, o IndexOne confere a nota com a transcrição depois de escrevê-la e marca as linhas que podem merecer uma segunda olhada. Isso roda no seu Mac. Uma marca é um aviso para conferir, não uma prova para nenhum dos lados.
- **Convert to note.** **Convert to note** no menu More transforma uma reunião em uma nota avulsa ligada a ela.

## Notas avulsas

Crie uma nota com **New note** (⌘T), **Quick note** na barra lateral ou a partir de uma pasta. Browse › Notes as lista, e **All notes** mostra tudo o que você pode abrir no lugar atual. Uma nota que você escreve passa a fazer parte do que a Ivy pode ler, ao lado das suas gravações.

### Arquivos nas notas

Uma nota pode guardar qualquer arquivo: imagens, PDFs, gravações, documentos. Use **Add file**, cole com ⌘V ou solte um arquivo sobre a nota. Imagens e links de arquivos ficam no meio do texto, com pré-visualização de imagens, PDFs, áudio, vídeo e texto. Uma nota guarda até 100 arquivos de até 2 GB cada.

## Escrever

O editor escreve em Markdown e mostra o texto formatado enquanto você digita.

- **Blocos.** Digite `/` para os blocos: títulos, listas, listas de verificação, citações, blocos de código, tabelas, divisores, destaques, imagens e **Link to note**.
- **Colar.** O texto rico que você cola, incluindo tabelas e imagens, é convertido em Markdown.
- **Tab** recua os itens de lista e move entre as células de uma tabela.
- **Write / Preview.** Alterne entre editar e uma pré-visualização somente leitura.
- **Links.** Os `[[wikilinks]]` ligam notas, reuniões e pessoas. Os links da web abrem no navegador; a janela do IndexOne continua no IndexOne.
- **Lock.** **Lock** no menu More de uma nota a deixa somente leitura ("Locked — read-only") até você desativá-lo. Isso é diferente de bloquear uma pasta; veja [Bloqueio do app](/docs/app-lock/).
- **Front matter.** Qualquer YAML front matter que a nota já tenha é mantido como está.

### A barra de formatação

A barra de formatação tem um menu **Headings** (Heading 1 a Heading 6), negrito, itálico, tachado, código em linha, link e wikilink, listas com marcadores, numeradas e de tarefas, citação, bloco de código, aumentar e diminuir recuo e um modelo de nova seção. **Ask Ivy** fica no extremo direito.

Escolha onde ela fica em Settings › Appearance › Formatting toolbar:

- **Top bar**: sempre fixa acima da nota.
- **Dock**: uma barra flutuante na parte de baixo da janela.

## O menu de comandos da Ivy

Selecione um texto em qualquer nota e um botão **Ask Ivy** aparece ao lado dele. Clique nele ou pressione ⌘J. O menu tem dezenove ações em cinco grupos:

| Grupo | Ações |
| --- | --- |
| Edit | Refine, Fix grammar, Shorten, Expand, Simplify, Change tone, Translate |
| Structure | Bullet points, Table, Key points |
| From your Ivy | Enhance context, Find related, Link entities, Fact-check, Ask about this |
| Extract | Action items, Decisions |
| Create | Draft follow-up, Spin-off note |

Ou digite o que você quer em **Ask Ivy to edit…** e pressione Return para executar como sua própria instrução. A Ivy mostra o resultado primeiro; use **Accept**, **Insert** ou **Discard**. As ações de "From your Ivy" usam as suas próprias reuniões e notas, do mesmo jeito que o [Ask Ivy](/docs/ivy/).

As ações rodam na IA escolhida para o workspace em Settings › AI Models. Quando essa IA está na nuvem, os dados sensíveis são removidos antes de o texto sair do seu Mac. Para esconder as ações que você não usa, abra Settings › Ivy › Note assistant e desative ações individuais ou grupos inteiros; elas continuam disponíveis na caixa de comandos. Mais sobre cada ação em [O que a Ivy pode fazer](/docs/ivy-tools/).

## Tags

Adicione tags a uma reunião com **+ Add tag**. A lista Meetings pode ser filtrada por tag, e a lista de notas mostra uma coluna Tags. As tags que você adiciona ficam separadas das tags que o IndexOne sugere. Elas entram nos backups e no servidor MCP local. As tags de reuniões em uma pasta bloqueada ficam ocultas até você desbloqueá-la.

## Notas em uma organização

Em um espaço de organização, as notas vêm da sua conta IndexOne e abrem do mesmo jeito. Se você só tem acesso de visualização, o editor avisa. Se outra pessoa alterou uma nota enquanto você a editava, o IndexOne mantém o seu texto e deixa você escolher **Load the organization's version** ou **Keep my version**. Uma nota escrita offline é salva no seu Mac e enviada quando você voltar a ficar online. Veja [Organizações](/docs/organizations/).

## Levar as notas com você

O menu More de uma reunião tem **Copy Markdown**, **Save Markdown…** e **Save as PDF**. Veja [Importar e exportar](/docs/imports-and-export/).
