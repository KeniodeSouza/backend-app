SGT Backend

Projeto para regras para o backend do SGT (BFF), centralizando decisões de tela.

## Tecnologias

- Node
- Nest JS
- Fastify
- TypeORM
- Postgres
- Dependencia do projeto webservice-node-lib

## Autenticação da Lib

Para baixar a dependencia interna da lib precisamor criar o arquivo `.npmrc` e configurar autenticação no azure devops.

1. Acesse a sua conta na [Azure DevOps](https://dev.azure.com/)
2. Vá para a página de [Personal Access Tokens](https://dev.azure.com/bbts-lab/_usersSettings/tokens)
3. Crie um novo token com as permissões de leitura de pacotes:
    ![alt text](./bbts-workspace/image.png)
4. Copie o token gerado
5. Abra um prompt de comando e execute o comando:
```bash
    echo -n "SEU_TOKEN" | base64
```
 > Substitua `SEU_TOKEN` pelo token copiado anteriormente. O comando irá gerar um token codificado em base64.
 > Mantenha o terminal aberto para utilizar o token na instalação do pacote.
6. Acesse a [página do feed de pacotes](https://dev.azure.com/bbts-lab/CEREM%20-%20Outsourcing%20de%20Telefonia/_artifacts/feed/bbts-teya/connect) e clique em `NPM`
7. Clique no botão `Other` ao lado de `Windows`
8. Copie o código mostrado em `Step 1`
9. Abra o arquivo `.npmrc` do projeto e adicione esse código ao final
10.  Substitua `[BASE64_ENCODED_PERSONAL_ACCESS_TOKEN]` pelo token gerado no passo 5. Deve ser o token todo.
11. Este passo deve ser feito somente uma vez, e NAO COMITAR O .npmrc. Caso comite, a sua chave vai ser enviado ao repositorio.

## Instalação do Projeto

- instale o node 12+
- instale o nest cli ```npm install -g @nestjs/cli```
- instale as dependencias do projeto ```npm install```
- Copie o arquivo ```.env.local``` para um arquivo com nome ```.env```
- Faça o build ```npm run build```
- subir a aplicação ```npm run start:dev``` e acessar `http://localhost:8090/`.

## Docker

A dockerização padrão do Node é subir o server node local dentro do container.

- pelo docker compose, crie as imagens ```docker-compose build```
- rode os conteiners ```docker-compose up```
- acesse ```http://172.18.0.22```


## Multicliente e Variaveis em Ambiente

Existe uma configuração middeware para multicliente. Qualquer variavel de ambiente ou .env que nao seja senhas ou algo relacionado a segurança, deve ser utilizado o fluxo de multicliente, onde as variaveis estao cadastradas em banco de dados e relaocionado a um cliente em especifico.

Ver mais em: https://dev.azure.com/bbts-lab/Outsourcing%20de%20Telefonia/_wiki/wikis/Outsourcing-de-Telefonia.wiki/4168/Multicliente

## Migrations Multicliente

Como temos multiplas base de dados por cliente, carregado em tempo de execucao, criou-se migrations customizadas fora do padrao do Nest.

Os comandos migrations nao irão funcionar corretamente. Para rodar migrations, foi criado duas URLs de execucao no controller MigrationsController.

+ Rodar migrations ```POST /api/migrations```
+ Deltar dados com migrations ```DELETE /api/migrations```

As migrations sao criadas normalmente no diretorio 'database/migrations', mas para executa-las, utilize o Swagger e indique o UUID do cliente para que seja retornad a correta configuração do banco de dados.

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>

## exemplo de criacao componente controller
- ```nest g co controller/parametros-webphone --flat --no-spec```