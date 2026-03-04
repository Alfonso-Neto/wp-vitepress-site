# Recálculo Saldo Produtos

![](lib/NewItem2637.png)

## Introdução

Rotina foi implementada para ajustar o Saldo, Custo e Valor do Estoque quando necessário, faz parte da rotina os ajustes em:

- Refazer o saldo físico do produto da Consulta de Estoque.

- Reatualizar unidade de armazenagem e de estocagem, o fator de conversão e os parâmetro Atualiza Custo Médio das transações de saldo.

- Saldo estoque, saldo valor estoque e custo médio das transações de saldo.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Produtos > Recalcular Saldo Produtos.

Saldo Lógico

## Como Faz?

1. 2. Recalcula os saldos de Pedido de Venda, Ordem de Compras, Reserva de Produção, Previsão de Produção, Requisição de Consumo.

![](images/NewItem1172.png)

Tela Recalcular Saldo Produtos.

## Nota

Importante salientar que os saldos lógicos não provem de movimentações de estoque, mas sim de documento e itens em aberto para movimentações de previsão.

Saldo Físico

### Como Faz?

1. 3. Recalcula os saldos das movimentações que atualizaram o estoque físico dos produtos, Nota de Compra, Nota de Venda, Devoluções, Cancelamentos, Inventário de Estoque, Inventário de Saída.

![](images/NewItem1173.png)

Tela Recalcular Saldo Produtos.

## Nota

Refaz Todas as Transações: ao recalcular o saldo do produto com o parâmetro marcado, o sistema recalcula o saldo físico de todos os períodos de estoque, independente da sua situação.
