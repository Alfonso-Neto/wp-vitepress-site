# Período de Movimentação Estoque

![](lib/NewItem2637.png)

## Introdução

Implementada rotina com o objetivo de melhorar a gestão periódica do estoque.

## Onde Faz?

1. 1. Acessar o menu Estoque > Períodos das Movimentações Estoque.

O que faz

Cadastro de Novo Período: ao cadastrar um novo período de estoque, o sistema permite que sejam lançados documentos com o período em questão, para tanto o mesmo devera estár com a situação Aberto para o período em questão.

Fechado: no momento do fechamento do estoque o sistema ativa um mecanismo de conferencia entre as transações realizadas dentro do período, filtrando por produto e filial, o saldo do final da ficha de movimentação deverá ser do total das movimentações até o período fechado.Também no momento de fechar o estoque, caso esteja marcado o parâmetro, "Utiliza Custo Médio Mensal" no cadastro da Empresa, o sistema recalculará o Custo Médio do período que está sendo fechado.Caso o sistema encontre alguma divergência no saldo físico do produto, será apresentada uma lista com os produtos que necessitam ser Recalculados.

Será apresentada a tela:

![](images/NewItem1170.png)

Tela Erro.

## Nota

Aconselhamos que os períodos de estoque sejam fechados periodicamente, mantendo assim o máximo de dois períodos em aberto, sendo eles o atual e o atual + 1.
