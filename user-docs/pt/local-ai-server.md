---
title: Use seu próprio servidor de IA
description: Conecte o IndexOne a um modelo que você roda no Ollama, LM Studio, oMLX ou outro servidor compatível com OpenAI, no seu Mac ou na sua rede.
keywords: servidor de ia local, ollama, lm studio, omlx, compatível com openai, contexto permitido, num_ctx, chave de api, testar conexão, local ai server
---

Se você já roda um modelo no Ollama, LM Studio, oMLX ou outro servidor compatível com OpenAI, ele pode escrever suas notas e respostas no app para Mac. O seu Mac continua fazendo a transcrição.

## Conectar seu servidor

1. Inicie o servidor e confira se há um modelo disponível nele.
2. Abra Ajustes › Processamento › Mais e expanda **Servidor de IA local (avançado)**.
3. Digite o **Endereço**. Normalmente é `http://localhost:11434` no Ollama, `http://localhost:1234` no LM Studio e `http://localhost:8000` no oMLX.
4. Se o servidor pedir uma chave, digite-a em **Chave de API (opcional)**.
5. Escolha **Carregar modelos** e selecione um, ou digite o nome dele.
6. Escolha **Testar conexão**. Um servidor funcionando responde com o nome do modelo e o tempo de resposta.
7. Escolha **Salvar**.

## Usar em um lugar

Salvar o servidor ainda não muda nada. Vá até o lugar em que você quer usá-lo, abra Ajustes › Processamento, escolha **Alterar** ao lado de **Quem escreve o texto** e selecione **Servidor de IA local**. O IndexOne testa o servidor com um comando de teste fixo, sem nenhum texto de reunião.

Se o servidor parar de responder depois, ele continua sendo a IA daquele lugar, e nada é enviado a outro destino no lugar dele. Inicie o servidor de novo ou [escolha outra IA](/docs/ai-models/).

## Definir o contexto permitido

**Contexto permitido** é quanto texto o modelo pode receber de uma vez, o mesmo que `num_ctx` no Ollama. O padrão é 32.768 tokens e o mínimo é 16.384.

- O Ollama recebe esse valor em cada solicitação.
- Em outros servidores, carregue o modelo com pelo menos essa janela.

Uma transcrição longa demais é condensada em partes para caber. Um contexto maior exige mais memória, então reduza-o ou escolha um modelo menor se o servidor ficar sem memória.

## Usar um servidor em outro computador

Um servidor em `localhost` roda no seu Mac, então seu texto fica nele. Com qualquer outro endereço, o IndexOne trata o servidor como uma IA externa:

- O texto das reuniões vai para aquele computador. Você precisa marcar **Enviar o texto das reuniões para**, com o nome dele, antes de poder salvar.
- E-mails, números de telefone, números de cartão e números de conta bancária são mascarados antes. Os nomes só são mascarados quando o mascaramento de nomes está ativado. Veja [Mascaramento e processamento na nuvem](/docs/redaction/).
- Uma chave de API só pode ser enviada por HTTPS.

O IndexOne contata apenas o endereço que você digitou. Se o servidor redirecionar para outro endereço, o teste avisa, e você mesmo digita o novo endereço.

## Remover a chave ou o servidor

A chave de API fica no Keychain do seu Mac e só vai para o endereço com o qual você a salvou. **Remover chave** a apaga. **Desativar** desconecta o servidor, e os lugares que o usavam voltam à IA padrão.
