# Recalcular Simulação

![](lib/NewItem2637.png)

## Introdução

Implementada ação no caso de uso Simular Preço de Venda, onde é possível filtrar os produtos pelo seu fabricante ou pelo seu grupo de produtos. Nestá ação será possível informar os descontos a serem aplicados, e a opção para zera-los, e também terá um campo para informar o desconto ou acréscimo para o campo Preço Fornecedor Produto. Ao confirmar está ação, o sistema irá recalcular a simulação de todos os produtos filtrados. Caso ainda não tenha nenhuma ocorrência, deverá ser calculado novamente o preço daquele produto.

## Onde faz?

## 1.1. Acessar o menu Vendas > Administração de Preços > Formação de Preços > Simular Preço de Venda.

## Como faz?

1. 2. No caso de uso Simular Preço de Venda bastá apertar no botão ![](images/NewItem675.png) Refazer Simulação de Preço Venda.

Será apresentada a tela:

![](images/NewItem1405.png)

Tela Simular Preço de Venda.

## Onde faz?

1. 3. Acessar o menu Vendas > Administração de Preços > Formação de Preços > Simular Preço de Venda.

## Como faz?

1. 4. Ao acessar o caso de uso de Simular Preço de Venda, deve-se clicar na ![](images/NewItem675.png) Refazer Simulação de Preço Venda. Ao selecionar ação será apresentado ao usuário o seguinte painel em tela.

Será apresentada a tela:

![](images/NewItem676.png)

Tela Simular Preço de Venda.

## Nota

No painel mostrado acima, podem ser escolhidos os produtos por Fabricante ou por Produto Fam. Grupo, os descontos, percentual de Acréscimo/Desconto para alteração do Preço Fornecedor e o tipo de preço para simulação.

Os valores de descontos podem ser atribuídos no calculo com Zero quando marcado o campo ao lado de cada desconto.

Quando marcado, o campo Utiliza Tipo Preço Padrão Última Ocorrência fará com que a ocorrência de simulação para o produto, o tipo preço utilizado no cálculo será o da ocorrência. Caso não exista ocorrência será atribuído o preço de acordo com o tipo de preço do campo 17%, 12%, 7%, 1%, Sub.

Todos os descontos atribuídos no painel acima, serão atualizados nos Encargos Grupos Produto. Para que o Encargo seja atualizado os descontos devem estár maiores que zero ou com os seus devidos campos marcados.
