---
title: Grafo, pessoas e análises
description: As pessoas e os projetos que o IndexOne encontra nas suas reuniões, o grafo completo do Ivy e o Analytics, com o registro de tudo o que saiu do seu Mac.
keywords: grafo, grafo de conhecimento, pessoas, projetos, entidades, dossiê, compromissos, fatos, registro de decisões, full ivy graph, analytics, estatísticas, tópicos recorrentes, resumo semanal, o que sai do mac, chamadas na nuvem, tokens
---

Enquanto você grava e escreve, o IndexOne reconhece as pessoas e os projetos de que você fala e os liga em um grafo, no seu Mac. Browse › Graph e Browse › People permitem explorá-lo, a página do Ivy desenha tudo como um único mapa, e Browse › Analytics mostra quanto você participa de reuniões e exatamente o que saiu do seu Mac.

## O grafo se monta sozinho

Cada nota de reunião cita as pessoas e os projetos mencionados. O IndexOne os liga entre as reuniões automaticamente, sem configuração: abra uma pessoa ou um projeto e você vê todas as reuniões em que apareceram. **Link people & projects**, no menu More de uma reunião, liga as pessoas e os projetos da nota dela.

O grafo mostra apenas o que você pode abrir. Itens de uma pasta bloqueada ficam ocultos até você desbloqueá-la, e a página avisa quando algo está oculto. On this Mac mostra somente as reuniões que não estão em uma organização.

## Graph

Browse › **Graph** lista as pessoas e os projetos das suas reuniões, com a frequência com que cada um é mencionado.

![A página Graph com People e Projects, cada um com sua contagem de menções](shot:graph "Browse › Graph")

- **Search people and projects…** filtra a lista.
- **All**, **People** e **Projects** filtram por tipo.
- **Sort** por **Most mentioned** ou **Name**.

Abra um item para ver os detalhes: as reuniões em que ele é **Mentioned in**, as entidades com que aparece e um registro de decisões com as **Changes** dos últimos 90 dias ou de todo o período. Cada entrada leva à reunião de origem. Veja [Recibos](/docs/receipts/).

## People

Browse › **People** lista todas as pessoas das suas reuniões: há quanto tempo vocês conversaram, quantos compromissos em aberto e quantos fatos conhecidos elas têm. Abra uma pessoa para ver o dossiê dela:

- **Timeline**: as reuniões que a mencionam.
- **Who owes what**: compromissos em aberto, com prazos.
- **Facts**: o que o IndexOne sabe sobre ela agora e **What changed** ao longo do tempo.
- **Also appears with**: as pessoas e os projetos com quem ela mais aparece.

## O grafo completo do Ivy

Na página do Ivy (Browse › Ivy), **Full Ivy graph** desenha tudo, reuniões, notas, documentos, pessoas e projetos, como um único mapa.

![O grafo completo do Ivy com grupos de reuniões, notas, documentos e pessoas](shot:ivy-graph "O grafo completo do Ivy no layout Clusters")

- **Layers** ou **Clusters** organiza o mapa.
- **Nodes** mostra ou oculta People & projects, Meetings, Notes e Documents.
- **Links** mostra ou oculta cada tipo de conexão: Co-occurrence, Mentions, Wikilinks, Companion, Manual e Semantic, além dos links **Suggested**.
- O tamanho mostra o quanto um item está conectado, e a espessura da linha mostra a força de um link. Arraste para mover, role para dar zoom, clique para focar e dê dois cliques para abrir. **List** mostra os mesmos itens em lista, e **Fit** ajusta o mapa à janela.

O grafo também pode ser usado pelo teclado: as setas vão para o item mais próximo, Page Up e Page Down percorrem todos eles, Enter abre o item selecionado e Escape limpa a seleção.

## Analytics

Browse › **Analytics** resume suas reuniões:

- **Total meetings**, **Total time**, **This week** e **Avg length**.
- **Activity**: reuniões por dia nos últimos 30 dias.
- **By status**, **Longest session**, **Notes created** e **Recording since**.
- **Topic threads**: assuntos que voltam ao longo das reuniões.

### Resumo semanal

Escolha 7 ou 30 dias e selecione **Generate digest** para obter um resumo escrito desse período. Ele é feito pela IA escolhida para o workspace, com a redação habitual (remoção de dados sensíveis).

### O que sai deste Mac

Este é o registro por trás da redação: cada chamada que o IndexOne fez a uma IA na nuvem, em 7, 30 ou 90 dias.

- **Cloud calls** e **Tokens sent** (um token equivale a cerca de ¾ de palavra).
- **Emails, phones and cards removed** antes do envio e restaurados nas suas notas, além de quantos nomes foram mascarados quando o mascaramento de nomes está ativado.
- Detalhamentos **By model** e **By day**, e as **Recent calls**, incluindo as imagens enviadas.
- Uma chamada enviada sem mascaramento de nomes é marcada como **Names not masked**. Uma chamada enviada durante uma gravação indica que só a redação por padrões foi aplicada, porque o modelo de nomes no dispositivo estava pausado.

Quando nada foi enviado, a página diz que tudo ficou neste Mac. Veja [Redação](/docs/redaction/) e [Fluxo de dados](/docs/data-flow/).
