# TESTE COM USUÁRIO EXTERNO

## 1. Objetivo

Avaliar se uma pessoa externa à equipe consegue compreender e utilizar as funcionalidades documentadas do Sistema de Achados e Perdidos, identificando possíveis dificuldades de navegação, dúvidas, problemas de compreensão e oportunidades de melhoria.

A avaliação está organizada em duas partes distintas:

- **Verificações técnicas:** testes realizados pela integrante responsável para confirmar o funcionamento dos recursos da API.
- **Teste de usabilidade:** avaliação com uma pessoa externa à equipe, observando sua experiência ao utilizar a documentação e tentar executar as atividades propostas.

O teste utiliza a documentação Swagger da API. Portanto, a avaliação considera também se uma pessoa sem conhecimento técnico consegue compreender as informações apresentadas nessa documentação.

## 2. Identificação do teste real

- **Participante:** Participante 01 (identificação anônima).
- **Perfil:** pessoa externa à equipe.
- **Data:** 09/12/2026.
- **Horário:** aproximadamente das 15h às 16h.
- **Duração:** aproximadamente 1 hora.
- **Versão do sistema:** ambiente de produção, hospedado na plataforma Render.

### 2.1. Preparação técnica

O participante recebeu acesso à documentação Swagger da API e às credenciais fictícias disponibilizadas exclusivamente para a avaliação.

O teste foi realizado utilizando o ambiente de produção do sistema, sem necessidade de executar a aplicação localmente.

Foram utilizados dados e credenciais fictícios, evitando a exposição de informações pessoais.

## 3. Procedimento do teste real

O participante recebeu acesso à documentação Swagger e tentou utilizar as funcionalidades disponíveis.

Durante a avaliação, foram considerados os seguintes aspectos:

- Facilidade para compreender as instruções.
- Facilidade para localizar as funcionalidades.
- Dúvidas sobre termos técnicos.
- Dificuldades de navegação.
- Compreensão das respostas apresentadas.
- Mensagens de erro e suas interpretações.
- Sugestões e comentários apresentados.
- Tarefas concluídas e não concluídas.

O participante teve liberdade para tentar executar as operações de acordo com as informações apresentadas na documentação.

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

Daniel é um personagem fictício, utilizado apenas para exemplificar a aplicação do roteiro. Ele não participou de uma sessão real de teste. Portanto, os pontos descritos abaixo representam situações hipotéticas que poderão ser verificadas durante avaliações futuras.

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

A partir desse cenário hipotético, alguns pontos merecem atenção durante os testes:

- Melhorar a clareza dos nomes e das descrições das operações.
- Facilitar a identificação dos parâmetros necessários para as consultas.
- Apresentar mensagens de retorno mais compreensíveis.
- Explicar de maneira clara quando uma funcionalidade exige autenticação ou determinado perfil de usuário.

**Importante:** as situações e dificuldades desta seção são hipóteses de observação, não resultados de uma avaliação realizada com Daniel.

## 6. Registro dos resultados do teste real

O participante conseguiu acessar a API e realizar algumas operações, mas encontrou dificuldades em determinadas funcionalidades.

| Atividade | Resultado observado | Dificuldades encontradas | Concluída? |
|---|---|---|---|
| Acesso à documentação/API | Conseguiu acessar a API pela URL de produção. | Não foram relatadas dificuldades iniciais de acesso. | Sim |
| Localização das funcionalidades | Encontrou as categorias e operações disponíveis no Swagger. | Não foram relatadas dificuldades específicas. | Sim |
| Consulta de objetos | A listagem funcionou e retornou total de zero registros. | Não havia objetos cadastrados. | Sim |
| Busca por nome (`mochila`) | Não informada no relatório do participante. | Não avaliada. | Não avaliada |
| Filtro por status (`encontrado`) | Não informado no relatório do participante. | Não avaliado. | Não avaliada |
| Login | A autenticação ocorreu corretamente com as credenciais fornecidas. | Não foram relatadas dificuldades no login. | Sim |
| Consulta do usuário autenticado | A requisição retornou mensagem de ausência do token. | O token não foi enviado ou reconhecido na requisição. | Não |
| Restrição por perfil | Não foi possível concluir a avaliação específica da restrição entre aluno e docente. | Houve uma negativa de permissão ao tentar cadastrar um objeto encontrado. | Parcialmente |

### 6.1. Observações técnicas adicionais

Durante a avaliação, também foram relatadas as seguintes situações:

- **Endpoint principal:** o acesso à URL principal da API retornou a mensagem padrão "Hello World!".
- **Endpoint `/health`:** houve divergência entre a indicação apresentada inicialmente na documentação e o resultado obtido pelo acesso direto à URL, que retornou a mensagem "Tudo certo 👍".
- **Autenticação por token:** o token funcionou inicialmente, mas, após determinado período, foi necessário realizar novamente a autorização no Swagger.
- **Cadastro de objeto encontrado:** mesmo após a autenticação, o participante recebeu uma resposta indicando falta de permissão.

