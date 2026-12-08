
# Sistema de Achados e Perdidos — IFPE

## Sobre o projeto

Sistema web desenvolvido para o IFPE Campus Palmares, com o objetivo de facilitar o registro, a consulta e o gerenciamento de objetos perdidos e encontrados na instituição.

O projeto utiliza NestJS no backend, com persistência de dados em PostgreSQL por meio do TypeORM.

## Tecnologias utilizadas

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- Docker Compose
- Vitest
- Helmet
- JWT
- Swagger/OpenAPI
- Git e GitHub

## Principais funcionalidades

- Cadastro, consulta e atualização de objetos.
- Gerenciamento de categorias e locais.
- Cadastro e gerenciamento de usuários.
- Registro e gerenciamento de devoluções.
- Cadastro e gerenciamento de solicitações.
- Validação de dados utilizando DTOs e `class-validator`.
- Validação de relacionamentos entre registros.
- Persistência de dados utilizando TypeORM.
- Tratamento de erros HTTP para operações inválidas.
- Paginação na listagem de objetos.
- Retorno dos dados relacionados de categoria, local e usuário na consulta de objetos.
- Prevenção de solicitações duplicadas para o mesmo usuário e objeto.
- Autenticação de usuários utilizando JWT.
- Controle de acesso baseado nos perfis de aluno e docente.
- Verificação de propriedade dos recursos.
- Proteção contra vulnerabilidades de IDOR.
- Documentação interativa da API utilizando Swagger/OpenAPI.

## Banco de dados

O sistema utiliza PostgreSQL para armazenar os dados e TypeORM para mapear as entidades, estabelecer relacionamentos e gerenciar as migrations.

As principais entidades do MVP são:

- Objeto
- Categoria
- Local
- Usuário
- Devolução
- Solicitação
- Comprovante
- Histórico

As entidades possuem relacionamentos definidos para garantir a integridade referencial dos registros.

A integração de solicitações, comprovantes e históricos ao banco de dados é realizada por meio de entidades e migrations do TypeORM.

As migrations são utilizadas para controlar as alterações na estrutura do banco de dados, com `synchronize: false`.

Também foi implementada uma migration para converter os identificadores inteiros para UUID, preservando os relacionamentos entre as tabelas.

As chaves estrangeiras utilizam restrições de exclusão (`RESTRICT`), protegendo registros que possuem relacionamentos com outras entidades.

## Validações

O sistema utiliza DTOs com `class-validator` e um `ValidationPipe` global para validar os dados recebidos pelas rotas.

Entre as validações implementadas estão:

- Verificação de campos obrigatórios.
- Validação de formatos e tipos de dados.
- Rejeição de propriedades não permitidas.
- Validação de identificadores UUID.
- Verificação da existência de registros relacionados.
- Tratamento de situações de conflito e registros inexistentes.
- Prevenção de solicitações duplicadas para o mesmo usuário e objeto, com retorno HTTP 409 em caso de conflito.

## Segurança da API

A API possui medidas de segurança para proteger as requisições e os dados da aplicação, incluindo:

- **Helmet:** configuração de cabeçalhos HTTP de segurança.
- **CORS:** controle das origens autorizadas a acessar a API.
- **JWT:** autenticação com chave secreta configurada por variável de ambiente.
- **Validação de dados:** utilização do `ValidationPipe` para validar as informações recebidas.
- **Tratamento de exceções:** filtro global para evitar a exposição de detalhes internos e rastreamentos de erros nas respostas.
- **Configuração do banco de dados:** sincronização automática de entidades desativada.
- **Logs:** desativação dos logs de consultas SQL em produção.
- **Guards de autenticação:** proteção das rotas por meio do JwtAuthGuard.
- **Controle de acesso por perfil (RBAC):** utilização do RolesGuard para restringir operações de acordo com o perfil do usuário.
- **Proteção contra IDOR:** verificação de propriedade nas operações envolvendo usuários e solicitações.
- **Proteção de recursos:** autenticação obrigatória nas rotas de categorias, locais, comprovantes e históricos.
- **Matriz de acesso:** testes automatizados para verificar as regras de autenticação e autorização das rotas.

As configurações, variáveis de ambiente e instruções de segurança estão documentadas no [README do backend](backend/README.md).

## Gerenciamento de devoluções

O módulo de devoluções passou por correções para melhorar a integridade e a consistência dos dados.

