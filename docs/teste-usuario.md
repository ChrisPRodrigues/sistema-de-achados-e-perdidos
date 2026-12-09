Teste com Usuário Externo

## 1. Objetivo

Avaliar se uma pessoa externa à equipe consegue compreender e utilizar as funcionalidades documentadas do Sistema de Achados e Perdidos, identificando possíveis dificuldades de navegação, dúvidas, problemas de compreensão e oportunidades de melhoria.

A avaliação está organizada em duas partes distintas:

- **Verificações técnicas:** testes realizados pela integrante responsável para confirmar o funcionamento dos recursos da API.
- **Teste de usabilidade:** avaliação com uma pessoa externa à equipe, observando sua experiência ao utilizar a documentação e tentar executar as atividades propostas.

O teste utiliza a documentação Swagger da API. Portanto, a avaliação considera também se uma pessoa sem conhecimento técnico consegue compreender as informações apresentadas nessa documentação.

## 2. Identificação do teste real

As informações abaixo deverão ser preenchidas após a realização da sessão com o participante externo.

- **Participante:** Participante 01 (identificação anônima).
- **Perfil:** pessoa externa à equipe, preferencialmente sem experiência com desenvolvimento de APIs.
- **Data:** preencher após a sessão.
- **Duração:** preencher após a sessão.
- **Versão do sistema:** preencher após a identificação.

### 2.1. Preparação técnica

Antes da sessão, o responsável deverá:

1. Iniciar a API no ambiente local.
2. Confirmar que a API está funcionando pelo endpoint de saúde.
3. Abrir a documentação Swagger.
4. Disponibilizar uma conta fictícia preparada exclusivamente para o teste.
5. Confirmar que os dados utilizados são fictícios.
6. Orientar o participante a não compartilhar senhas ou tokens.

O participante deverá utilizar o ambiente de teste. Não deverão ser utilizados dados pessoais ou credenciais reais.

## 3. Procedimento do teste real

O participante deverá receber as tarefas descritas neste documento e tentar executá-las de maneira independente.

O responsável pelo acompanhamento deverá evitar explicar antecipadamente onde clicar ou como executar cada atividade. Caso o participante não consiga prosseguir, a dificuldade deverá ser registrada antes de qualquer orientação.

Durante a sessão, deverão ser observados:

- Facilidade para compreender as instruções.
- Facilidade para localizar as funcionalidades.
- Dúvidas sobre termos técnicos.
- Dificuldades de navegação.
- Compreensão das respostas apresentadas.
- Mensagens de erro e suas interpretações.
- Sugestões e comentários espontâneos.
- Tarefas concluídas e não concluídas.

O participante poderá interromper a atividade a qualquer momento.

## 4. Roteiro de atividades para o participante real

### Orientação inicial

Você irá conhecer a documentação de um Sistema de Achados e Perdidos.

Não é necessário ter conhecimento de programação. Tente realizar as atividades com as informações disponíveis na tela. Se não souber como continuar, explique sua dúvida ao responsável pelo acompanhamento.

### Tarefa 1 — Acessar o sistema

Abra o endereço da documentação fornecido pelo responsável.

**Objetivo:** verificar se você consegue acessar a documentação e compreender o que está sendo apresentado.

### Tarefa 2 — Encontrar as funcionalidades de objetos

Observe a documentação e procure a parte relacionada aos objetos perdidos ou encontrados.

**Objetivo:** identificar se as funcionalidades são fáceis de localizar e compreender.

### Tarefa 3 — Consultar os objetos

Tente encontrar a funcionalidade que permite visualizar os objetos cadastrados.

Execute a consulta sem preencher filtros.

**Objetivo:** verificar se você consegue realizar uma consulta geral.

### Tarefa 4 — Pesquisar pelo nome

Tente localizar a opção de pesquisa por nome e utilize o termo fictício `mochila`.

**Objetivo:** verificar se o campo de pesquisa é fácil de identificar e utilizar.

### Tarefa 5 — Filtrar pelo status

Procure a opção que permite filtrar os objetos pelo status `encontrado`.

**Objetivo:** avaliar se os filtros são compreensíveis.

### Tarefa 6 — Realizar login

Utilize a conta fictícia fornecida pelo responsável para tentar entrar no sistema pela funcionalidade de login.

**Objetivo:** verificar se o processo de autenticação é compreensível.

### Tarefa 7 — Consultar os próprios dados

Após realizar o login, tente encontrar a funcionalidade que apresenta as informações do usuário autenticado.

**Objetivo:** verificar se o participante consegue compreender como consultar seus próprios dados.

### Tarefa 8 — Identificar restrições de acesso

Com a conta de aluno, tente acessar a funcionalidade destinada exclusivamente aos docentes.

**Objetivo:** observar se o participante compreende a mensagem apresentada quando não possui permissão de acesso.

**Observação:** o responsável deverá explicar, ao final, que a restrição é uma medida de segurança esperada.

## 5. Avaliação simulada — Daniel (cenário fictício)

Esta seção apresenta uma simulação de como poderia ocorrer a avaliação com um usuário externo chamado Daniel.

