# Quantidade Ordem Compra Necessidade de Compras

![](lib/NewItem2637.png)

## Onde faz?

1. 1. Acessar o menu  Compras > Necessidade de Compras > Curva ABC/Necessidade de Compras.

## Como faz?

1. 2. Foi criado um novo parâmetro Considerar Ordens de Compra em Aberto no caso de uso Gerar Curva ABC/Necessidade de Compras, que serve para não gerar a Ordem de Compra dos produtos o sistema irá descontar a quantidade do produto que tenha já uma Ordem de Compra em Aberto no sistema.

Será apresentada a tela:

![](images/NewItem161.png)

Tela Gerar Curva ABC/Necessidade de Compras.

## Onde faz?

1. 3. Acessar o menu  Compras > Necessidade de Compras > Consulta Classificação ABC Produtos.

## Como faz?

1. 4. Incluída uma nova coluna chamada de Qtde Ordem Compra no caso Consulta Classificação ABC Produtos. Nessa coluna é apresentada a quantidade do produto em Ordens de Compras em aberto ou atendido parcialmente.

Será apresentada a tela:

![](images/NewItem405.png)

Tela Consulta Classificação ABC Produtos.

Adicionada a nova coluna Qtde Ordem Compra no gráfico apresentado ao clicar no botão Visualizar do caso de uso Consulta Classificação ABC Produtos. Foi colocado nos itens Quantidade e nos itens Totalizadores. Ajustado também para que esse valor seja considerado na Projeção Estoque.

Será apresentada a tela:

![](images/NewItem163.png)

Tela Gráfico.
