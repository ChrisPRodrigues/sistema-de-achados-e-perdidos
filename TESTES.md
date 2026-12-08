# Registro de Testes

## 1. ValidaÃ§Ã£o do projeto

Os testes foram realizados em diferentes etapas do desenvolvimento do sistema de Achados e Perdidos.

Os testes iniciais ocorreram na branch `main`. Posteriormente, foram realizados novos testes automatizados apÃ³s as correÃ§Ãµes de consistÃªncia das devoluÃ§Ãµes.

Ao longo do desenvolvimento, tambÃ©m foram realizadas validaÃ§Ãµes relacionadas Ã  seguranÃ§a, ao controle de acesso, Ã  documentaÃ§Ã£o da API e Ã  persistÃªncia dos dados.

## 2. Testes realizados anteriormente

- `npm run build` â€” OK
- `npm test` â€” 2 testes passaram
- `GET /objetos` â€” OK
- `POST /objetos` â€” OK
- `GET /objetos` apÃ³s cadastro â€” OK
- `GET /objetos/1` â€” OK
- `GET /objetos/999` â€” retornou `404 - Objeto nÃ£o encontrado` â€” OK
- `PATCH /objetos/1` â€” atualizaÃ§Ã£o realizada â€” OK
- `GET /objetos/1` apÃ³s atualizaÃ§Ã£o â€” OK
- `PATCH /objetos/1/devolucao` â€” status alterado para `devolvido` â€” OK
- `GET /objetos/1` apÃ³s devoluÃ§Ã£o â€” status `devolvido` confirmado â€” OK

Esses resultados correspondem aos testes registrados antes das Ãºltimas correÃ§Ãµes.

## 3. Testes automatizados apÃ³s as correÃ§Ãµes

**Branch:** `fix/consistencia-devolucoes`

**Data:** 25/10/2026

### CompilaÃ§Ã£o

Comando executado:

`npm run build`

**Resultado:** compilaÃ§Ã£o realizada sem erros.

### Testes unitÃ¡rios

Comando executado:

`npm test`

**Resultado:** 15 testes aprovados, distribuÃ­dos em 5 arquivos.

| Arquivo | Testes aprovados |
|---|---:|
| devolucao.service.spec.ts | 5 |
| gerenciamento.service.spec.ts | 5 |
| gerenciamento.controller.spec.ts | 3 |
| objetos.controller.spec.ts | 1 |
| app.controller.spec.ts | 1 |
| **Total** | **15** |

### Funcionalidades verificadas pelos testes

- RejeiÃ§Ã£o de devoluÃ§Ã£o quando o objeto nÃ£o existe.
- RejeiÃ§Ã£o de devoluÃ§Ã£o quando o usuÃ¡rio nÃ£o existe.
- Impedimento de devoluÃ§Ãµes duplicadas.
- Impedimento de devoluÃ§Ãµes registradas por alunos.
- Registro de devoluÃ§Ã£o com atualizaÃ§Ã£o do status do objeto.
- Encaminhamento correto das operaÃ§Ãµes pelo GerenciamentoService.
- Tratamento de erros propagados pelo serviÃ§o de devoluÃ§Ãµes.

Todos os 15 testes automatizados foram aprovados.

## 4. CorreÃ§Ãµes implementadas

Foram realizadas as seguintes modificaÃ§Ãµes:

- CentralizaÃ§Ã£o das regras de devoluÃ§Ã£o no DevolucaoService.
- UtilizaÃ§Ã£o de transaÃ§Ãµes do TypeORM nas operaÃ§Ãµes de devoluÃ§Ã£o.
- ImplementaÃ§Ã£o de bloqueio pessimista para proteger alteraÃ§Ãµes concorrentes.
- InclusÃ£o do campo observacao na entidade de devoluÃ§Ãµes.
- CriaÃ§Ã£o de migration para armazenar a observaÃ§Ã£o.
- RestriÃ§Ã£o das atualizaÃ§Ãµes de devoluÃ§Ã£o ao campo observacao.
- Ajuste da exclusÃ£o para restaurar o status do objeto.

