---
title: Instalação e atualização
description: Baixe e verifique o DMG do IndexOne, instale, mantenha-o em dia com as atualizações do app e leve sua biblioteca para um novo Mac sem perder nada.
keywords: instalar, baixar, dmg, sha256, checksum, atualização, atualização de software, intel, apple silicon, novo mac, migrar, restaurar, murmur
---

O IndexOne vem em um DMG assinado e, a partir da versão 3.8, se atualiza por dentro do app. Esta página cobre a primeira instalação, as atualizações e a mudança para um novo Mac.

## Baixar

Baixe o DMG mais recente e o `SHA256SUMS.txt` na [última versão](https://github.com/monoone-dev/index-one-landing-page/releases/latest). O DMG é assinado e notarizado pela Apple.

O IndexOne 3.31 roda em Macs com Apple Silicon (M1 ou mais recente) com macOS 13.4 ou posterior.

### Verificar o download

Coloque o DMG e o `SHA256SUMS.txt` na mesma pasta, abra o Terminal nessa pasta e execute:

```
shasum -a 256 -c SHA256SUMS.txt
```

A linha do DMG deve terminar em `OK`. Se não terminar, apague o arquivo e baixe de novo.

## Instalar

1. Abra o DMG. Ele abre como uma janela de instalador.
2. Arraste o IndexOne para Applications.
3. Abra o IndexOne a partir de Applications.

A primeira abertura mostra uma configuração rápida. Você escolhe o modelo de fala e a IA para On this Mac, e pode ativar os modelos da Ivy no dispositivo. [Sua primeira gravação](/docs/first-recording/) explica o passo a passo.

## Atualizações

A partir da 3.8, o IndexOne se atualiza dentro do app. Você não precisa mais baixar cada versão manualmente.

- **Settings › About › Software update** tem **Check for updates**. Quando existe uma nova versão, ele avisa, com um link para as notas da versão.
- **Download** baixa a atualização e confere a assinatura. Quando aparecer "Signature verified. Ready to install.", escolha **Install update**.
- Quando a atualização estiver instalada, escolha **Restart now**, ou reinicie mais tarde.

O IndexOne também avisa quando uma atualização é recomendada ou obrigatória.

Termine antes qualquer gravação ou processamento. O IndexOne não instala nem reinicia enquanto um deles estiver em andamento.

O IndexOne também pergunta ao GitHub, uma vez ao abrir, se existe uma versão mais nova. O pedido não envia notas, reuniões nem nada que você escreveu, mas informa o nome do app e a versão que você usa. Desative com **Check for updates on launch** em Settings › Privacy & Security. **Check for updates** em Settings › About continua funcionando de qualquer forma.

> [!NOTE]
> Se você usa uma versão anterior à 3.8, baixe o DMG atual manualmente uma vez. As versões seguintes chegam pelo app.

### Macs Intel

A partir da 3.19, o IndexOne roda apenas em Apple Silicon (M1 ou mais recente). Os Macs Intel não são mais compatíveis. A versão 3.18.0 foi a última que rodou em Macs Intel, e a atualização do app só oferece novas versões em um Mac compatível.

### Atualizar a partir do Murmur

O IndexOne se chamava Murmur antes da 3.0. Se você ainda tem o Murmur.app, o IndexOne é instalado ao lado dele e abre a mesma biblioteca: notas, gravações, pastas, ajustes e chaves do Keychain continuam onde estão. Os dois apps não podem rodar ao mesmo tempo. Depois que o IndexOne abrir, você pode apagar o Murmur.app.

Uma biblioteca mais antiga também pode precisar de uma **Ivy engine migration** única. O IndexOne mostra um aviso quando isso acontece, e a migração também está em Settings › About.

## Mudar para um novo Mac

O que muda de Mac depende de onde seu trabalho está.

- **Personal e organizações** ficam na sua conta IndexOne. Faça login no novo Mac e eles abrem lá, com uma cópia nova nesse Mac.
- **On this Mac** fica só no seu Mac anterior. Leve-o com um backup restaurável.

Para levar o On this Mac:

1. No seu Mac anterior, abra Settings › Backups e crie um backup com **Restorable in IndexOne** ativado.
2. Copie a pasta `index-one.backup` para o novo Mac.
3. No novo Mac, abra Settings › Imports › IndexOne backup e escolha essa pasta. Um backup restaurável reconstrói seus espaços, projetos, pastas, notas e reuniões como eram.
4. Mantenha a biblioteca do seu Mac anterior até conferir que tudo chegou.

> [!WARNING]
> Um backup deixa de fora as pastas bloqueadas, a Lixeira, as tarefas e os itens compartilhados com você. Remova o bloqueio de uma pasta antes do backup se quiser levá-la. Veja [Backups](/docs/backups/).

Se o IndexOne encontrar uma biblioteca criptografada cuja chave não consegue ler, o que costuma acontecer ao copiar uma biblioteca para um novo Mac, ele se recusa a criar uma chave nova, para que nenhuma reunião fique ilegível. Restaure a partir de um backup, como acima.
