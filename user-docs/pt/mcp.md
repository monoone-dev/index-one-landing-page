---
title: O servidor MCP local e apps de IA
description: Deixe o Claude e outros apps de IA lerem suas reuniões: um servidor MCP somente leitura no seu Mac e um remoto para os espaços na nuvem, com token pessoal.
keywords: mcp, servidor local, mcp remoto, token mcp, claude desktop, claude code, apps de ia, config, bearer token, somente leitura, workspaces, organizações, guia do agente, pacote de skills, vault skills
---

O IndexOne pode rodar um pequeno servidor no seu Mac que permite a apps de IA, como o Claude Desktop e o Claude Code, ler suas reuniões e notas. Ele usa o MCP, o Model Context Protocol. O servidor é somente leitura, escuta apenas neste Mac e fica desligado até você ativá-lo.

## O que é o servidor

- **Somente local.** Ele escuta em `127.0.0.1:8765`. Nada nele é acessível pela internet, e pedidos endereçados a qualquer outro nome de host são recusados.
- **Somente leitura.** Um app de IA pode pesquisar e ler suas reuniões, nunca escrever nem alterá-las.
- **Protegido por uma chave.** Todo pedido precisa levar a chave privada da sua configuração.
- **O app que você conecta decide o que acontece depois.** O servidor só responde neste Mac, mas um app de IA que lê suas reuniões pode enviar o que leu ao próprio modelo na nuvem. Conecte apenas apps em que você confia com esse conteúdo.
- **Respeita os bloqueios.** As reuniões de uma pasta bloqueada ficam ocultas dos apps de IA, a menos que você tenha desbloqueado essa pasta no IndexOne, e as cópias de Personal e das suas organizações não podem ser lidas enquanto o próprio IndexOne está bloqueado. Veja [O modelo de bloqueio](/docs/lock-model/).

Os apps de IA podem pesquisar reuniões, transcrições, notas e documentos importados, por palavras ou pelo sentido; ler a nota, a transcrição e os tópicos de uma reunião; listar compromissos em aberto; montar um resumo de tudo sobre uma pessoa ou projeto; e navegar pelos seus workspaces, pastas de notas, projetos e tarefas da organização.

## Ativar

1. Abra Settings › Connectors e encontre **Local server for Claude**.
2. Ative **Turn on the local server**. O Claude Desktop e o Claude Code só conseguem se conectar enquanto isso estiver ativado.
3. Em **Config**, escolha **Copy config**.
4. Adicione-a à configuração do seu Claude e reinicie o Claude.

A configuração copiada tem este formato, com a sua própria chave no lugar do marcador:

```json
{
  "mcpServers": {
    "index-one": {
      "type": "http",
      "url": "http://127.0.0.1:8765",
      "headers": {
        "Authorization": "Bearer <your-token>"
      }
    }
  }
}
```

> [!WARNING]
> A configuração contém uma chave privada do seu servidor local. Quem a tiver pode ler suas reuniões, então guarde-a só para você e nunca a cole em um issue ou em um chat.

Se o cartão disser que outro app está usando a porta, feche esse app. O IndexOne se conecta sozinho, sem precisar reiniciar.

## Escolha quais workspaces os apps de IA podem ler

Em **Workspaces Claude can read**, cada workspace tem o próprio interruptor: On this Mac (notas e reuniões guardadas neste Mac), Personal e cada uma das suas organizações.

- On this Mac e Personal ficam ativados, a menos que você os desative.
- **As organizações ficam desativadas** até você ativá-las.
- Um app de IA só lê uma organização quando cita essa organização no pedido.

Se um app de IA usava uma organização antes da [3.17](/changelog/#v3.17.0), ative essa organização de novo.

## Programas que o IndexOne inicia

Antes de iniciar um programa em seu nome, como um novo caminho para o Claude Code definido em Settings › Connectors, o IndexOne pede que você confirme em uma caixa de diálogo que cita o programa. Se você disser não, nada é executado.

## MCP remoto para seus espaços na nuvem

Os espaços Personal e de organizações ficam no IndexOne na web e têm o próprio servidor MCP somente leitura em `https://api.index-one.io/mcp`. Ele funciona sem o app para Mac.

1. No IndexOne na web, abra Settings › Connectors e crie um token MCP pessoal. Escolha quais organizações ele pode ler e quando ele expira.
2. Copie o token. Ele aparece uma única vez.
3. Adicione o servidor ao seu app de IA com o token. No Claude Code, por exemplo:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

- Ele lê as reuniões, transcrições, notas, documentos, pessoas e compromissos que você pode ler nesses espaços, e nunca escreve.
- O conteúdo que você não pode abrir e os espaços com o processamento de IA desativado ficam invisíveis para ele.
- Uma organização só pode ser lida enquanto os proprietários e administradores dela permitirem o acesso por MCP. Em uma organização nova, ele fica desativado.
- Apague ou gere de novo um token em Settings › Connectors para cortar o acesso de um app na hora.

> [!WARNING]
> Qualquer pessoa que tenha o token pode ler o conteúdo que ele permite. Guarde-o só para você e nunca o cole em uma issue ou em um chat.

## Ensine o IndexOne ao seu agente

Se você usa o Claude Code ou outro agente sobre as suas notas, dê a ele os dois guias públicos do repositório do IndexOne. Eles descrevem as convenções de notas do IndexOne e todas as ferramentas MCP, para que o agente consulte o servidor em vez de procurar em arquivos:

- O guia do agente: [use-with-your-agent.md](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)
- O pacote de skills: [vault-skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)
