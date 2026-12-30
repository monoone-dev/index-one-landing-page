---
title: Importação e exportação
description: Traga notas do Notion, Obsidian, Apple Notes ou Markdown, importe gravações e transcrições e salve ou mova cópias do seu trabalho.
keywords: importar, exportar, notion, obsidian, apple notes, markdown, transcrição, vtt, srt, vídeo, gravação, backup, restaurar, salvar cópia, arquivo para a web, pdf, import, export
---

Você pode trazer notas, transcrições e gravações, salvar seu trabalho como arquivos e movê-lo entre o seu Mac e a sua conta.

## Importar notas de outro app

Estes passos são para o app para Mac.

1. Abra Ajustes › Importar dados.
2. Em **Origem**, escolha Notion, Obsidian, Apple Notes ou arquivos Markdown.
3. Escolha **Escolher e analisar**. O IndexOne mostra o que é novo e o que vai atualizar.
4. Escolha a pasta de destino da importação.
5. Inicie a importação. Se você parar no meio, as notas já importadas ficam.

![Os ajustes de importação com o seletor de origem e o botão de análise](shot:settings-imports "Ajustes › Importar dados")

O que saber sobre cada origem:

- **Notion**: primeiro exporte o workspace inteiro do Notion como **Markdown & CSV**, com pastas para as subpáginas. Os bancos de dados são ignorados.
- **Obsidian**: escolha a pasta do seu vault. O IndexOne não altera os arquivos dele.
- **Apple Notes**: o macOS pede que você permita o acesso.
- **Arquivos Markdown**: todo arquivo `.md` da pasta e das subpastas é lido, com as imagens PNG e WebP vinculadas.

A importação é uma cópia única. Mudanças posteriores no outro app não vêm junto. Uma pasta bloqueada não recebe importações até você desbloqueá-la.

## Importar uma transcrição ou gravação

- **Transcrição**: escolha Criar › **Importar uma transcrição** e selecione um arquivo `.vtt`, `.srt`, `.docx` ou `.txt`. Confira o título, a data e os participantes antes de salvar.
- **Gravação**: escolha Criar › **Carregar uma gravação** e selecione um arquivo MP4, MOV ou M4V, um de cada vez. O IndexOne cria uma reunião a partir dele, e você pode adicionar capturas de tela do vídeo.

> [!IMPORTANT]
> Em uma conta, o som e o vídeo de uma gravação importada são guardados nos servidores do IndexOne. Antes, você confirma que tem o direito de usar a gravação.

## Salvar uma cópia do seu trabalho

1. No seu Mac, abra Ajustes › Cópias e exportação.
2. Escolha um formato: **Markdown + estrutura**, **Só Markdown** ou **Arquivo para a web**.
3. Escolha **Salvar uma cópia**.

A cópia não inclui a lixeira, as tarefas, materiais de outras pessoas nem pastas protegidas. Para guardar cópias que você possa restaurar, veja [Backups](/docs/backups/).

Para restaurar uma, abra Ajustes › Importar dados e escolha **Backup do IndexOne** como origem.

## Exportar uma reunião ou nota

Em uma reunião, escolha ⋯ › **Exportar** e selecione o que salvar. Dependendo da reunião, você pode escolher Markdown, PDF, som ou vídeo com som.

Para uma nota da sua conta, abra ⋯ › Mais › **Salvar Markdown…**.

Arquivos exportados ficam fora da proteção do app, inclusive de qualquer bloqueio que você tenha definido.

## Mover o trabalho do Mac para a sua conta

1. Em Ajustes › Cópias e exportação, escolha **Arquivo para a web** e depois **Salvar uma cópia**.
2. Selecione as pastas e escolha **Guardar ficheiro…**.
3. Na sua conta na web, abra Ajustes › Importar dados, escolha **Arquivo do Mac** como origem e selecione o arquivo.

O arquivo contém as notas com o histórico e as reuniões com a transcrição e a nota da Ivy. Não contém som, gravações de tela, tarefas, projetos nem a memória da Ivy. Pastas bloqueadas e reuniões sem transcrição ficam no seu Mac.

## Mover o trabalho da web para o Mac

1. Na web, mude para o lugar que você quer copiar e abra Ajustes › Cópias e exportação. Em **Exportação do servidor**, escolha **Preparar** e depois **Baixar**. Só proprietários e administradores podem baixar uma organização.
2. No seu Mac, abra Ajustes › Importar dados e escolha **Arquivo da web** como origem.
3. Escolha **Escolher e analisar** e selecione uma pasta.

Cada espaço vira uma pasta. Itens já importados são pulados. O som vem junto se a web ainda o tiver.

## Páginas relacionadas

- [Armazenamento](/docs/storage/)
- [O que sai do seu Mac](/docs/data-flow/)
