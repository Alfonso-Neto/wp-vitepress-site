# Consulta Disponibilidade Produto

![](lib/NewItem2637.png)

## Introdução

Implementada interface de pesquisa por produtos, onde é possível calcular o preço de venda a partir do preço por fornecedor, visualizar saldos em estoque, saldo em pedido de vendas,  últimas compras e efetuar a simulação de preço de vendas.

## Onde Faz?

1. 1. Acessar o menu Vendas > Consultar Disponibilidade de Venda.

## Como Faz?

1. 2. Implementada interface de consulta disponibilidade produto, que será acessada através do atalho global Alt + F5.

Será apresentada a tela:

![](images/NewItem869.png)

Tela Consultar Disponibilidade Produtos.

## Nota

Ao clicar em Ok será efetuado a busca pelo Produto Papel Vendas de acordo com o filtro especificado na filial selecionada.

Pode-se filtrar por: Código do Produto, Descrição do Produto ou Código Alternativo do Produto.

O Estado e a Filial selecionada são importantes para a geração do cálculo do valor de venda, pois é utilizado para buscar as Tributações de ICMS de venda. Ao selecionar um Cliente, o Estado é atualizado.

## Como Faz?

1. 3. O label ? atalho Ctrl + Q mostrado na tela se refere a um auxilio para informar o numero Máximo de registro a serem mostrados após o filtro.

## Como Faz?

1. 4. Ao alterar o Estado: Cliente, Filial, % Financeiro e % Frete, toda a pesquisa será efetuada novamente com o recálculo do valor de venda.

Ao clicar no botão Compras [Ctrl + 1] será aberta a tela de consultas das últimas compras do produto.

## Como Faz?

1. 5. Ao clicar no botão Pedidos [Ctrl + 2] será aberta a tela de consultas dos pedidos em aberto para o produto tendo a possibilidade de filtrar o cliente.

## Como Faz?

1. 6. Ao clicar no botão Saldos Almoxarifado [Ctrl + 3] será aberta a tela de consultas dos saldos do produto por almoxarifado.
