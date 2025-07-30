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
- Node.js instalado (opcional para execução local).

## Passo 1: Clonar o Repositório
git clone https://github.com/Compass-pb-aws-2025-JUNHO/sprints-2-3-junho.git
## Passo 2: Instalar as Dependências
npm install
## Passo 3: Configurar suas Credenciais da AWS (.env)
Na raiz do projeto, crie um novo arquivo chamado .env.
Copie e cole o conteúdo abaixo nesse arquivo, substituindo os valores de exemplo pelos seus próprios dados.
### Credenciais do seu usuário IAM
Certifique-se de que este usuário tem permissão para acessar o S3 (AmazonS3FullAccess para testes)

AWS_REGION=us-east-1

AWS_ACCESS_KEY_ID=SUA_ACCESS_KEY_ID

AWS_SECRET_ACCESS_KEY=SUA_SECRET_ACCESS_KEY
### Nome do seu bucket S3
S3_BUCKET_NAME=NOME_DO_SEU_BUCKET_S3
### URL do Feed RSS que você deseja usar
RSS_FEED_URL=https://diolinux.com.br/feed
### Porta em que a aplicação vai rodar localmente
PORT=3000

## Passo 4: Iniciar a Aplicação
No terminal, execute:

node app.js

Você deverá ver a seguinte mensagem no seu terminal, confirmando que tudo deu certo:

- Servidor rodando na porta 3000

### Passo 5: Testar no Navegador
Abra seu navegador e acesse o seguinte endereço:

http://localhost:3000

Você verá a interface da aplicação, utilize os botões para buscar e salvar os dados. 

Os arquivos JSON gerados serão salvos no seu bucket S3 que você configurou no arquivo .env.
