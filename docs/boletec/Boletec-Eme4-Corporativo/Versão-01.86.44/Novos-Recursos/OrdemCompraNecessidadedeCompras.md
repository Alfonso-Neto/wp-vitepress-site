# Ordem Compra - Necessidade de Compras

![](lib/NewItem2637.png)

## Introdução

Cliente possui a necessidade de que algumas alterações sejam feitas na rotina da Necessidade de Compras. Abaixo o que foi feito dessas alterações pedidas:

- Criado campo “Considerar Ordens de Compra em Aberto” no caso de uso “Gerar Curva ABC/Necessidade de Compras”. Caso esse campo esteja marcado, ao gerar a Ordem de Compra dos produtos o sistema irá descontar a quantidade do produto que tenha já uma Ordem de Compra em Aberto no sistema.

- Incluída nova coluna “Qtde Ordem Compra” no caso de uso “Consulta Classificação ABC Produtos”. Nessa coluna é informada a quantidade do produto em Ordens de Compras em aberto ou atendido parcialmente.

- Incluído no gráfico do caso de uso “Consulta Classificação ABC Produtos” a nova coluna “Qtde Ordem Compra”.

- Ajustado para que a nova coluna “Qtde Ordem Compra” seja considerada na projeção do estoque.

## Onde Faz?

1. 1. Acessar o menu Compras > Necessidade de Compras > Curva ABC/Necessidade de Compras.

- Acessar o menu Compras > Necessidade de Compras > Consulta Classificação ABC Produtos.

## Como Faz?

1. 2. Foi criado um novo parâmetro “Considerar Ordens de Compra em Aberto” no caso de uso “Gerar Curva ABC/Necessidade de Compras”, que serve para que ao gerar a Ordem de Compra dos produtos o sistema irá descontar a quantidade do produto que tenha já uma Ordem de Compra em Aberto no sistema.

Será apresentada a tela:

![](images/NewItem2203.png)

Tela Gerar Curva ABC/Necessidade de Compras.

Incluída uma nova coluna chamada de “Qtde Ordem Compra” no caso “Consulta Classificação ABC Produtos”. Nessa coluna é apresentada a quantidade do produto em Ordens de Compras em aberto ou atendido parcialmente.

Será apresentada a tela:

![](images/NewItem2204.png)

Tela Consulta Classificação ABC Produtos.

Adicionada a nova coluna “Qtde Ordem Compra” no gráfico apresentado ao clicar no botão “Visualizar” do caso de uso “Consulta Classificação ABC Produtos”. Foi colocado nos itens “Quantidade” e nos itens “Totalizadores”. Ajustado também para que esse valor seja considerado na Projeção Estoque.

Será apresentada a tela:

![](images/NewItem2205.png)

Tela Gráfico.
