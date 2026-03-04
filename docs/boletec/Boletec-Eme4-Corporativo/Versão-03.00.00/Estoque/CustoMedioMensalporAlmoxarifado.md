# Custo Médio Mensal por Almoxarifado

![](lib/NewItem2637.png)

Custo Medio Mensal por Almoxarifado

Objetivo

Armazenar no sistema o custo médio mensal por almoxarifado. Nas movimentações de estoque foi criado um novo campo para armazenar está informação

Pré-Requisitos para Utilização

- Custo médio deve ser mensal

Configuração

Caminho da Tela: Elementos Fundamentais > Estrutura Interna > Empresas

Marcar os parâmetro [ Utiliza Custo Médio Mensal ] e [ Calcula Custo Médio por Almoxarifado ]

![](images/ParEmpCalculoCustoMedioMensal.png)

Utilização

Recalculo de Saldo de Produtos

Após ligação do parâmetro é necessário fechar o sistema e abair novamente, e refazer todas as transações de movimentação de estoque.

Caminho da Tela: Elementos Fundamentais > Produtos > Recalcular Saldos Produtos

![](images/RecalcularSaldoProduto.png)

Obs: Esta operação irá demorar de acordo com número de almoxarifado existente. Exemplo: possui 1000 produtos cadastrados e 10 almoxarifados cadastrados, tempo estimado é tempo que leva sem o parâmetro marcado X 10.  Orientação que o procedimento seja feito a noite ou no final de semana

Calculo do Custo Médio Mensal

Poder ser feito de forma manual [ Elementos Fundamentais > Produtos > Calcular Custo Médio Mensal ].

Obs:  Por se tratar de um rotina que demora, com parâmetro citado irá demorar ainda mais, se orienta a atualização de tarefas agendadas no periodo Noturno ou Final de semana
