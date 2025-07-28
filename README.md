# Projeto API RSS em Node.js com Docker na AWS

## 1. Descrição do Projeto

Este projeto implementa uma API em Node.js que extrai informações relevantes de um site público com feed RSS, salva os dados extraídos em arquivos JSON dentro de um bucket AWS S3, e disponibiliza uma página HTML simples para consulta do conteúdo salvo.

A aplicação é empacotada em Docker e implantada na AWS, utilizando um serviço EC2 para execução do container.

## 2. Detalhes do Desenvolvimento

- Escolhemos o site **(https://diolinux.com.br/feed)** para extrair o feed RSS, garantindo que é diferente dos outros squads.
- Utilizamos o pacote `rss-parser` para realizar o parsing do conteúdo RSS.
- A API extrai título, link, descrição e data das notícias/artigos.
- O conteúdo é salvo em JSON e enviado para um bucket S3 configurado na AWS.
- Criamos um Dockerfile para containerizar a aplicação.
- A aplicação roda dentro de um container Docker na AWS EC2.
- Desenvolvemos uma página HTML simples que consome a API para mostrar as notícias ao usuário.

## 3. Dificuldades Conhecidas

- Dificuldade com relação as limitações das credenciais temporárias da AWS
- Configurar corretamente as permissões de acesso ao EC2.
- Ajustes na configuração do Docker para rodar corretamente no ambiente AWS.
- Gerenciar as variáveis de ambiente para o AWS SDK no container.

## 4. Como Utilizar o Sistema

### Requisitos

- Conta AWS com bucket S3 configurado e credenciais válidas.
- Docker instalado (para execução local opcional).
- Node.js instalado (opcional para execução local).


