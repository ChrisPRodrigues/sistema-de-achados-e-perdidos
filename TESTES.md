# Registro de Testes

## 1. Validação do projeto

Os testes foram realizados em diferentes etapas do desenvolvimento do sistema de Achados e Perdidos.

Os testes iniciais ocorreram na branch `main`. Posteriormente, foram realizados novos testes automatizados após as correções de consistência das devoluções.

## 2. Testes realizados anteriormente

- `npm run build` — OK
- `npm test` — 2 testes passaram
- `GET /objetos` — OK
- `POST /objetos` — OK
- `GET /objetos` após cadastro — OK
- `GET /objetos/1` — OK
- `GET /objetos/999` — retornou `404 - Objeto não encontrado` — OK
- `PATCH /objetos/1` — atualização realizada — OK
- `GET /objetos/1` após atualização — OK
- `PATCH /objetos/1/devolucao` — status alterado para `devolvido` — OK
- `GET /objetos/1` após devolução — status `devolvido` confirmado — OK

Esses resultados correspondem aos testes registrados antes das últimas correções.

## 3. Testes automatizados após as correções

**Branch:** `fix/consistencia-devolucoes`

**Data:** 25/10/2026

### Compilação

Comando executado:

`npm run build`

**Resultado:** compilação realizada sem erros.

### Testes unitários

Comando executado:

`npm test`

**Resultado:** 15 testes aprovados, distribuídos em 5 arquivos.

| Arquivo | Testes aprovados |
|---|---:|
| devolucao.service.spec.ts | 5 |
| gerenciamento.service.spec.ts | 5 |
| gerenciamento.controller.spec.ts | 3 |
| objetos.controller.spec.ts | 1 |
| app.controller.spec.ts | 1 |
| **Total** | **15** |

### Funcionalidades verificadas pelos testes

- Rejeição de devolução quando o objeto não existe.
- Rejeição de devolução quando o usuário não existe.
- Impedimento de devoluções duplicadas.
- Impedimento de devoluções registradas por alunos.
- Registro de devolução com atualização do status do objeto.
- Encaminhamento correto das operações pelo GerenciamentoService.
- Tratamento de erros propagados pelo serviço de devoluções.

Todos os 15 testes automatizados foram aprovados.

## 4. Correções implementadas

Foram realizadas as seguintes modificações:

- Centralização das regras de devolução no DevolucaoService.
- Utilização de transações do TypeORM nas operações de devolução.
- Implementação de bloqueio pessimista para proteger alterações concorrentes.
- Inclusão do campo observacao na entidade de devoluções.
- Criação de migration para armazenar a observação.
- Restrição das atualizações de devolução ao campo observacao.
- Ajuste da exclusão para restaurar o status do objeto.

## 5. Resultado

A compilação do projeto foi concluída com sucesso e os 15 testes automatizados passaram.

Os testes unitários utilizaram simulações das operações do banco de dados. Portanto, ainda será necessária uma verificação de integração com PostgreSQL para comprovar o funcionamento completo das novas correções.

## 6. Validação após as melhorias de segurança e documentação da API

**Branch:** `feat/swagger`

**Data:** 06/12/2026

### Testes automatizados

Comando executado:

`npm test`

**Resultado:** 211 testes aprovados, distribuídos em 28 arquivos, sem nenhuma falha.

| Critério | Resultado |
|---|---:|
| Arquivos de teste aprovados | 28/28 |
| Testes automatizados aprovados | 211/211 |
| Testes com falha | 0 |
| Testes da matriz de acesso | 10/10 |
| Testes específicos contra IDOR | 9/9 |
| Testes Swagger/OpenAPI | 17/17 |
| Tempo de execução | 6,02 segundos |

### Segurança e controle de acesso

Foram verificadas as seguintes funcionalidades:

- Autenticação utilizando JWT.
- Controle de acesso baseado nos perfis de aluno e docente.
- Proteção das rotas de categorias, locais, comprovantes e históricos.
- Restrição das operações administrativas aos docentes.
- Verificação de propriedade das contas de usuários.
- Proteção contra acesso, atualização e exclusão indevida de contas de terceiros.
- Validação dos guards e permissões por meio da matriz de acesso.

### Documentação Swagger/OpenAPI

Os testes automatizados verificaram:

- Geração do contrato OpenAPI.
- Registro dos endpoints dos módulos da API.
- Geração dos esquemas dos DTOs.
- Documentação da autenticação JWT.
- Documentação das respostas HTTP.
- Documentação das restrições de acesso.
- Serialização do contrato OpenAPI em JSON.

### Evolução dos testes

| Data | Arquivos aprovados | Testes aprovados |
|---|---:|---:|
| 25/10/2026 | 5 | 15 |
| 29/11/2026 | 20 | 117 |
| 06/12/2026 | 28 | 211 |

### Validações pendentes

- Execução da API com conexão real ao PostgreSQL.
- Acesso à interface Swagger em `/api/docs`.
- Acesso ao contrato OpenAPI