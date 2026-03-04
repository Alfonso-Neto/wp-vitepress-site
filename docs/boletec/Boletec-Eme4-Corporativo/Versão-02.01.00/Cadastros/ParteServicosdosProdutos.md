# Parte Serviços dos Produtos

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite cadastrar os serviços dos produtos no cadastro do produto. Com isso surge a necessidade de uma Parte Documento com os Serviços dos Produtos para que ao inserir um novo Item Produto no Documento os serviços sejam adicionados a está parte para visualização e edição.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como faz?

1. 2. Foi criada nova composição no cadastro dos produtos para informar os serviços. Ao editar um Produto pode-se visualizar a aba Serviços dos Produtos para cadastro.

Será apresentada a tela:

![](images/NewItem701.png)

Tela Família Produtos Ativo.

## Onde faz?

1. 3. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Ordem Serviço.

## Como faz?

1. 4. Implementada Parte nos Documentos Ordem de Serviço, Pedido de Vendas, Notas Vendas, Cupom Fiscal e Devolução Cliente, chamada Serviços dos Produtos Metas de Vendas.

Será apresentada a tela:

![](images/NewItem702.png)

Tela Ordem Serviço.

## Onde faz?

1. 5. Acessar o menu Vendas > Pedido Vendas > Registrar Pedidos Vendas.

## Como faz?

1. 6. A quantidade visualizada no campo Quantidade será atribuída de acordo com o campo Quantidade Utilizada dos Serviços do Produto.

Será apresentada a tela:

![](images/NewItem710.png)

Tela Pedido Venda.

## Onde faz?

1. 7. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como faz?

1. 8. Caso o campo Quantidade Utilizada estiver selecionado no Item produto, a quantidade utilizada no serviço será a mesma atribuída ao Item produto do Documento, caso contrário a quantidade atribuída será 1.

A Parte Serviços do Produto do Documento pode ser editada, ou seja, pode-se inserir novos serviços ou editar quando adicionado por padrão, porém estes adicionados pelo usuário não terão vinculo interno com o Item Produto do Documento.

Será apresentada a tela:

![](images/NewItem711.png)

Tela Família Produtos Ativo.

## Onde faz?

1. 9. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas.

## Como faz?

1. 10. Os Serviços adicionados automaticamente ao inserir um Item Produto no Documento, possuem um vinculo interno com o próprio item do documento, assim ao alterar a quantidade do Item Produto ou excluí-lo a parte de serviços será gerida automaticamente. Para que não seja duplicado é necessário marcar o parâmetro Não Permitir Duplicado.

Será apresentada a tela:

![](images/NewItem712.png)

Tela Pedido Venda.
