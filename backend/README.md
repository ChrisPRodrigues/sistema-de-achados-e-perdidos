# Backend — Sistema de Achados e Perdidos

API do Sistema de Achados e Perdidos do IFPE Campus Palmares, desenvolvida com NestJS e TypeScript.

## Tecnologias utilizadas

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- Vitest
- Helmet
- JWT
- Git e GitHub

## Configuração e segurança da API

A API possui configurações de segurança para proteger as requisições e os dados da aplicação.

### Medidas implementadas

- **Helmet:** adiciona cabeçalhos HTTP de segurança.
- **CORS:** permite requisições somente das origens configuradas.
- **JWT:** utiliza uma chave secreta armazenada em variável de ambiente.
- **Validação de dados:** utiliza `ValidationPipe` para validar e transformar os dados recebidos.
- **Tratamento de exceções:** utiliza um filtro global para evitar a exposição de detalhes internos e rastreamentos de erros nas respostas.
- **Banco de dados:** mantém a sincronização automática de entidades desativada.
- **Logs:** desativa os logs de consultas SQL em produção.

### Variáveis de ambiente

Crie um arquivo `.env` dentro da pasta `backend`, utilizando o `.env.example` como modelo.

| Variável | Descrição |
|---|---|
| `PORT` | Porta de execução da API. |
| `JWT_SECRET` | Chave secreta utilizada na assinatura dos tokens JWT. Deve possuir pelo menos 32 caracteres. |
| `CORS_ORIGINS` | Origens autorizadas a acessar a API, separadas por vírgula. |
| `DB_HOST` | Endereço do servidor PostgreSQL. |
| `DB_PORT` | Porta do PostgreSQL. |
| `DB_USERNAME` | Usuário do banco de dados. |
| `DB_PASSWORD` | Senha do banco de dados. |
| `DB_DATABASE` | Nome do banco de dados. |
| `DB_SSL` | Define se a conexão utiliza SSL. |

**Importante:** não compartilhe nem envie o arquivo `.env` ao GitHub. Utilize apenas o `.env.example` para documentar as variáveis necessárias.

### Configuração do CORS

Informe as origens autorizadas na variável `CORS_ORIGINS`, separadas por vírgula.

Exemplo para ambiente local:

```env
CORS_ORIGINS=http://localhost:5173
```

A origem deve corresponder ao endereço utilizado pelo frontend.

### JWT

A chave `JWT_SECRET` deve ser definida no arquivo `.env` e possuir pelo menos 32 caracteres. A aplicação não deve iniciar caso essa configuração esteja ausente ou seja inválida.

Os tokens possuem tempo de expiração de uma hora.

## Como executar o backend

### Pré-requisitos

- Node.js e npm.
- PostgreSQL acessível, local ou remotamente.
- Docker Desktop (opcional).

### Instalação

1. Acesse a pasta do backend:

```bash
cd backend
```

2. Instale as dependências:

```bash
npm install
```

3. Crie o arquivo `.env` com base no `.env.example` e configure as variáveis necessárias.

4. Inicie o PostgreSQL e confirme que o banco está acessível.

5. Execute as migrations pendentes:

```bash
npm run migration:run
```

6. Insira os dados de exemplo:

```bash
npm run seed
```

7. Inicie a aplicação:

```bash
npm run start:dev
```

A API ficará disponível em:

http://localhost:3000

## Testes automatizados

O projeto utiliza Vitest para executar os testes automatizados.

Para executar todos os testes:

```bash
npm test
```

Para verificar a compilação:

```bash
npm run build
```

### Resultados da verificação

Na execução realizada em 29/11/2026:

- 20 arquivos de teste aprovados.
- 117 testes aprovados.
- Nenhuma falha.
- Compilação concluída com sucesso.

## Instituição

Instituto Federal de Educação, Ciência e Tecnologia de Pernambuco — IFPE, Campus Palmares.