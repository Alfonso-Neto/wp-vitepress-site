# Controla Saldo Vinculado Ordem de Compra X Pedido Venda

![](lib/NewItem2637.png)

## Introdução

Necessita que o relacionamento entre Itens Ordem de Compra e Documento Pedido de Venda sejam feitos através do Item Produto Pedido Venda.

## Onde faz?

1. 1. Acessar o menu Compras > Ordens de Compra > Pedido de Vendas Relacionados Itens.

Será apresentada a tela:

![](images/NewItem284.png)

Tela Pedido de Vendas Relacionados Item.

## Onde faz?

1. 2. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral.

## Como faz?

1. 3. Para que a nova funcionalidade funcione corretamente, deve-se ligar no Parâmetro Empresa o parâmetro Controla Saldo Quantidade Vinculado OC x PV.

Será apresentada a tela:

![](images/NewItem286.png)

Tela Parâmetros Empresa.

## Onde faz?

1. 4. Acessar o menu Compras > Ordens de Compra > Pedido de Vendas Relacionados Itens.

## Como faz?

1. 5. Com o parâmetro acima ligado, devem-se registrar Documentos Ordens de Compra e Pedidos de Venda. Com o registro dos documentos, nos itens neles contidos existirá um campo chamado Saldo Disponível a Vincular que conterá a quantidade original do item registrado.

Ao acessar o caso de uso Pedidos de Venda Relacionados Item será possível efetuar o relacionamento entre o Item Ordem de Compra e o Item Pedido de Venda.

Será apresentada a tela:

![](images/NewItem287.png)

Tela Pedido de Vendas Relacionados Item.

## Onde faz?

1. 6. Acessar o menu Compras > Ordens de Compra > Registrar Ordens de Compras.

## Como faz?

1. 7. A cada Item Pedido Venda vinculado ao Item Ordem de Compra será efetuado a baixa do Saldo Disponível Vinculado, e em caso de exclusão será acrescentado novamente a quantidade.

Nos Itens Documento Pedidos de Venda Vinculados, serão filtrados apenas itens com Saldo Disponível Vinculado maior que zero e de acordo com o produto do Item Ordem Compra.

Após ter efetuado um relacionamento entre o Item Prod. Pedido Venda e o Item Prod. Ordem e Compra, não será possível alterar a quantidade dos itens nos documentos.

Será apresentada a tela:

![](images/NewItem288.png)

Tela Ordem Compra Documento.

## Nota

Da mesma maneirá, para que se tenha um controle de diminuir ou acrescentar os saldos quantidades ao registrar ou excluir um Relacionamento Ordem Compra x Pedido Venda, o relacionamento não pode ser alterado, apenas excluído e inserido novamente.
