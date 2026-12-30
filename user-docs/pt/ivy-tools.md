---
title: O que a Ivy pode usar e lembrar
description: Conecte busca na web, Jira, Slack, Notion ou ClickUp à Ivy, gerencie o que ela lembra sobre você e configure resumos e uma revisão das suas notas.
keywords: memória da ivy, serviços ligados, busca na web, brave, jira, slack, notion, clickup, sobre mim, conclusões, fontes, resumos, revisão do conhecimento, contradições, esquecer
---

A Ivy responde com base nas suas reuniões, notas e documentos. Você também pode conectar outros serviços, controlar o que ela lembra e pedir que prepare resumos e confira suas notas.

## Conectar um serviço

Os serviços ligados funcionam no app para Mac e ficam desativados até você configurá-los.

1. Abra Ajustes › Serviços ligados.
2. Escolha **Vincular** ao lado de um serviço.
3. Leia o que sai do seu Mac e depois salve a sua própria chave ou token. Ele fica no Keychain do macOS.
4. Dê o consentimento único, por exemplo **Permitir busca na web**.

| Serviço | O que a Ivy pode ler | O que você precisa |
| --- | --- | --- |
| Brave | Resultados de busca na web | Chave de API do Brave Search |
| Jira | Issues | Endereço do site, e-mail da conta, token de API |
| Slack | Mensagens que você pode abrir | Token de usuário com acesso à busca |
| Notion | Páginas e bancos de dados compartilhados com a integração | Token da integração |
| ClickUp | Tarefas atualizadas recentemente | ID do workspace, token de API |

Para Brave, Jira, Slack e Notion, sua consulta de busca, já mascarada, vai para o serviço. Para o ClickUp, o IndexOne lê suas tarefas recentes. Suas notas e transcrições não são enviadas a nenhum deles. O que a Ivy encontra no Jira e no Slack também passa pela IA que você escolheu em Ajustes › Processamento.

**Desativar** impede a Ivy de ler um serviço. Sua chave fica no Keychain até você escolher **Remover chave**.

Para conectar outra ferramenta, use **Servidor MCP** na mesma página. Para deixar apps de IA lerem suas reuniões, veja [Conectar apps de IA com MCP](/docs/mcp/).

## Gerenciar o que a Ivy lembra

Abra **Perguntar à Ivy** e escolha **Memória**. Há três abas:

- **Conclusões**: decisões e outras afirmações dos seus materiais, cada uma com a fonte. Neste Mac, você pode **Aceitar**, **Editar** ou **Rejeitar** uma proposta.
- **Sobre mim**: fatos sobre você, como o seu jeito de trabalhar.
- **Fontes**: as reuniões, notas e documentos que a Ivy pode ler. **Adicionar material** adiciona um documento.

![A memória da Ivy com as abas Conclusões, Sobre mim e Fontes](shot:ivy "A memória da Ivy neste Mac")

Neste Mac, **Importar**, em **Sobre mim**, recebe um texto colado do ChatGPT ou do Claude e extrai fatos dele. Para a Ivy parar de aprender sobre você, desative **Lembrar fatos sobre você** em Ajustes › Memória e índice da Ivy, em **Mais**.

Em uma conta, **Adicionar entrada** permite que você adicione um fato, até 100. Só você vê essa memória. As conclusões pertencem a um espaço, e o seu papel nele decide se você as muda ou propõe uma mudança.

> [!WARNING]
> Neste Mac, esquecer um fato ou limpar todos também apaga o histórico de Perguntar à Ivy neste Mac, inclusive conversas sem relação. Reuniões, transcrições e notas continuam.

## Receber um resumo periódico

Os resumos condensam seu material recente em uma programação. Funcionam em Neste Mac.

1. Abra Mais › **Resumos** e escolha **Adicionar programação**.
2. Digite um nome, um dia ou diariamente, um horário e quantos dias cobrir, de 1 a 90. O assunto é opcional.
3. Escolha **Salvar**.

Quando um resumo aguarda revisão, escolha **Salvar em Notas** ou **Dispensar**. Você pode pausar uma programação ou escolher **Atualizar agora**. Um resumo não é exibido enquanto uma das fontes dele estiver bloqueada.

## Procurar problemas nas suas notas

Mais › **Revisão do conhecimento** procura contradições, referências desatualizadas, notas antigas, menções sem link e notas para as quais nada aponta. Funciona em Neste Mac.

1. Escolha **Verificar agora** ou marque **Verificar toda semana**.
2. Escolha **Revisar** ao lado de um achado. **Explicar** pergunta à IA escolhida por que ele importa.
3. Aplique a correção sugerida, se houver, ou escolha **Dispensar**.

Nada muda até você confirmar. Pastas bloqueadas ficam de fora.

## Páginas relacionadas

- [Perguntar à Ivy](/docs/ivy/)
- [Mapa de conhecimento, pessoas e análises](/docs/graph-and-analytics/)
- [O que sai do seu Mac](/docs/data-flow/)