As principais melhorias implementadas foram:

- Centralização das regras de devolução no `DevolucaoService`.
- Utilização da mesma lógica de negócio em `POST /devolucoes` e `PATCH /objetos/:id/devolucao`.
- Verificação da existência do objeto e do usuário.
- Restrição do registro de devoluções a usuários do tipo docente.
- Prevenção de devoluções duplicadas.
- Utilização de transações do TypeORM.
- Implementação de bloqueio pessimista para proteger alterações concorrentes.
- Atualização do status do objeto para `devolvido`.
- Inclusão do campo `observacao` nas devoluções.
- Restrição das atualizações de devoluções ao campo `observacao`.
- Restauração do status do objeto para `encontrado` quando uma devolução é excluída.

As correções foram implementadas e verificadas por testes unitários. A integração da API com PostgreSQL foi validada em produção, mas ainda não foram realizados testes específicos de todas as operações de devolução no ambiente de produção.

## Solicitações

O módulo de solicitações foi integrado ao PostgreSQL por meio do TypeORM.

As principais implementações foram:

- Cadastro e consulta de solicitações.
- Relacionamento entre usuários e objetos.
- Verificação da existência do usuário e do objeto.
- Prevenção de solicitações duplicadas para o mesmo usuário e objeto.
- Restrição de unicidade no banco de dados.
- Tratamento de conflitos com retorno HTTP 409, em vez de erro interno 500.

## Listagem de objetos

A listagem de objetos utiliza paginação e carrega os dados relacionados de categoria, local e usuário.

A consulta retorna os dados do objeto e as informações de seus relacionamentos, evitando consultas individuais para cada registro (problema conhecido como N+1).

## Dados de exemplo (Seed)

Foi criado o arquivo `seed.ts` para inserir dados de exemplo no banco, incluindo usuários, objetos, solicitações e devoluções.

As categorias e os locais utilizados pelo seed são cadastrados previamente pelas migrations.

Para executar o seed:

```bash
npm run seed
```

O seed deve ser executado somente quando necessário, após as migrations e em um banco de desenvolvimento vazio, pois utiliza identificadores fixos. Não deve ser executado em produção.

## Como executar o projeto

### Pré-requisitos

- Node.js e npm (para execução local).
- Docker Desktop (para execução com Docker Compose).
- Git.

### Opção 1: Execução com Docker Compose

1. Na raiz do projeto, crie o arquivo de ambiente:

```powershell
Copy-Item backend/.env.example backend/.env
```

2. Abra `backend/.env` e configure as variáveis necessárias. Para a configuração atual do Docker Compose, utilize:

```env
JWT_SECRET=SUA_CHAVE_ALEATORIA_COM_PELO_MENOS_32_CARACTERES
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=achados_perdidos
DB_SSL=false
```

Substitua o valor de `JWT_SECRET` por uma chave aleatória com pelo menos 32 caracteres.

3. Inicie os containers na raiz do projeto:

```bash
docker compose up --build -d
```

O Docker Compose iniciará o PostgreSQL e a API.

4. Acesse a pasta do backend, instale as dependências e execute as migrations:

```bash
cd backend
npm ci
npm run migration:run
```

5. Para inserir os dados de exemplo, se necessário e em um banco vazio:

```bash
npm run seed
```

6. Volte para a pasta principal do projeto:

```bash
cd ..
```

7. Acesse a API:

- **API:** http://localhost:3000
- **Health:** http://localhost:3000/health
- **Swagger:** http://localhost:3000/api/docs
- **OpenAPI:** http://localhost:3000/openapi.json

Para parar os containers, execute na pasta principal:

```bash
docker compose down
```

### Opção 2: Execução local

1. Acesse a pasta do backend:

```bash
cd backend
```

2. Instale as dependências:

```bash
npm ci
```

3. Crie o arquivo `.env` com base no `.env.example` e configure as variáveis necessárias.

4. Inicie o PostgreSQL e confirme que o banco está acessível.

5. Execute as migrations:

```bash
npm run migration:run
```

6. Insira os dados de exemplo, se necessário e em um banco vazio:

```bash
npm run seed
```

7. Inicie a aplicação:

```bash
npm run start:dev
```

A API ficará disponível em http://localhost:3000.

**Observação:** as migrations devem ser executadas antes de utilizar o sistema, pois a criação automática das tabelas está desativada (`synchronize: false`).

