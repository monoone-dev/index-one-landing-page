---
title: Idiomas e tradução
description: Escolha o idioma das suas notas, traduza a nota e a transcrição de uma reunião, traduza legendas ao vivo e use o plugin Languages e o glossário dele.
keywords: idiomas, tradução, traduzir, idioma das notas, segundo idioma, comparar com o original, tradução ao vivo, tradução da transcrição, glossário, plugin languages, multilíngue
---

O IndexOne pode escrever suas notas no idioma que você escolher, seja qual for o idioma da reunião, e traduzir depois a nota e a transcrição de uma reunião. O original nunca é alterado. As legendas ao vivo podem ser traduzidas enquanto você grava. O plugin Languages acrescenta uma segunda cópia de cada nota, um botão de idioma em cada reunião e um glossário.

## O idioma das suas notas

Settings › Notes › **Notes language** define o idioma em que Ivy escreve as notas:

- **Auto — match the meeting**: a nota inteira, títulos incluídos, é escrita no idioma falado na reunião.
- Um idioma: toda nota é escrita nesse idioma, seja qual for o idioma falado.

Essa configuração está disponível sem o plugin. A transcrição mantém o idioma que detectou, ou o que você definiu em Settings › Transcription.

Settings › Notes também tem um **Workspace glossary**: uma grafia por linha, com apelidos opcionais depois de um sinal de igual, para que os nomes saiam do mesmo jeito em todas as notas.

## Traduzir uma reunião

Qualquer reunião com nota ou transcrição pode ser traduzida para inglês, polonês, alemão, espanhol, francês, italiano, português, ucraniano, holandês, chinês ou japonês.

1. Abra a nota ou a transcrição da reunião.
2. Na barra de tradução, escolha um idioma e selecione **Translate**.
3. Quando terminar, um seletor alterna entre **Original** e cada tradução.

- As traduções são somente leitura. Volte para Original para editar a nota.
- Em uma transcrição traduzida, **Show original** coloca a linha original abaixo de cada linha traduzida.
- Quando o original muda, a tradução é marcada como **Outdated**. **Re-translate** a atualiza.
- Cada idioma pode ser excluído individualmente com o botão de lixeira.
- As traduções ficam guardadas com a reunião e são bloqueadas e desbloqueadas junto com a pasta dela.

A tradução usa a IA escolhida para o workspace em Settings › AI Models, com as mesmas configurações de privacidade e a mesma redação (remoção de dados sensíveis) das notas.

## Tradução ao vivo

Durante uma gravação, abra o menu **Translate** no alto do painel Live transcript e escolha um idioma. Cada linha de legenda recebe a tradução logo abaixo. Escolha **Translate: Off** para parar.

Com uma IA no próprio dispositivo, a tradução ao vivo não pode rodar junto com as legendas ao vivo. O IndexOne avisa isso, e a transcrição final é traduzida depois que você para a gravação.

## O plugin Languages

O plugin gratuito Languages funciona no Mac e na web, para você ou para uma organização inteira. Instale-o em **Plugins**, na barra à esquerda. Você precisa ter entrado na conta. Veja [Plugins](/docs/plugins/).

As configurações dele ficam em Settings, em Plugins › Languages:

| Configuração | O que faz |
| --- | --- |
| Notes language | A mesma configuração de Settings › Notes. |
| Also write every note in | Uma segunda cópia de cada nota, escrita ao mesmo tempo em outro idioma. Escolha None para desativar. |
| Quick languages | Os idiomas listados primeiro quando você traduz. |
| Translate the transcript too | Cada linha da transcrição recebe a tradução, com o original ao lado. |
| Glossary | Nomes e termos que Ivy mantém como estão ou traduz do seu jeito. |

### Por gravação

A tela Record ganha uma linha **Note language**. Ela define o idioma da nota desta gravação e mostra o que você costuma usar.

### Em uma reunião

O plugin acrescenta um botão de idioma à nota:

- **Read in** lista o original e todos os idiomas que a reunião tem, incluindo a sua segunda cópia.
- **Translate to another language…** traduz a reunião depois. O novo idioma é acrescentado ao botão, e você também pode traduzir a transcrição.
- **Compare with original** mostra uma tradução e o original lado a lado.

Um aviso acima de uma nota traduzida diz de qual idioma ela foi traduzida. Uma tradução acompanha as edições do original e se atualiza quando ele muda.

### Glossário

Use **Add term** para adicionar um nome ou termo. Para cada um, escolha mantê-lo como está (**Never translate**) ou informe a palavra a usar em um idioma. As traduções mostram "glossary applied" quando o glossário foi usado.

### Em uma organização

Proprietários e administradores definem os idiomas de toda a organização nas configurações dela:

- **Notes language** substitui a configuração pessoal dos membros dentro da organização. Os membros veem "Notes in (language) — set by (organization)" nas próprias configurações.
- **Also write every note in** acrescenta uma segunda cópia para toda a organização.
- **Members can translate for themselves** define se os membros podem adicionar as próprias traduções.
- A organização pode manter um glossário próprio, usado junto com o seu.

## Páginas relacionadas

- [Gravação e transcrição](/docs/recording/)
- [Modelos de IA](/docs/ai-models/)
- [Redação](/docs/redaction/)