## 5. Resultado

A compilaÃ§Ã£o do projeto foi concluÃ­da com sucesso e os 15 testes automatizados passaram.

Os testes unitÃ¡rios utilizaram simulaÃ§Ãµes das operaÃ§Ãµes do banco de dados. Portanto, ainda serÃ¡ necessÃ¡ria uma verificaÃ§Ã£o de integraÃ§Ã£o com PostgreSQL para comprovar o funcionamento completo das novas correÃ§Ãµes.

## 6. ValidaÃ§Ã£o apÃ³s as melhorias de seguranÃ§a e documentaÃ§Ã£o da API

**Branch:** `feat/swagger`

**Data:** 06/12/2026

### Testes automatizados

Comando executado:

`npm test`

**Resultado:** 211 testes aprovados, distribuÃ­dos em 28 arquivos, sem nenhuma falha.

| CritÃ©rio | Resultado |
|---|---:|
| Arquivos de teste aprovados | 28/28 |
| Testes automatizados aprovados | 211/211 |
| Testes com falha | 0 |
| Testes da matriz de acesso | 10/10 |
| Testes especÃ­ficos contra IDOR | 9/9 |
| Testes Swagger/OpenAPI | 17/17 |
| Tempo de execuÃ§Ã£o | 6,02 segundos |

### SeguranÃ§a e controle de acesso

Foram verificadas as seguintes funcionalidades:

- AutenticaÃ§Ã£o utilizando JWT.
- Controle de acesso baseado nos perfis de aluno e docente.
- ProteÃ§Ã£o das rotas de categorias, locais, comprovantes e histÃ³ricos.
- RestriÃ§Ã£o das operaÃ§Ãµes administrativas aos docentes.
- VerificaÃ§Ã£o de propriedade das contas de usuÃ¡rios.
- ProteÃ§Ã£o contra acesso, atualizaÃ§Ã£o e exclusÃ£o indevida de contas de terceiros.
- ValidaÃ§Ã£o dos guards e permissÃµes por meio da matriz de acesso.

### DocumentaÃ§Ã£o Swagger/OpenAPI

Os testes automatizados verificaram:

- GeraÃ§Ã£o do contrato OpenAPI.
- Registro dos endpoints dos mÃ³dulos da API.
- GeraÃ§Ã£o dos esquemas dos DTOs.
- DocumentaÃ§Ã£o da autenticaÃ§Ã£o JWT.
- DocumentaÃ§Ã£o das respostas HTTP.
- DocumentaÃ§Ã£o das restriÃ§Ãµes de acesso.
- SerializaÃ§Ã£o do contrato OpenAPI em JSON.

### EvoluÃ§Ã£o dos testes

| Data | Arquivos aprovados | Testes aprovados |
|---|---:|---:|
| 25/10/2026 | 5 | 15 |
| 29/11/2026 | 20 | 117 |
| 06/12/2026 | 28 | 211 |

### ValidaÃ§Ãµes pendentes na data de 06/12/2026

Naquele momento, ainda estavam registradas as seguintes verificaÃ§Ãµes:

- ExecuÃ§Ã£o da API com conexÃ£o real ao PostgreSQL.
- Acesso Ã  interface Swagger em `/api/docs`.
- Acesso ao contrato OpenAPI em `/openapi.json`.

Essas pendÃªncias foram mantidas como registro histÃ³rico e devem ser consideradas em conjunto com as validaÃ§Ãµes posteriores descritas na seÃ§Ã£o seguinte.

## 7. ValidaÃ§Ã£o funcional da API publicada

**Atividade:** Pessoa 4 â€” ValidaÃ§Ã£o funcional da API publicada
**Branch:** `docs/validacao-final-api`
**Data:** 08/12/2026

### 7.1. Testes automatizados

Foram executados os comandos de compilaÃ§Ã£o e testes automatizados do backend.

| VerificaÃ§Ã£o | Resultado |
|---|---|
| `npm run build` | Aprovado |
| `npm test` | Aprovado |
| Resultado geral | Todos os testes executados passaram |

