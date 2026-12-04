# Persistência de Comprovantes e Históricos

## 1. Objetivo

Migrar o armazenamento de comprovantes e históricos da memória da aplicação para o banco de dados PostgreSQL, utilizando TypeORM.

## 2. Entidades implementadas

### Comprovantes

Tabela: `comprovantes`

| Campo | Tipo | Restrição |
|---|---|---|
| id | UUID | Chave primária |
| objeto_id | UUID | Chave estrangeira |
| descricao | TEXT | Obrigatório |
| dataRegistro | TIMESTAMPTZ | Obrigatório |

### Históricos

Tabela: `historicos`

| Campo | Tipo | Restrição |
|---|---|---|
| id | UUID | Chave primária |
| objeto_id | UUID | Chave estrangeira |
| acao | TEXT | Obrigatório |
| data | TIMESTAMPTZ | Obrigatório |
| observacao | TEXT | Opcional |

## 3. Relacionamentos

As duas entidades possuem relacionamento ManyToOne com a entidade Objeto.

Foram implementadas chaves estrangeiras, índices e a restrição ON DELETE RESTRICT, impedindo a exclusão de objetos que possuam comprovantes ou históricos associados.

## 4. Migração

Foi criada a seguinte migração:

`1796382000000-CriarComprovantesEHistoricos.ts`

A migração é responsável pela criação das tabelas, chaves primárias, chaves estrangeiras e índices.

Para verificar as migrações:

```powershell
npm run migration:show
```

Para aplicar as migrações em um ambiente autorizado:

```powershell
npm run migration:run
```

## 5. Alterações implementadas

- Substituição dos repositórios em memória por repositórios TypeORM.
- Adaptação dos serviços e controladores para operações assíncronas.
- Implementação das operações de cadastro, consulta, atualização e exclusão.
- Validação da existência dos objetos associados.
- Validação dos dados recebidos pelos DTOs.
- Proteção contra exclusão de objetos com registros associados.
- Registro das entidades na configuração do TypeORM.

## 6. Testes realizados

Foram executados os seguintes comandos:

```powershell
npm run build
npm test
```

Resultados:

- Compilação realizada sem erros.
- 26 arquivos de testes aprovados.
- 181 testes unitários aprovados.
- 64 novos testes adicionados durante a implementação.
- Nenhum teste reprovado.