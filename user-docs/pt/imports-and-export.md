---
title: Importação e exportação
description: Traga notas do Notion, Obsidian, Apple Notes ou Markdown, importe transcrições e vídeos, mova pastas para a web e exporte em Markdown ou PDF.
keywords: importar, transcrição, vídeo, mp4, mov, teams, zoom, google meet, vtt, srt, notion, obsidian, apple notes, markdown, backup, restaurar, indexone na web, indexone.tar, exportar, pdf, migrar
---

Settings › Imports traz notas de outros apps e move pastas entre o seu Mac e o IndexOne na web. Uma reunião também pode sair do app em Markdown ou PDF.

![Settings › Imports com a seção IndexOne on the web e a seção Import from another app, com Notion selecionado](shot:settings-imports "Settings › Imports")

## Importar de outro app

Toda importação de outro app acontece no seu Mac. Nada é enviado pela internet. Escolha uma origem à esquerda:

| Origem | O que fazer |
| --- | --- |
| Notion | No Notion, use Settings › Workspace › General › Export all workspace content, formato **Markdown & CSV**, com **Create folders for subpages** ativado. Depois escolha **Choose export .zip…** para o arquivo que o Notion envia por e-mail, ou **Choose unpacked folder…**. |
| Obsidian | Escolha a pasta do vault. `[[wikilinks]]` e o front matter já estão no formato que o IndexOne usa, então nada é reescrito. As configurações de `.obsidian` e a `.trash` são ignoradas. |
| Apple Notes | Escolha **Read my Notes**. O Notes não tem exportação, então o IndexOne consulta o app diretamente. O macOS pede sua permissão na primeira vez. |
| Markdown files | Escolha qualquer pasta com arquivos `.md`. Cada arquivo `.md` dentro dela, inclusive nas subpastas, vira uma nota. As imagens PNG e WebP às quais as notas se ligam vêm junto. |
| Meeting transcript | Veja abaixo. |
| IndexOne backup | Restaura um backup feito em Settings › Backups. Veja abaixo. |

### Confira antes de importar

Toda importação é planejada antes de qualquer coisa ser gravada. **What this will do** mostra quantas notas novas serão criadas, quantas já estão aqui (**already here — will update**) e os anexos que ela traz. Escolha onde as notas vão em **Import into** e ative **Mirror the source tree** para manter o aninhamento original das pastas. Depois escolha **Import** (para um backup, **Restore**).

Executar uma importação de novo não duplica nada: as notas já importadas são atualizadas. Se você interromper uma importação, o que já foi importado é mantido, e executá-la de novo continua de onde parou. O IndexOne não grava em uma pasta bloqueada. Desbloqueie-a antes.

Notas importadas são notas comuns: ficam em uma pasta, podem ser pesquisadas, ligadas a outras e fazem parte do que Ivy pode ler.

### Importar a transcrição de uma reunião

Se você tem uma transcrição, mas não a gravação, o IndexOne pode transformá-la em uma reunião. Ele lê transcrições exportadas do Teams, Zoom ou Google Meet, arquivos de legenda (`.vtt` ou `.srt`) e texto simples.

1. Em Settings › Imports, escolha a importação de transcrição e selecione o arquivo.
2. Informe a data da reunião. Se ela estiver faltando, o IndexOne mostra um erro abaixo do campo.
3. Escolha uma pasta, ou deixe a reunião sem pasta.

O IndexOne abre a nova reunião com seus horários e falantes e, em seguida, escreve a nota.

### Restaurar um backup do IndexOne

Escolha a pasta `index-one.backup` (o backup mais recente dentro dela é usado) ou uma pasta datada dentro dela.

- Um backup feito com **Restorable in IndexOne** ativado reconstrói seus espaços, projetos, pastas, notas e reuniões exatamente como estavam. Pastas que já existem com o mesmo nome são reaproveitadas, então nada é duplicado.
- Qualquer outro backup traz as notas de volta em uma nova pasta **Restored from backup**, com notas e transcrições de reuniões em uma pasta **Meetings** e as imagens anexadas de novo, de modo que nada do que você já tem é sobrescrito.

É também assim que você move On this Mac para um novo Mac. Veja [Instalar e atualizar](/docs/install-and-updates/#moving-to-a-new-mac) e [Backups](/docs/backups/).

## Importar um vídeo

No Mac e na web, um vídeo MP4 ou MOV vira uma nota com transcrição, resumo e capturas de tela tiradas ao longo do vídeo. Selecione uma captura para levar o player àquele momento.

- **No Mac**, solte o vídeo na lista de reuniões. Em On this Mac, o IndexOne processa o vídeo no seu Mac. Para cada vídeo, você escolhe se o Claude Code ou o Codex podem ver as imagens dele. O IndexOne lê os quadros em duas passagens, ignora as legendas gravadas na imagem e coloca até 45 capturas de tela na nota.
- **Na web**, use o botão de importar, solte o arquivo ou importe-o em uma nota aberta. O vídeo é enviado para o seu espaço e processado nos servidores do IndexOne. Um painel de processamento mostra a importação em todas as telas até terminar.

Com o plugin [Study notes](/docs/plugins/) ativado, um vídeo também pode virar uma nota de estudo com capítulos, perguntas de revisão e diagramas.

## IndexOne na web

A seção **IndexOne on the web** move pastas entre o seu Mac e app.index-one.io.

### Copiar para o IndexOne na web

1. Escolha **Export for the web…** e selecione as pastas a copiar.
2. Escolha **Save file…**. O IndexOne as salva em um único arquivo `.indexone.tar`. Tudo também continua no seu Mac.
3. Em app.index-one.io, abra Settings › Imports, escolha **Import from IndexOne desktop** e selecione o arquivo.

O arquivo contém suas notas, com o histórico delas, e suas reuniões com a transcrição e a nota de IA. Áudios e gravações de tela ficam no seu Mac, e tarefas, projetos e a memória do Ivy não são incluídos.

### Importar do IndexOne na web

1. Baixe uma exportação de app.index-one.io.
2. Em Settings › Imports, escolha **Choose file…** em **Import from IndexOne on the web** e abra o arquivo.
3. O IndexOne verifica o arquivo inteiro e mostra o que cada espaço contém e quanto disso você já tem. Para cada espaço, escolha uma pasta nova ou uma já existente.
4. Cada espaço vira uma pasta no seu Mac. Itens que você já importou são ignorados.

A importação traz notas, reuniões com a transcrição e a nota de IA, e documentos enviados. O áudio vem junto quando a web ainda o tem. O IndexOne recusa um arquivo danificado ou alterado antes de gravar qualquer coisa, e uma pasta bloqueada não pode receber uma importação.

## Exportar uma reunião ou suas notas

Uma reunião pode sair do IndexOne sozinha. No menu **More** da reunião:

- **Copy Markdown** copia a nota para a área de transferência.
- **Save Markdown…** a salva como um arquivo `.md`.
- **Save as PDF** a salva como PDF.

Para exportar todas as suas notas de uma vez, faça um backup: ele grava notas, notas de reuniões e transcrições como arquivos `.md` simples em uma pasta que você escolhe. Veja [Backups](/docs/backups/).