Daniel é um personagem fictício, utilizado apenas para exemplificar a aplicação do roteiro. Ele não participou de uma sessão real de teste. Portanto, os pontos descritos abaixo representam situações hipotéticas que deverão ser verificadas durante a avaliação efetiva.

### 5.1. Perfil hipotético

- **Nome fictício:** Daniel.
- **Conhecimento técnico:** sem experiência com desenvolvimento de APIs.
- **Familiaridade com o sistema:** primeiro contato com a aplicação.
- **Objetivo:** encontrar informações sobre objetos perdidos e compreender as funcionalidades disponíveis.

### 5.2. Situações que poderão ser observadas

| Atividade | Possível dificuldade ou observação |
|---|---|
| Acessar o Swagger | Daniel pode não compreender inicialmente o que é uma documentação de API. |
| Consultar objetos | Pode ter dúvidas sobre qual operação utilizar para visualizar os objetos. |
| Buscar um objeto | Pode não identificar facilmente quais parâmetros devem ser preenchidos. |
| Realizar login | Pode precisar de orientação para compreender os campos necessários. |
| Identificar funcionalidades protegidas | Pode não entender por que algumas operações exigem autenticação. |
| Acessar área docente | Pode ficar em dúvida ao receber uma mensagem de acesso negado. |

### 5.3. Possíveis melhorias a investigar

A partir desse cenário hipotético, alguns pontos merecem atenção durante o teste real:

- Melhorar a clareza dos nomes e das descrições das operações.
- Facilitar a identificação dos parâmetros necessários para as consultas.
- Apresentar mensagens de retorno mais compreensíveis.
- Explicar de maneira clara quando uma funcionalidade exige autenticação ou determinado perfil de usuário.

**Importante:** as situações e dificuldades desta seção são hipóteses de observação, não resultados de uma avaliação realizada com Daniel.

## 6. Registro dos resultados do teste real

Os resultados abaixo deverão ser preenchidos durante ou imediatamente após a sessão com o participante externo.

| Atividade | Resultado observado | Dificuldades encontradas | Concluída? |
|---|---|---|---|
| Acesso ao Swagger | A preencher | A preencher | A preencher |
| Localização das funcionalidades | A preencher | A preencher | A preencher |
| Consulta de objetos | A preencher | A preencher | A preencher |
| Busca por nome (`mochila`) | A preencher | A preencher | A preencher |
| Filtro por status (`encontrado`) | A preencher | A preencher | A preencher |
| Login | A preencher | A preencher | A preencher |
| Consulta do usuário autenticado | A preencher | A preencher | A preencher |
| Restrição por perfil | A preencher | A preencher | A preencher |

## 7. Observações do participante

Registrar comentários espontâneos, dúvidas, sugestões e impressões apresentados durante a sessão.

**Registro:** A preencher após o teste real.

## 8. Verificações técnicas complementares

Além da avaliação de usabilidade, foram realizadas verificações técnicas das funcionalidades da API utilizando uma conta fictícia de teste.

| Verificação | Resultado técnico | Situação |
|---|---|---|
| Consulta geral de objetos | HTTP 200 | Requisição processada |
| Busca por nome (`mochila`) | HTTP 200 | Requisição processada |
| Filtro por status (`encontrado`) | HTTP 200 | Requisição processada |
| Login com conta fictícia | HTTP 200 | Autenticação realizada |
| Consulta do usuário autenticado | HTTP 200 | Requisição processada |
| Acesso de aluno à área docente | HTTP 403 | Restrição aplicada corretamente |

A consulta de objetos foi realizada em um banco de desenvolvimento sem registros de objetos cadastrados. Portanto, os resultados HTTP 200 confirmam o processamento das requisições, mas não comprovam a apresentação de resultados de pesquisa.

Essas verificações técnicas não substituem a avaliação de usabilidade com um participante externo.

## 9. Problemas identificados e possíveis correções

Esta tabela deverá ser preenchida com base nas dificuldades efetivamente observadas durante o teste real.

| Problema identificado | Impacto na utilização | Correção ou melhoria proposta | Situação |
|---|---|---|---|
| A preencher após o teste real | A preencher | A preencher | Pendente |

## 10. Conclusão

A avaliação com usuário externo tem como finalidade identificar se as funcionalidades do Sistema de Achados e Perdidos são compreensíveis para pessoas que não participaram de seu desenvolvimento.

A simulação apresentada com Daniel serve como exemplo de situações que podem ser observadas, mas não representa uma sessão real de avaliação.

A conclusão definitiva será elaborada após a realização do teste com o participante externo, considerando os resultados obtidos, as dificuldades encontradas, os pontos positivos e as melhorias identificadas.

## 11. Testes futuros

O roteiro poderá ser reutilizado com outros participantes, preferencialmente com diferentes níveis de familiaridade com tecnologia.

Cada sessão deverá possuir registros próprios, incluindo perfil, data, duração, atividades realizadas, dificuldades, comentários e sugestões.

Os resultados de simulações deverão permanecer identificados como fictícios e separados dos resultados obtidos com participantes reais.

---

**Nota sobre o andamento:** o roteiro e as verificações técnicas estão documentados. A avaliação real com participante externo ainda precisa ser realizada, e este documento deverá ser atualizado com seus resultados.
