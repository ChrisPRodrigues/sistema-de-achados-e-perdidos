# Implantação e Backup

## 1. Visão geral

O Sistema de Achados e Perdidos possui uma API desenvolvida com NestJS, banco de dados PostgreSQL e implantação em ambiente de produção.

A API está hospedada no Render e utiliza um banco de dados PostgreSQL disponibilizado pelo Neon.

**URL da API:**

https://sistema-de-achados-e-perdidos.onrender.com

**Verificação de disponibilidade:**

https://sistema-de-achados-e-perdidos.onrender.com/health

## 2. Implantação da API no Render

A API do Sistema de Achados e Perdidos está hospedada na plataforma Render, que permite disponibilizar a aplicação em ambiente de produção.

A implantação utiliza o repositório GitHub do projeto e o Dockerfile localizado em `backend/Dockerfile`, responsável por preparar a aplicação para execução.

O processo de implantação envolve:

1. Disponibilizar o código atualizado no repositório GitHub.
2. Configurar o serviço Web no Render.
3. Configurar as variáveis de ambiente necessárias para a aplicação.
4. Realizar a compilação da aplicação.
5. Iniciar a API em ambiente de produção.
6. Verificar se a aplicação está respondendo corretamente.

### 2.1. Variáveis de ambiente

A API utiliza variáveis de ambiente para configurar a autenticação, o acesso ao banco de dados e as demais opções de execução.

As principais variáveis utilizadas são:

| Variável | Finalidade | Configuração |
|---|---|---|
| `PORT` | Define a porta de execução da API. | `3000` |
| `JWT_SECRET` | Chave utilizada para assinar os tokens de autenticação. | Chave secreta com no mínimo 32 caracteres. |
| `CORS_ORIGINS` | Define as origens autorizadas a acessar a API. | Origens permitidas para o sistema. |
| `DB_HOST` | Endereço do servidor PostgreSQL. | Host fornecido pelo Neon. |
| `DB_PORT` | Porta de conexão com o banco de dados. | `5432` |
| `DB_USERNAME` | Usuário de acesso ao PostgreSQL. | Usuário fornecido pelo Neon. |
| `DB_PASSWORD` | Senha de acesso ao banco de dados. | Senha configurada no Neon. |
| `DB_DATABASE` | Nome do banco de dados utilizado pela aplicação. | Nome configurado no Neon. |
| `DB_SSL` | Define se a conexão com o banco utiliza SSL. | `true` |

### 2.2. Processo de implantação

Após configurar o serviço e as variáveis de ambiente, o Render realiza a construção e a inicialização da aplicação.

O projeto utiliza Node.js e NestJS, com compilação realizada pelo comando `npm run build`. A execução em produção utiliza os arquivos gerados na pasta `dist`.

Após a implantação, a disponibilidade da API pode ser verificada pelo endpoint `/health`.

## 3. Configuração do banco de dados no Neon

O banco de dados PostgreSQL utilizado em produção está hospedado no Neon.

Para configurar a conexão:

1. Criar ou acessar o projeto no Neon.
2. Obter os dados de conexão do PostgreSQL.
3. Configurar as variáveis `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD` e `DB_DATABASE` no Render.
4. Configurar `DB_SSL=true` para utilizar conexão segura.
5. Salvar as configurações e realizar uma nova implantação, se necessário.

A aplicação utiliza TypeORM para gerenciar a conexão com o banco de dados.

A sincronização automática de tabelas está desativada (`synchronize: false`). Dessa forma, as alterações na estrutura do banco são controladas por migrations.

## 4. Execução das migrations

As migrations são responsáveis por criar e atualizar a estrutura do banco de dados de maneira controlada.

O projeto possui comandos específicos para consultar e executar migrations.

No terminal, dentro da pasta `backend`, podem ser utilizados:

**Consultar migrations:**

```bash
npm run migration:show
```

**Executar migrations pendentes:**

```bash
npm run migration:run
```

As migrations devem ser executadas utilizando as variáveis de ambiente correspondentes ao banco de dados de destino.

Na implantação em produção, as migrations existentes foram executadas no banco de dados do Neon, totalizando 11 migrations aplicadas.

## 5. Backup do banco de dados

O backup permite preservar os dados armazenados no PostgreSQL e possibilita a recuperação em caso de perda ou problema no banco.

Para gerar um backup utilizando `pg_dump`, é necessário ter as ferramentas de cliente do PostgreSQL instaladas.

No PowerShell, configure os dados de conexão obtidos no Neon:

```powershell
$env:PGSSLMODE = "require"

$NeonHost = "HOST_DO_NEON"
$NeonUser = "USUARIO_DO_NEON"
$NeonDatabase = "NOME_DO_BANCO"

$BackupFile = "backup-achados-$(Get-Date -Format 'yyyyMMdd-HHmmss').dump"
```

Em seguida, execute:

```powershell
pg_dump --host=$NeonHost --port=5432 --username=$NeonUser --dbname=$NeonDatabase --format=custom --no-owner --no-acl --file=$BackupFile --password
```

O comando solicitará a senha do banco de dados e criará um arquivo de backup no formato customizado.

Os arquivos de backup devem ser armazenados em local seguro, com acesso restrito. Eles não devem ser enviados ao GitHub nem adicionados ao repositório do projeto.

## 6. Restauração do backup

A restauração permite recuperar os dados a partir de um arquivo de backup gerado anteriormente.

Recomenda-se realizar primeiro a restauração em um banco de dados vazio ou de teste, evitando sobrescrever dados existentes em produção.

Configure os dados de conexão do banco de destino:

```powershell
$env:PGSSLMODE = "require"

$NeonHost = "HOST_DO_NEON"
$NeonUser = "USUARIO_DO_NEON"
$NeonDatabase = "NOME_DO_BANCO_DE_DESTINO"

$BackupFile = "backup-achados.dump"
```

Execute:

```powershell
pg_restore --host=$NeonHost --port=5432 --username=$NeonUser --dbname=$NeonDatabase --no-owner --no-acl --exit-on-error --password $BackupFile
```

A senha será solicitada durante a execução.

A restauração deve ser realizada com cuidado, verificando se o banco de destino está correto antes de executar o procedimento.

Após a restauração, recomenda-se verificar a estrutura das tabelas e a integridade dos dados.

## 7. Verificação de disponibilidade da API e do banco de dados

A API disponibiliza um endpoint para verificar se a aplicação está em funcionamento e se consegue estabelecer conexão com o banco de dados PostgreSQL.

**Endpoint:**

```http
GET /health
```

**URL em produção:**

https://sistema-de-achados-e-perdidos.onrender.com/health

Quando a API está funcionando e o banco de dados está acessível, a resposta é:

```json
{
  "status": "ok",
  "message": "API em funcionamento",
  "database": "connected"
}
```

Caso não seja possível acessar o banco de dados, a API retorna o código HTTP `503`:

```json
{
  "status": "error",
  "message": "Banco de dados indisponível",
  "database": "disconnected"
}
```

Dessa forma, o endpoint permite verificar tanto o funcionamento da aplicação quanto a disponibilidade da conexão com o banco de dados.

## 8. Considerações finais

A implantação utiliza Render para hospedagem da API e Neon para armazenamento dos dados em PostgreSQL.

As migrations controlam as alterações na estrutura do banco, enquanto os procedimentos de backup e restauração permitem preservar e recuperar os dados.