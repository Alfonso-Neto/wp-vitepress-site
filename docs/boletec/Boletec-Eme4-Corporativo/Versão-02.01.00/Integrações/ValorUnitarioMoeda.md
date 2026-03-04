# Valor Unitário Moeda

![](lib/NewItem2637.png)

## Introdução

O sistema fará o cálculo do valor unitário corretamente utilizando o Dólar e a Cotação do dia informado pelo usuário.

## Como Faz?

1. 1. Foi implementada a query para retornar o cadastro dos índices financeiros código e descrição.

- Foi alterada a tabela GAMA\_ItemPed para ser incluído o campo Código da Moeda – varchar(10).

- Ao importar o pedido de venda , o M3 irá verificar se na tabela GAMA\_ItemPed foi informado o código da moeda, diferente de R$ (Reais).

- Caso o código da moeda for diferente de R$ – Reais, deverá será atribuído o índice financeiro da moeda vinda na integração, para o índice financeiro do item pedido e o valor vindo no campo valor unitário, para o campo valor unitário moeda do pedido de venda. Também deve buscar o valor da cotação financeirá do dia para ser atribuído no item. Com isso será calculado automaticamente o valor unitário do item.

- Alterada a query que busca os pedidos faturados para adicionar a coluna com o código do índice financeiro do item e a data da cotação moeda

- Foi alterada a query que busca os itens dos pedidos faturados para adicionar o valor unitário em moeda,  a data da cotação moeda e o valor da cotação moeda.
