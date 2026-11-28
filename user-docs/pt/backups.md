---
title: Backups e Health Check
description: Faça backup de tudo neste Mac em Markdown simples, restaure no IndexOne deste Mac ou de um novo e confira se cada parte do IndexOne funciona.
keywords: backup, backups, restaurar, restaurável no indexone, markdown, front matter, index-one.backup, novo mac, health check, permissões, modelos, banco de dados criptografado
---

Settings › Backups guarda uma cópia completa e legível dos seus dados em arquivos Markdown simples. Settings › Health Check mostra de relance se tudo o que o IndexOne precisa está funcionando.

## Fazer backup de tudo

Escolha **Create backup** em Settings › Backups e selecione uma pasta. O IndexOne salva uma pasta `index-one.backup` dentro dela. Cada backup é uma nova pasta com data, então os backups anteriores nunca são sobrescritos.

Um backup contém:

- **Meetings**: todas as notas de reunião e a transcrição completa de cada uma.
- **Notes**: suas notas e documentos, na estrutura de pastas.
- **Images**: todas as imagens, ligadas às notas que as usam.

Tudo é gravado em arquivos `.md` simples, com o YAML front matter da nota e `[[wikilinks]]` entre as notas, então você pode abrir em qualquer app de Markdown.

A lixeira, as tarefas e os itens compartilhados com você não entram. As pastas bloqueadas ficam sempre de fora, mesmo que você as tenha desbloqueado nesta sessão.

O IndexOne mostra o progresso enquanto trabalha e depois o número de arquivos e onde foram salvos, com **Show in Finder**. **Your backups** lista seus backups anteriores.

### Restaurável no IndexOne

Deixe **Restorable in IndexOne** ativado para tornar o backup restaurável. Isso adiciona um arquivo `index-one-backup.json` que registra seus Spaces, projetos, pastas, notas e reuniões com as transcrições. Sem ele, o backup tem apenas os arquivos `.md`: legíveis em qualquer app, mas, ao importá-los, as notas voltam sem a estrutura dos seus workspaces e sem as reuniões.

## Restaurar um backup

Abra Settings › Imports e escolha **Restore an IndexOne backup**. Selecione a pasta `index-one.backup` (o backup mais recente dentro dela é usado) ou uma das pastas com data. Você vê o que vai acontecer antes de qualquer coisa ser gravada.

- Um backup feito com **Restorable in IndexOne** ativado reconstrói exatamente seus Spaces, projetos, pastas e reuniões, com todas as transcrições no lugar. Pastas que já existem aqui com o mesmo nome são reaproveitadas, então nada é duplicado.
- Qualquer outro backup volta dentro de uma nova pasta **Restored from backup**: as notas vão para as pastas dos seus workspaces, as notas de reunião e as transcrições vão para uma pasta **Meetings**, e as imagens são ligadas de novo. Nada do que você já tem é sobrescrito.

Veja [Importar e exportar](/docs/imports-and-export/) para as outras fontes de importação.

### Mudar para um novo Mac

Sua biblioteca é criptografada com uma chave guardada no seu Mac. Para mudar para um novo Mac, crie um backup no antigo com **Restorable in IndexOne** ativado e restaure-o no novo em Settings › Imports. Mantenha a biblioteca do Mac antigo até conferir a do novo.

Se o IndexOne encontrar uma biblioteca criptografada cuja chave não consegue ler, ele não cria uma chave nova, para que nenhuma reunião fique ilegível, e explica esses passos.

## Health Check

Settings › Health Check roda quando você o abre e de novo quando você escolhe **Run again**. Um resumo no topo diz se tudo o que é importante está conectado, se algo precisa da sua atenção ou se algo importante não está funcionando. As verificações são agrupadas em **Needs attention**, **Working** e **Optional**.

Ele verifica:

- o banco de dados criptografado e a integridade dele
- as chaves do mecanismo da Ivy
- o provedor de IA para as notas
- a conexão para outros apps (o [servidor MCP local](/docs/mcp/))
- o login da sua conta
- o acesso ao microfone, a gravação de tela e de áudio do sistema e o acesso ao calendário
- o modelo de fala para texto, o modelo da Ivy no dispositivo, o modelo de busca semântica e o modelo de ocultação de nomes

Os plugins instalados podem adicionar as próprias verificações; o plugin Screen recording verifica a permissão dele.

A maioria das linhas oferece uma correção. Uma permissão ausente tem **Allow** ou **Open System Settings**, e um modelo ou ajuste ausente tem um botão que abre a seção certa de Settings. Se a verificação do banco de dados encontrar um problema, ela pede que você faça um backup antes de qualquer outra mudança.
