---
title: Modo desenvolvedor e diagnóstico
description: Ative o modo desenvolvedor para ler o log do IndexOne, filtrá-lo e salvar um pacote de diagnóstico quando precisar investigar um problema.
keywords: modo desenvolvedor, logs, log do app, pacote de diagnóstico, depuração, falha, solução de problemas, retenção, sessão anterior, reveal in finder
---

O modo desenvolvedor vem desativado por padrão. Ative-o quando algo der errado e você quiser ver o que o app realmente fez. Ele não muda nada na forma como o IndexOne grava, transcreve ou escreve notas.

## Ativar o modo desenvolvedor

Em Settings › Developer, ative **Developer mode**. Um grupo **Developer mode** com o log do app aparece na barra lateral. Você também pode escolher **Open logs** na linha **Logs** da mesma página.

## O log do app

O log é uma lista legível do que o IndexOne fez enquanto estava rodando: etapas, contagens e falhas. Ele guarda IDs e nomes de etapas, nunca o texto das suas notas, o texto das transcrições, os títulos nem as chaves.

- Alterne entre a sessão **Current** e a **Previous**. O IndexOne guarda o log da sessão anterior para que uma falha possa ser lida depois da reinicialização, incluindo as últimas palavras de uma execução que falhou.
- Filtre por nível (**All**, **Errors**, **Warnings**, **Info**, **Debug**) ou pelo texto da mensagem.
- Clique em uma linha para ver a entrada inteira, com horário, nível, destino, mensagem e texto bruto, e **Copy entry**.
- Use **Auto-refresh**, **Refresh**, **Copy**, **Reveal in Finder** ou **Clear**.

## Por quanto tempo o log é mantido

O log fica apenas neste Mac. O visualizador mostra as últimas 24 horas; as entradas mais antigas ficam só no arquivo de log. O próprio arquivo descarta entradas com mais de sete dias e nunca passa de 16 MB, o que ocorrer primeiro, então uma sessão longa ou barulhenta não consegue encher o disco.

## O pacote de diagnóstico

**Save diagnostics bundle**, na página do log, grava um arquivo de texto ao lado dos logs; **Reveal in Finder** abre essa pasta. Ele contém:

- a versão do app, o sistema operacional e a arquitetura do chip
- os ajustes do log
- os nomes dos arquivos dos modelos de fala no disco
- as entradas de log da sessão atual e da anterior

Ele lê apenas logs e nomes de arquivos de modelos, nunca as suas notas, gravações ou transcrições. Ainda assim, pode conter caminhos de arquivos do seu Mac, e eles podem incluir o seu nome de usuário do macOS.

> [!WARNING]
> Não anexe o pacote de diagnóstico a uma issue ou discussão pública. Descreva o problema lá ou use [Send feedback](/docs/feedback/). Se a equipe precisar do pacote, ela vai pedi-lo em particular.

O arquivo fica no seu Mac. Ele só sai se você escolher enviá-lo.
