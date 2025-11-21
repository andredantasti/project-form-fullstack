# Projeto Formulário com Validação Fullstack

Este projeto é um formulário web com validação customizada nos campos de nome, email e senha utilizando JavaScript no frontend, com foco na experiência do usuário e na segurança dos dados.

## Tecnologias utilizadas

- HTML5 para estrutura do formulário
- CSS3 para estilo e feedback visual (classes success e error)
- JavaScript para validação dos inputs no cliente
- Pode ser integrado a backend para processamento (não incluso neste código)

## Funcionalidades

- Validação de campo nome obrigatório
- Validação básica de email (verifica presença de '@' e '.')
- Validação de senha e confirmação de senha:
  - Campos obrigatórios
  - Senhas idênticas
  - Mínimo de 6 caracteres
- Feedback visual dinâmico com cores e mensagens de erro específicas para cada campo
- Impede envio do formulário caso haja erros

## Estrutura do projeto

- `index.html`: Formulário com campos nome, email, senha e confirmação
- `js/script.js`: Código JavaScript responsável por toda validação e interação
- `css/style.css`: (não enviado) arquivo de estilos para o formulário e estados de erro/sucesso

## Como usar

1. Abra o arquivo `index.html` em um navegador moderno.
2. Preencha os campos do formulário.
3. Clique em "Enviar".
4. O formulário validará os dados e exibirá mensagens de erro específicas.
5. Se tudo estiver correto, exibirá um alerta de sucesso e limpara os campos.

## Explicação do código JavaScript

O script adiciona um listener ao botão Enviar para validar os dados ao clicar:

- `validadorNome`: Verifica se o nome não está vazio.
- `validadorEmail`: Verifica caracteres básicos em email.
- `validarPassword`: Confirma que senha e confirmação são iguais, não vazias e têm ao menos 6 caracteres.

Cada validação remove mensagens de erro prévias e aplica classes CSS `error` ou `sucess` para indicar o status.

## Melhorias sugeridas

- Expandir validação do email com regex mais robusta.
- Implementar validação no backend para segurança.
- Adicionar feedback visual mais acessível.
- Usar frameworks/libraries para escalabilidade.

## Licença

Projeto aberto para uso e modificação.

---

Qualquer dúvida ou sugestão, fique à vontade para abrir issues no repositório.
