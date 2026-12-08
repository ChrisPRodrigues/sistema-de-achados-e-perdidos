# Contrato OpenAPI

## 1. Objetivo

O Sistema de Achados e Perdidos utiliza Swagger/OpenAPI para documentar as rotas, os parâmetros, os DTOs, os mecanismos de autenticação e as respostas HTTP da API.

O contrato é versionado no arquivo `backend/openapi.json`, permitindo acompanhar alterações na interface da API.

## 2. Acesso à documentação

- Swagger UI: https://sistema-de-achados-e-perdidos.onrender.com/api/docs
- Contrato OpenAPI: https://sistema-de-achados-e-perdidos.onrender.com/openapi.json

## 3. Geração do contrato

Na pasta `backend`, execute:

```
npm run openapi:generate
```

O comando compila o projeto e gera automaticamente o arquivo `openapi.json` a partir dos controllers e DTOs reais.

A geração não depende de uma conexão com o banco de dados, pois utiliza serviços simulados em um ambiente isolado.

## 4. Verificação do contrato

Para verificar se o contrato versionado está atualizado, execute:

```
npm run openapi:check
```

Caso o contrato esteja atualizado, o comando retorna código de saída 0. Caso esteja ausente ou apresente divergências, retorna código de saída 1.

## 5. Integração contínua (CI)

O workflow `.github/workflows/ci.yml` executa automaticamente a verificação do contrato nos eventos de push e Pull Request configurados.

Caso o contrato versionado esteja desatualizado, a etapa de verificação falhará.

## 6. Procedimento para alterações na API

Sempre que uma alteração afetar as rotas, os DTOs ou a documentação Swagger:

1. Executar `npm run openapi:generate`.
2. Executar `npm run openapi:check`.
3. Executar `npm test`.
4. Adicionar o arquivo `openapi.json` atualizado ao commit.
5. Verificar o resultado do CI no GitHub Actions.

Novos controllers também devem ser registrados no gerador `src/swagger/swagger-document.ts`.

## 7. Resultados da validação

Validação realizada em 08/12/2026:

| Indicador | Resultado |
|---|---|
| Versão OpenAPI | 3.0.0 |
| Caminhos documentados | 23 |
| Operações HTTP | 46 |
| Esquemas documentados | 27 |
| Testes Swagger aprovados | 17/17 |
| Testes automatizados aprovados | 214/214 |
| Arquivos de testes aprovados | 29/29 |
| Compilação | Aprovada |
| Comparação com o contrato publicado no Render | Contratos idênticos |
| Verificação do contrato atualizado | Aprovada |
| Detecção de contrato desatualizado | Aprovada — código de saída 1 |

A integração com o GitHub Actions foi configurada, ficando sua execução remota sujeita à validação após o envio da branch.