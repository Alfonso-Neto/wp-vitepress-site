# Criar Produto Similar

![](lib/NewItem2637.png)

## Introdução

Necessita poder clonar a família produto ou apenas o produto direto do caso de uso Consulta Classificação ABC Produtos.

Criada uma nova tela chamada Criar Produto Similar. Nestá tela o usuário informa qual o código e o nome da família produto ou do produto novo. Também é possível adicionar o produto direto no Carrinho de Compras selecionado.

## Onde faz?

1. 1. Acessar o menu Compras > Necessidade de Compras > Consulta Classificação ABC Produtos.

## Como faz?

1. 2. Foi criada uma nova ação chamada Ctrl + 9 - Criar Produto Similar no caso de uso Consulta Classificação ABC Produtos. Essa ação serve para abrir a tela nova do Produto Similar

Será apresentada a tela:

![](images/NewItem408.png)

Criando Produto Similar.

## Como faz?

1. 3. Ao clicar no botão Criar Família Produto Similar o sistema irá clonar a Família Produto que está no campo Produto Base, ou ao clicar no botão Criar Produto Similar o sistema irá clonar o produto que está no campo Produto Base. Após isto abrirá a tela do Cadastro Produto Revenda Simplificado.

Será apresentada a tela:

![](images/NewItem174.png)

Cadastro Produto Revenda Simplificado.

## Nota

A tela abrirá posicionada no produto que acabou de ser incluído. O usuário pode fazer as alterações que achar necessário. Caso seja marcado o campo Inserir Produto no Carrinho de Compra, nestá tela o usuário deverá informar o fornecedor padrão, para que o sistema saiba corretamente em qual carrinho de compras o produto deve ficar. Esta tela deve ser fechada pelo X vermelho. Ao fechar a mesma o sistema irá inserir o produto no carrinho de compras do fornecedor padrão dele.

Será apresentada a tela:

![](images/NewItem407.png)

Tela Consulta Classificação ABC Produtos.

Após isto, é necessário informar manualmente no item do carrinho de compras o valor unitário do item, pois como é um produto novo o sistema não sabe qual o valor unitário do mesmo.