### 7.2. Testes funcionais dos objetos

Foram verificadas as operaÃ§Ãµes de gerenciamento dos objetos na API:

- Cadastro de objetos.
- Consulta da lista de objetos.
- Consulta de um objeto especÃ­fico.
- AtualizaÃ§Ã£o dos dados de um objeto.
- ExclusÃ£o de objetos de teste.
- VerificaÃ§Ã£o das respostas para operaÃ§Ãµes com objetos inexistentes.

**Resultado:** aprovado.

### 7.3. Testes de solicitaÃ§Ãµes e devoluÃ§Ãµes

Foram verificadas as operaÃ§Ãµes relacionadas ao fluxo de solicitaÃ§Ã£o e devoluÃ§Ã£o de objetos:

- Cadastro e consulta de solicitaÃ§Ãµes.
- VerificaÃ§Ã£o das operaÃ§Ãµes de devoluÃ§Ã£o.
- AtualizaÃ§Ã£o do status do objeto apÃ³s a devoluÃ§Ã£o.
- ValidaÃ§Ã£o das respostas da API para operaÃ§Ãµes realizadas.

**Resultado:** aprovado.

### 7.4. PersistÃªncia de comprovantes e histÃ³ricos

Foram verificadas as operaÃ§Ãµes relacionadas aos comprovantes e histÃ³ricos.

TambÃ©m foi realizada a verificaÃ§Ã£o dos registros apÃ³s o reinÃ­cio da aplicaÃ§Ã£o.

Os registros permaneceram disponÃ­veis apÃ³s a reinicializaÃ§Ã£o, demonstrando a persistÃªncia dos dados.

**Resultado:** aprovado.

### 7.5. ValidaÃ§Ã£o das permissÃµes dos usuÃ¡rios

Foram realizados testes para verificar as permissÃµes dos perfis de aluno e docente.

- VerificaÃ§Ã£o das operaÃ§Ãµes permitidas para alunos.
- VerificaÃ§Ã£o das operaÃ§Ãµes permitidas para docentes.
- VerificaÃ§Ã£o do bloqueio de operaÃ§Ãµes nÃ£o autorizadas.
- ValidaÃ§Ã£o das respostas de autenticaÃ§Ã£o e autorizaÃ§Ã£o.

**Resultado:** aprovado.

### 7.6. Resultado da validaÃ§Ã£o funcional

As verificaÃ§Ãµes realizadas apresentaram resultados satisfatÃ³rios. As operaÃ§Ãµes de cadastro, consulta, atualizaÃ§Ã£o e exclusÃ£o de objetos, assim como os fluxos de solicitaÃ§Ãµes e devoluÃ§Ãµes, foram validados.

A persistÃªncia dos comprovantes e histÃ³ricos tambÃ©m foi verificada apÃ³s o reinÃ­cio da aplicaÃ§Ã£o.

Os testes de permissÃµes permitiram verificar o controle de acesso dos perfis de aluno e docente.

Dessa forma, a validaÃ§Ã£o funcional da API foi concluÃ­da com resultados positivos, contribuindo para a verificaÃ§Ã£o final do sistema de Achados e Perdidos.

## 8. ConsideraÃ§Ãµes finais

O desenvolvimento do sistema contou com diferentes etapas de testes e validaÃ§Ãµes, desde os testes iniciais de funcionamento atÃ© as verificaÃ§Ãµes de seguranÃ§a, persistÃªncia e documentaÃ§Ã£o da API.

Os registros apresentados neste documento demonstram a evoluÃ§Ã£o da cobertura de testes e das funcionalidades verificadas durante o projeto.

A compilaÃ§Ã£o e os testes automatizados apresentaram resultados positivos nas execuÃ§Ãµes registradas. AlÃ©m disso, foram realizadas verificaÃ§Ãµes funcionais dos principais recursos da API, incluindo objetos, solicitaÃ§Ãµes, devoluÃ§Ãµes, comprovantes, histÃ³ricos e permissÃµes dos usuÃ¡rios.
