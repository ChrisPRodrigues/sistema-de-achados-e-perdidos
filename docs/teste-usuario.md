# Teste com Usuário Externo

## 1. Objetivo

Avaliar a compreensão, a facilidade de utilização e a clareza da documentação do Sistema de Achados e Perdidos, identificando dificuldades, dúvidas e oportunidades de melhoria.

A avaliação está organizada em duas etapas distintas:

- **Verificação técnica:** testes de funcionamento da API realizados previamente pela integrante responsável.
- **Teste de usabilidade:** sessão planejada com uma pessoa externa à equipe, que deverá executar as atividades sem receber instruções detalhadas.

Os resultados técnicos não devem ser confundidos com resultados de observação de um participante real.

## 2. Identificação e preparação

- **Participante real:** Participante 01 (identificação anônima).
- **Perfil esperado:** pessoa sem conhecimento técnico prévio sobre APIs ou Swagger.
- **Responsável pelo acompanhamento:** integrante responsável pelo teste.
- **Ambiente:** ambiente local de desenvolvimento.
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

- Facilidade para compreender as instruções;
- Facilidade para localizar as funcionalidades;
- Dúvidas sobre termos técnicos;
- Dificuldades de navegação;
- Compreensão das respostas apresentadas;
- Mensagens de erro e suas interpretações;
- Sugestões e comentários espontâneos;
- Tarefas concluídas e não concluídas.

O participante poderá interromper a atividade a qualquer momento.

## 4. Roteiro de atividades para o participante real

### Orientação inicial

Você irá conhecer a documentação de um sistema de Achados e Perdidos.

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

Tente localizar a opção de pesquisa por nome e utilize o termo fictício "mochila".

**Objetivo:** verificar se o campo de pesquisa é fácil de identificar e utilizar.

### Tarefa 5 — Filtrar pelo status

Procure a opção que permite filtrar os objetos pelo status "encontrado".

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

## 5. Registro dos resultados técnicos já verificados

Os resultados abaixo foram obtidos pela integrante responsável durante a preparação do teste. Eles representam verificações técnicas da API, não observações de um participante externo.

| Verificação | Resultado técnico | Situação |
|---|---|---|
| Consulta geral de objetos | HTTP 200 | Funcionou |
| Busca por nome (mochila) | HTTP 200 | Funcionou |
| Filtro por status (encontrado) | HTTP 200 | Funcionou |
| Login com conta fictícia | HTTP 200 | Funcionou |
| Consulta do usuário autenticado | HTTP 200 | Funcionou |
| Acesso de aluno à área docente | HTTP 403 | Restrição aplicada corretamente |

A consulta de objetos foi realizada em um banco de desenvolvimento sem registros de objetos cadastrados. Portanto, os resultados HTTP 200 confirmam o processamento das requisições, mas não comprovam a apresentação de resultados de pesquisa.

## 6. Simulação de roteiro — Daniel

Esta seção representa uma simulação fictícia de aplicação do roteiro, utilizada para organizar as atividades e antecipar possíveis pontos de atenção.

- **Participante simulado:** Daniel.
- **Perfil hipotético:** pessoa sem conhecimento técnico prévio sobre APIs ou Swagger.
- **Natureza:** simulação, sem participação de uma pessoa real.

| Atividade | Aspecto a avaliar na simulação |
|---|---|
| Acesso ao Swagger | Compreensão da página inicial |
| Localização das funcionalidades | Facilidade de encontrar os recursos |
| Consulta de objetos | Compreensão da operação de consulta |
| Busca por nome | Identificação do campo de pesquisa |
| Filtro por status | Compreensão das opções disponíveis |
| Login | Entendimento dos campos de autenticação |
| Consulta do usuário | Compreensão da finalidade da funcionalidade |
| Restrição por perfil | Interpretação da mensagem de acesso negado |

**Importante:** esta simulação não representa resultados observados e não deverá ser apresentada como uma sessão real de teste.

## 7. Registro da sessão real

Esta seção deverá ser preenchida somente após a realização efetiva do teste com o participante externo.

| Atividade | Resultado observado | Dificuldades ou dúvidas | Concluída? |
|---|---|---|---|
| Acesso ao Swagger | A preencher | A preencher | A preencher |
| Localização das funcionalidades | A preencher | A preencher | A preencher |
| Consulta de objetos | A preencher | A preencher | A preencher |
| Busca por nome | A preencher | A preencher | A preencher |
| Filtro por status | A preencher | A preencher | A preencher |
| Login | A preencher | A preencher | A preencher |
| Consulta do usuário autenticado | A preencher | A preencher | A preencher |
| Restrição por perfil | A preencher | A preencher | A preencher |

## 8. Observações do participante

Registrar comentários espontâneos, dúvidas, sugestões e impressões apresentados durante a sessão.

**Registro:** A preencher após o teste real.

## 9. Problemas identificados e possíveis correções

| Problema identificado | Impacto na utilização | Correção ou melhoria proposta | Situação |
|---|---|---|---|
| A preencher após o teste real | A preencher | A preencher | A preencher |

## 10. Conclusão

A conclusão deverá ser elaborada após a sessão real, considerando as tarefas concluídas, as dificuldades observadas, a compreensão da documentação e as sugestões do participante.

Até a realização da sessão, os resultados disponíveis correspondem apenas às verificações técnicas da API e à preparação do roteiro.

## 11. Testes futuros

O roteiro poderá ser reutilizado com outros participantes, preferencialmente com diferentes níveis de familiaridade com tecnologia.

Cada sessão deverá possuir registros próprios, incluindo perfil, data, duração, atividades realizadas, dificuldades, comentários e sugestões.

Os resultados de simulações deverão permanecer identificados como fictícios e separados dos resultados obtidos com participantes reais.