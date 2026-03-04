# Produto Similar - Necessidade de Compras

![](lib/NewItem2637.png)

## Introdução

Cliente possui a necessidade de poder clonar a família produto direto do caso de uso “Consulta Classificação ABC Produtos”.

Para isso foi criada uma nova tela chamada “Criar Produto Similar”. Nestá tela o usuário informa qual o código e o nome da família produto e do produto novo. Também é possível adicionar o produto direto no Carrinho de Compras selecionado.

## Onde Faz?

1. 1. Acessar o menu Compras > Necessidade de Compras > Consulta Classificação ABC Produtos.

## Como Faz?

1. 2. Foi criada uma nova ação chamada “[Ctrl + 9] – Criar Produto Similar” no caso de uso “Consulta Classificação ABC Produtos”. Essa ação serve para abrir a tela nova do Produto Similar.

Será apresentada a tela:

![](images/NewItem2201.png)

Tela Consulta Classificação ABC Produtos.

- Esta nova tela tem os seguintes campos:

- Produto Base: nome da Família Produto que será clonada. Essa informação vem do produto que está posicionado no caso de uso “Consulta Classificação ABC Produtos”.

- Código: código da nova Família Produto que será criada.

- Nome: nome da nova Família Produto que será criada.

- Inserir Produto no Carrinho de Compra: quando marcado fará com que o produto novo criado seja automaticamente adicionado ao carrinho.

- Quantidade: quantidade que será adicionada no carrinho.

- Carrinho de Compra: nome do carrinho selecionado para adicionar o produto novo.

- Criar Produto Similar: botão para acionar a ação de clonar a Família Produto e adicionar o mesmo ao carrinho de compras.

O campo “Inserir Produto no Carrinho de Compra” só estárá disponível se ao abrir está tela de Produto Similar, o carrinho de compras está selecionado. Ao marcar esse campo o sistema libera o campo “Quantidade” para que possa ser informada a quantidade deste novo produto que será solicitado no carrinho de compras.

Ao clicar no botão “Criar Produto Similar” o sistema irá clonar a Família Produto que está no campo “Produto Base” e, caso esteja marcado, irá adicionar o novo produto no carrinho de compras.

Será apresentada a tela:

![](images/NewItem2202.png)

Tela Consulta Classificação ABC Produtos.

Após isto, é necessário informar manualmente no item do carrinho de compras o valor unitário do item, pois, como é um produto novo o sistema não sabe qual o valor unitário do mesmo.