## Documentação da API — Swagger/OpenAPI

A API utiliza Swagger para disponibilizar uma documentação interativa dos endpoints, parâmetros, DTOs, códigos de resposta e requisitos de autenticação.

### Acesso à documentação

Com a API em execução na porta padrão 3000, acesse:

- **Swagger UI:** http://localhost:3000/api/docs
- **Contrato OpenAPI (JSON):** http://localhost:3000/openapi.json

### Autenticação JWT

Para testar endpoints protegidos pelo Swagger:

1. Acesse a rota `POST /auth/login`.
2. Informe as credenciais de um usuário cadastrado.
3. Copie o token JWT retornado pela API.
4. Clique no botão **Authorize**.
5. Informe o token JWT e confirme a autorização.
6. Execute os endpoints de acordo com as permissões do usuário autenticado.

### Módulos documentados

- Autenticação;
- Objetos;
- Categorias;
- Locais;
- Usuários;
- Solicitações;
- Comprovantes;
- Históricos;
- Devoluções;
- Sistema.

### Controle de acesso

A API utiliza autenticação JWT, controle de acesso baseado nos perfis de aluno e docente e verificações de propriedade dos recursos.

Os principais códigos de resposta HTTP documentados são:

| Código | Significado |
|---|---|
| 200 | Operação realizada com sucesso |
| 201 | Recurso criado com sucesso |
| 204 | Operação concluída sem conteúdo |
| 400 | Dados ou parâmetros inválidos |
| 401 | Usuário não autenticado |
| 403 | Acesso não autorizado |
| 404 | Recurso não encontrado |
| 409 | Conflito de dados |

A documentação também disponibiliza os esquemas dos DTOs, exemplos de preenchimento, filtros, paginação e restrições de acesso.

## Testes automatizados

O projeto utiliza Vitest para executar testes automatizados.

Para executar todos os testes:

```bash
npm test
```

Para verificar a compilação:

```bash
npm run build
```

### Resultados obtidos

Na execução de 06/12/2026, foram obtidos os seguintes resultados:

- 28 arquivos de teste aprovados.
- 211 testes aprovados.
- Nenhuma falha.
- 17 testes de geração do contrato OpenAPI aprovados.
- 10 testes da matriz de acesso aprovados.
- 9 testes específicos contra IDOR aprovados.
- Tempo de execução de 6,02 segundos.

A validação da interface Swagger com a API em execução permanece pendente.

Para consultar o histórico de verificações, consulte o arquivo `TESTES.md`.

## Implantação em produção

A API foi implantada no Render, utilizando um banco de dados PostgreSQL hospedado no Neon.

- **Hospedagem da API:** Render.
- **Banco de dados:** PostgreSQL no Neon.
- **Endpoint de verificação:** https://sistema-de-achados-e-perdidos.onrender.com/health

### Validações realizadas

- 11 migrations executadas com sucesso no Neon.
- Cadastro de usuário pela API em produção.
- Login e geração de token JWT.
- Consulta autenticada das categorias.
- Verificação do funcionamento da API pelo endpoint `/health`.

As credenciais e variáveis de ambiente são configuradas diretamente no serviço de hospedagem e não devem ser publicadas no repositório.

## Processo de desenvolvimento

O desenvolvimento é realizado de forma colaborativa utilizando Git e GitHub.

- Utilização de branches específicas para funcionalidades e correções.
- Commits organizados por responsabilidade.
- Integração de alterações por meio de Pull Requests.
- Proteção da branch main contra alterações diretas.
- Revisão e aprovação das alterações antes da integração.
- Execução de testes automatizados para validação do código.

## Instituição

Projeto acadêmico desenvolvido no curso de Análise e Desenvolvimento de Sistemas do Instituto Federal de Pernambuco (IFPE) — Campus Palmares.

## Validação funcional da API publicada

**Data:** 08/12/2026

Foi realizada a validação funcional da API publicada, contemplando as principais operações do sistema.

Foram verificadas:

- Cadastro, consulta, atualização e exclusão de objetos;
- Funcionamento das solicitações e devoluções;
- Persistência dos comprovantes e históricos após o reinício da aplicação;
- Permissões de acesso dos perfis de aluno e docente;
- Respostas da API para operações autorizadas e não autorizadas.

**Resultado:** todas as verificações funcionais realizadas foram aprovadas.

