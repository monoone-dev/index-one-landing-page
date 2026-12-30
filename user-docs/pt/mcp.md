---
title: Conectar apps de IA com MCP
description: Deixe o Claude, o Codex ou outro app de IA ler suas reuniões e notas do IndexOne, por um servidor no Mac ou um token para seus espaços na nuvem.
keywords: mcp, meus agentes, servidor mcp local, mcp remoto, claude desktop, claude code, codex, cursor, token, bearer, âmbito de leitura, acesso de agentes
---

Claude, Codex, Cursor e outros apps com suporte a MCP podem pesquisar e ler suas reuniões e notas no IndexOne. Eles não podem mudar nada. Use o servidor local para o que está no seu Mac e um token para Pessoal e organizações na nuvem.

## Conectar um app no seu Mac

1. No app para Mac, abra Ajustes › Os meus agentes.
2. Em **Servidor MCP local**, escolha **Iniciar**. Em uma instalação nova, o servidor fica desligado.
3. Escolha **Copiar configuração**.
4. Cole na configuração MCP do seu app de IA e reinicie o app.

> [!WARNING]
> Um app conectado pode enviar o que lê ao próprio provedor de IA. Conecte apenas apps em que você confia para ver suas reuniões.

A configuração copiada traz a sua própria chave no lugar de `<your-token>`:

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

A chave abre suas reuniões para qualquer programa no seu Mac que a tenha, então mantenha-a em sigilo. O servidor escuta apenas no seu Mac e não pode ser acessado pela internet. Ele funciona enquanto o IndexOne está aberto.

Se o cartão disser que outro app está usando a porta, encerre esse app. O IndexOne então se conecta sozinho.

## Escolher o que o app pode ler

**Âmbito de leitura**, no mesmo cartão, tem duas opções:

- **Neste Mac** limita os apps ao que você guarda neste Mac.
- **Lugares escolhidos** permite ligar ou desligar cada lugar separadamente.

Neste Mac e Pessoal ficam ligados até você mudar. As organizações ficam desligadas até você ligá-las, e um app só lê uma quando a pede pelo nome.

Pastas, notas e reuniões bloqueadas ficam ocultas para os apps até você desbloqueá-las. Enquanto o próprio IndexOne está bloqueado, os apps não podem ler nada. Veja [Bloquear o app e as pastas](/docs/app-lock/).

## Conectar um app aos seus lugares na nuvem

Isso funciona sem o app para Mac. O endereço do servidor é `https://api.index-one.io/mcp`.

1. No [app web](https://app.index-one.io/), abra Ajustes › Os meus agentes e escolha **Novo token**.
2. Dê um nome, escolha quais lugares ele pode ler e quando expira, e escolha **Criar token**.
3. Copie a configuração para **Claude Code**, **Codex** ou **Cursor e outros**. O token é mostrado uma única vez.

Para o Claude Code, o comando é assim:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

O app vê só os espaços que você pode abrir. **Alterar** edita o nome e os lugares do token, **Renovar** substitui o token e **Revogar** corta na hora todos os apps que o usam.

## Permitir agentes em uma organização

Proprietários e administradores decidem se tokens podem ler uma organização. Abra Ajustes › Agentes da organização e use **Ativar** ou **Desativar** ao lado de **MCP remoto**. **Leituras recentes**, na mesma página, mostra quem leu a organização por meio de um agente, com qual ferramenta e quando. Esse ajuste não muda o servidor local no Mac de ninguém.

## Ensinar o IndexOne ao seu agente

O [guia do agente](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md) e o [pacote de skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills) descrevem as ferramentas disponíveis, para o seu agente saber quando consultar o IndexOne.

Para que a Ivy leia de outros serviços, veja [O que a Ivy pode usar e lembrar](/docs/ivy-tools/).