A tentativa de cadastro não deve ser confundida com a avaliação específica da restrição de acesso à área docente, pois são operações distintas.

## 7. Observações do participante

Com base no relatório apresentado pelo participante externo, foram registradas as seguintes observações:

1. O acesso inicial à API ocorreu normalmente.
2. A consulta de objetos funcionou, mas não apresentou registros cadastrados.
3. O login foi realizado com sucesso utilizando as credenciais fornecidas.
4. A autorização por token funcionou inicialmente, sendo necessário autorizá-lo novamente após determinado período.
5. A tentativa de cadastro de objeto encontrado foi bloqueada por falta de permissão.
6. A consulta de identificação do usuário apresentou uma mensagem informando a ausência do token.

O participante também identificou uma divergência na indicação de funcionamento do endpoint `/health` entre a documentação e o acesso direto.

## 8. Verificações técnicas complementares

Além da avaliação de usabilidade, foram realizadas verificações técnicas das funcionalidades da API pela integrante responsável, utilizando uma conta fictícia de teste.

| Verificação | Resultado técnico | Situação |
|---|---|---|
| Consulta geral de objetos | HTTP 200 | Requisição processada |
| Busca por nome (`mochila`) | HTTP 200 | Requisição processada |
| Filtro por status (`encontrado`) | HTTP 200 | Requisição processada |
| Login com conta fictícia | HTTP 200 | Autenticação realizada |
| Consulta do usuário autenticado | HTTP 200 | Requisição processada |
| Acesso de aluno à área docente | HTTP 403 | Restrição aplicada corretamente |

A consulta de objetos foi realizada em um banco de desenvolvimento sem registros de objetos cadastrados. Portanto, os resultados HTTP 200 confirmam o processamento das requisições, mas não comprovam a apresentação de resultados de pesquisa.

Essas verificações técnicas não substituem a avaliação de usabilidade com o participante externo. Da mesma forma, os resultados técnicos da equipe não devem ser confundidos com os resultados relatados pelo participante.

## 9. Problemas identificados e possíveis correções

Com base no relatório do participante externo, foram identificados pontos que precisam de investigação e possíveis melhorias.

| Problema identificado | Impacto na utilização | Correção ou melhoria proposta | Situação |
|---|---|---|---|
| Divergência na indicação do endpoint `/health` | Pode gerar dúvidas sobre a disponibilidade da API. | Verificar a resposta apresentada pelo Swagger e sua documentação. | Pendente de análise |
| Ausência de objetos cadastrados | Impede visualizar resultados reais na listagem. | Preparar registros fictícios para testes futuros em ambiente apropriado. | Pendente |
| Negativa de permissão no cadastro | Impediu concluir a operação de cadastro. | Verificar o perfil da conta utilizada e as permissões exigidas pela rota. | Pendente de análise |
| Necessidade de nova autorização | Interrompe a continuidade das operações protegidas. | Verificar a validade do JWT e orientar sobre a renovação da autorização. | Pendente de análise |
| Ausência do token na consulta do usuário | Impediu consultar os dados do usuário autenticado. | Verificar a configuração de autenticação da rota e o envio do cabeçalho Authorization pelo Swagger. | Pendente de análise |

## 10. Conclusão

O teste realizado com um participante externo permitiu avaliar o acesso à documentação Swagger e o funcionamento de algumas funcionalidades do Sistema de Achados e Perdidos em ambiente de produção.

Durante a avaliação, foi possível confirmar o funcionamento do acesso à API, da consulta geral de objetos e da autenticação por meio do login.

Entretanto, também foram identificadas dificuldades relacionadas às permissões de cadastro, ao envio do token de autenticação na consulta dos dados do usuário e à necessidade de renovar a autorização após determinado período.

A ausência de objetos cadastrados também limitou a avaliação das funcionalidades de consulta, pois não foi possível visualizar resultados de registros existentes.

O teste demonstrou a importância da participação de usuários externos no processo de validação, permitindo identificar situações que podem passar despercebidas durante os testes realizados exclusivamente pela equipe de desenvolvimento.

Os problemas observados foram registrados para investigação e possíveis melhorias, contribuindo para o aprimoramento da segurança, da documentação e da experiência de utilização do sistema.

## 11. Testes futuros

O roteiro poderá ser reutilizado com outros participantes, preferencialmente com diferentes níveis de familiaridade com tecnologia.

Cada sessão deverá possuir registros próprios, incluindo perfil, data, duração, atividades realizadas, dificuldades, comentários e sugestões.

Os resultados de simulações deverão permanecer identificados como fictícios e separados dos resultados obtidos com participantes reais.

---

**Nota sobre o andamento:** o roteiro, as verificações técnicas e o primeiro teste com participante externo foram documentados. Os problemas identificados permanecem registrados para análise e possíveis correções.