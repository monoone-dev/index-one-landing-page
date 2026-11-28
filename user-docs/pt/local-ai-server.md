---
title: Servidor de IA local
description: Deixe um modelo que você mesmo executa no Ollama, LM Studio, oMLX ou llama.cpp escrever as notas e respostas do IndexOne, neste Mac ou na sua rede.
keywords: servidor de ia local, ollama, lm studio, omlx, llama.cpp, compatível com openai, limite de contexto, chave de api, keychain, testar conexão, carregar modelos, servidor na rede
---

Se você já executa seus próprios modelos, o IndexOne pode usá-los. A seção Local AI server permite que o Ollama, o LM Studio, o oMLX, o llama.cpp ou outro servidor compatível com a OpenAI escreva suas notas e as respostas da Ivy. A Ivy continua sendo o padrão; esta é uma opção avançada, desativada até você configurá-la.

## Configurar

1. Abra Settings › AI Models e expanda **Local AI server (advanced)** na parte de baixo.
2. Digite o **Address** do servidor. Os mais comuns são:

   | Servidor | Endereço |
   | --- | --- |
   | Ollama | `http://localhost:11434` |
   | LM Studio | `http://localhost:1234` |
   | oMLX | `http://localhost:8000` |

3. Se o seu servidor pedir uma, digite a **API key (optional)**.
4. Digite o nome de um **Model**, ou escolha **Load models** e selecione um que o servidor ofereça.
5. Defina o **Context allowance**.
6. Escolha **Test connection** e depois **Save**.

Depois de salvo, a seção mostra **On**, e **Local AI server** passa a ser mais uma escolha em **AI in this workspace**. Selecione-o em cada workspace em que quiser usá-lo; veja [IA em cada workspace](/docs/ai-models/). Para parar de usá-lo, escolha **Turn off**.

A transcrição continua rodando neste Mac com o Whisper. O servidor escreve as notas e as respostas.

## Limite de contexto

O limite de contexto é a quantidade de texto que o modelo consegue ler de uma vez: a janela de contexto dele, a mesma ideia do `num_ctx` do Ollama. O menor valor é 16K (16.384 tokens), então um pedido de nota sempre cabe; o padrão é 32K.

- O Ollama recebe seu limite de contexto a cada pedido.
- Para os outros servidores, carregue o modelo com pelo menos essa janela.

Uma reunião longa é condensada parte por parte para caber no limite, em vez de ser cortada. O espaço que sobra para a transcrição é medido a partir do pedido real, incluindo as notas que você digitou e as notas relacionadas. Se o servidor interromper uma nota no limite de tamanho, o IndexOne informa que a nota está incompleta e não a salva.

## Chave de API

O campo da chave de API é para servidores que pedem uma, como o oMLX com uma chave de API definida. A chave fica no Keychain do seu Mac, nunca nos ajustes do IndexOne, e é enviada apenas para o endereço que você digitou. Se você mudar o endereço, digite a chave de novo. **Remove key** a apaga.

## Testar a conexão

Quando o servidor responde, o Test connection mostra o modelo e o tempo de resposta, por exemplo "Connected · your-model answered in 850 ms". Quando algo dá errado, ele diz o que aconteceu:

| Mensagem | O que fazer |
| --- | --- |
| Your local AI server didn't answer. | Confira se ele está rodando e se o endereço e a porta estão certos. |
| Your local AI server asks for an API key. | Digite-a no campo da chave de API. |
| Your local AI server refused the API key. | Copie a chave dos ajustes do servidor e digite-a de novo. |
| Your local AI server doesn't have this model. | Aperte Load models e escolha um que ele ofereça. |
| Your local AI server ran out of memory for this model. | Diminua o limite de contexto ou escolha um modelo menor. |
| Your local AI server redirected to another address. | Digite o endereço para o qual ele redireciona. |
| Something answers at this address, but it isn't an Ollama or OpenAI-compatible AI server. | Confira a porta. |
| Your local AI server answered with an error. | A janela ou o log do próprio servidor diz o motivo. |

## Um servidor neste Mac ou na sua rede

Para onde vai o seu texto depende apenas do endereço.

- **Neste Mac** (`localhost`, `127.0.0.1` ou `::1`): nada sai do seu Mac. A escolha do workspace mostra "Nothing goes to an outside AI."
- **Em qualquer outro lugar da sua rede**: o IndexOne o trata como uma IA externa. A seção avisa que o texto da reunião será enviado a esse host, e você precisa marcar **Send meeting text to** esse host antes de poder salvar. Os nomes são ocultados antes; veja [Ocultação de dados](/docs/redaction/).

O IndexOne contata apenas o endereço que você digitou e confirmou. Ele não segue redirecionamentos e não usa um proxy do seu ambiente, então o texto da reunião e a chave de API nunca chegam a outro host.

> [!NOTE]
> As notas mais antigas escritas com o antigo provedor Ollama aparecem como "Ollama on this Mac". A seção Local AI server chegou na [3.17.1](/changelog/#v3.17.1); as chaves de API e as mensagens de teste detalhadas, na [3.17.2](/changelog/#v3.17.2).
