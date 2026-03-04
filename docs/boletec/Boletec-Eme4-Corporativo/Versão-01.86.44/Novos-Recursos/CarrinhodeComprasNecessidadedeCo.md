# Carrinho de Compras - Necessidade de Compras

![](lib/NewItem2637.png)

## Introdução

Implementado tratamento para que seja criado um Carrinho de Compras no caso de uso “Consulta Classificação ABC Produtos”. Após gravar o Carrinho, é possível gerar uma Requisição de Compra ou uma Ordem de Compra do Carrinho selecionado. Também foi implementado rotina para que seja possível editar/visualizar os Carrinhos de Compras em um caso de uso separado.

Todos os itens solicitados foram atendidos. Criado o Carrinho de Compras no caso de uso “Consulta Classificação ABC Produtos”, foi criado a rotina que gera uma Requisição de Compra ou uma Ordem de Compra a partir do Carrinho selecionado e foi criado um caso de uso separado para o cliente poder visualizar/editar os Carrinhos de Compras já gravados.

## Onde Faz?

1. 1. Acessar o menu Compras > Necessidade de Compras > Consulta Classificação ABC Produtos.

- Acessar o menu Compras > Necessidade de Compras > Carrinhos de Compras

## Como Faz?

1. 2. O caso de uso “Consulta Classificação ABC Produtos” foi ajustado para aparecer os Carrinhos de Compras. Para isso deve-se clicar na Ação nova chamada “Carrinho de Compra” ou clicar no Splitter no canto direito da tela.

Será apresentada a tela:

![](images/NewItem1450.png)

Tela Consulta Classificação ABC Produtos.

- O Carrinho de Compras criado possui os seguintes campos:

- Filial.

- Nome: descrição do Carrinho.

- Data e Previsão Entrega.

- Situação: pode ser “Aberto”, “Gerado Requisição” ou “Gerado Ordem”.

- Fornecedor: serve para indicar o fornecedor que irá ser utilizado na Requisição ou Ordem de Compra.

- Parcelamento: utilizado para informar qual o parcelamento utilizado na Ordem de Compra.

- Origem Val. Unit.: serve para que seja indicado a origem do valor unitário dos itens, se será do Custo Médio ou da Última Compra.

- Valor Total.

- Tipo Doc. Ordem Compra: serve para indicar qual o tipo de documento que será utilizado na Ordem de Compra gerada do Carrinho.

- O Item do Carrinho de Compras terá os seguintes campos:

- Produto.

- Quantidade.

- Valor Unitário.

- Valor Total.

- Quantidade Mínima: é a quantidade mínima de compra do produto. Essa informação vem do caso de uso.

Será apresentada a tela:

![](images/NewItem1451.png)

Para adicionar itens no Carrinho de Compras deve-se deixar selecionado um Carrinho de Compras e no grid do caso de uso clicar duas vezes em cima do produto que deseja incluir. O sistema automaticamente irá gravar um item novo com o produto selecionado. Caso o item ja exista no carrinho, uma mensagem aparecerá perguntando se deseja adicionar a quantidade ou incluir um novo item igual. Para alterar a quantidade pode-se alterar normalmente pelo Item do Carrinho ou ir clicando várias vezes em cima do mesmo produto para adicionar mais quantidades. A linha do item do Carrinho de Compras estárá em vermelho até que a Quantidade Mínima de Compra seja atendida.

![](images/NewItem1452.png)

Para gerar a Requisição de Compra ou a Ordem de Compra, deve-se utilizar as Ações criadas chamadas “Gerar Requisição de Compra” e “Gerar Ordem de Compra”.

![](images/NewItem1453.png)

Também foi criado um caso de uso separado para alterar/visualizar os Carrinhos de Compras. Não há nada de especifico no caso de uso, funciona conforme o padrão do sistema.

![](images/NewItem2195.png)

Tela Carrinhos de Compras.
