# Carrinho de Compras

![](lib/NewItem2637.png)

## Onde faz?

1. 1. Acessar o menu Compras > Necessidade de Compras > Consulta Classificação ABC Produtos.

## Como faz?

1. 2. O caso de uso Consulta Classificação ABC Produtos foi ajustado para aparecer os Carrinhos de Compras. Para isso deve-se clicar na Ação nova chamada Carrinho de Compra ou clicar no Splitter no canto direito da tela.

Splitter: ![](images/NewItem164.png)

## Como faz?

1. 3. Para adicionar itens no Carrinho de Compras deve-se clicar duas vezes em cima do produto que deseja incluir. Caso o fornecedor padrão do produto já tenha um Carrinho de Compras em aberto, o sistema automaticamente irá gravar um item novo no Carrinho de Compras do fornecedor padrão com o produto selecionado. Caso o fornecedor padrão não tenha um Carrinho de Compras, o sistema irá automaticamente criar um novo Carrinho de Compras.

Será apresentada a tela:

![](images/NewItem406.png)

Tela Fornecedores.

## Onde faz?

1. 4. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Compras > Compras.

## Como faz?

1. 5. O tipo de documento de ordem de compra será o tipo de documento informado no novo parâmetro criado nos Parâmetros Empresa Compras.

Será apresentada a tela:

![](images/NewItem168.png)

Parâmetros Empresa.

A origem do valor unitário será o que está informado no tipo de documento de ordem de compra.

Será apresentada a tela:

![](images/NewItem471.png)

Tela Ordem de Compra.

## Nota

Importante ressaltar que o Carrinho de Compras só irá aceitar como origem do valor unitário a última compra e o custo médio.

## Como faz?

1. 6. Ao incluir um item no Carrinho de Compras o sistema irá colocar a quantidade igual à Quantidade Sugestão de Compras. Caso essa Quantidade Sugestão de Compras estiver zerada, o sistema irá adicionar de um em um. Para alterar a quantidade pode-se alterar normalmente pelo Item do Carrinho ou ir clicando várias vezes em cima do mesmo produto para adicionar mais quantidades. A linha do item do Carrinho de Compras estárá em vermelho até que a Quantidade Mínima de Compra seja atendida.

Será apresentada a tela:

![](images/NewItem170.png)

Tela Carrinho de Compras.

## Como faz?

1. 7. Para gerar a Requisição de Compra ou a Ordem de Compra, deve-se utilizar as Ações criadas chamadas Gerar Requisição de Compra e Gerar Ordem de Compra.

## Nota

Também foi criado um caso de uso separado para alterar/visualizar os Carrinhos de Compras. Não há nada de especifico no caso de uso, funciona conforme o padrão do sistema.
