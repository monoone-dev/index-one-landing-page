---
title: Instalar e atualizar o IndexOne
description: Instale o IndexOne no seu Mac, confira o download, mantenha o app atualizado e leve suas notas e reuniões de um Mac antigo para um novo.
keywords: instalar, baixar, dmg, checksum, atualização, verificar versão, reiniciar, atualização obrigatória, mac novo, migrar, backup, restaurar, apple silicon
---

Esta página mostra como instalar o IndexOne, mantê-lo atualizado e levar o seu trabalho para um Mac novo. Você precisa de um Mac com chip Apple Silicon (M1 ou posterior) e macOS 13.4 ou posterior. Não existe versão para Macs com chip Intel.

## Instalar

1. Baixe o arquivo `.dmg` da [versão mais recente](https://github.com/monoone-dev/index-one-landing-page/releases/latest).
2. Abra o arquivo e arraste o IndexOne para a pasta **Aplicativos**.
3. Abra o IndexOne a partir de Aplicativos.
4. Siga a configuração inicial. Veja [Sua primeira gravação](/docs/first-recording/).

### Conferir o download

Esta etapa é opcional. Cada versão inclui um arquivo chamado `SHA256SUMS.txt`. Salve-o na mesma pasta do `.dmg`, abra o Terminal nessa pasta e execute:

```bash
shasum -a 256 --ignore-missing -c SHA256SUMS.txt
```

A linha do `.dmg` deve terminar com `OK`. Se não terminar, apague o arquivo e baixe-o de novo.

## Atualizar

1. Abra Ajustes › Atualizações.
2. Escolha **Verificar versão**.
3. Se houver uma versão mais nova, escolha **Baixar**. O IndexOne verifica a assinatura do arquivo.
4. Escolha **Instalar atualização**.
5. Escolha **Reiniciar agora** quando estiver pronto.

Antes, termine qualquer gravação ou processamento. O IndexOne não instala nem reinicia enquanto houver um em andamento. Para ler o que mudou, escolha **O que há de novo?** na mesma página.

### Verificar ao abrir o app

Vá em Ajustes › Atualizações › **Mais** e use **Verificar atualizações ao abrir**. Com a opção ativada, o IndexOne pergunta ao GitHub uma vez, a cada abertura, se há uma versão nova. A requisição identifica o app e a versão dele. Ela não contém nada do seu conteúdo.

### Quando o IndexOne pede para atualizar

Às vezes, uma faixa no topo avisa que há uma versão nova disponível. Escolha **Atualizar e reiniciar** para fazer tudo em um só passo.

Se a sua versão não funciona mais com o IndexOne, aparece **Atualize o IndexOne para continuar**. Escolha **Atualizar e reiniciar** ali também. Suas notas continuam no seu Mac. Uma gravação em andamento não é interrompida. A mensagem espera até você terminá-la.

Se a atualização falhar, baixe a versão mais recente e instale por cima da antiga.

## Mudar para um Mac novo

O trabalho em Pessoal e nas organizações está na sua conta. Entre na conta no Mac novo para vê-lo. Para o que está em **Neste Mac**, faça uma cópia e restaure-a.

No Mac antigo:

1. Abra Ajustes › Cópias e exportação.
2. Escolha uma pasta que você possa levar para o Mac novo, por exemplo em um disco externo.
3. Defina o formato como **Markdown + estrutura**. Os outros formatos não conseguem reconstruir suas pastas.
4. Escolha **Salvar uma cópia**.

No Mac novo:

1. Instale o IndexOne e faça a configuração inicial.
2. Abra Ajustes › Importar dados e escolha **Backup do IndexOne**.
3. Escolha **Escolher e analisar** e selecione a pasta com a cópia.
4. Confira o resumo e inicie a restauração.

> [!WARNING]
> A cópia não inclui gravações de áudio e de tela, tarefas, a lixeira nem pastas protegidas. Antes de fazê-la, exporte as gravações que quiser manter e remova a proteção das pastas que quiser levar. Confira o Mac novo antes de apagar o antigo.

Veja [Backups](/docs/backups/) para saber mais sobre cópias e formatos.

## Rodar a configuração de novo

Para passar de novo pela configuração da primeira abertura, abra Ajustes › Atualizações › **Mais** e escolha **Rodar a configuração de novo**.
