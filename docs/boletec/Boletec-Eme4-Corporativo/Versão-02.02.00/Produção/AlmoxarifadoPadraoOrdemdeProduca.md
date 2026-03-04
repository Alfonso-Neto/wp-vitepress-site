# Almoxarifado Padrão Ordem de Produção

![](lib/NewItem2637.png)

## Introdução

Implementado campo Almoxarifado Padrão no parâmetro geral documento das ordens de produção. Almoxarifado Padrão no cabeçalho da ordem de produção, onde o mesmo somente poderá estár visível quando o parâmetro acima estiver marcado. Ao ser transportado um pedido de venda ou um pedido de remessa, o produto produzido e as composições deverão ficar neste almoxarifado. Caso não encontre cadastrado o almoxarifado para algum dos produtos, deverá ser mostrada uma mensagem para o usuário. Esta mensagem deve ser no final do transporte, listando todos os produtos inconsistentes de uma única vez. Haverá também a possibilidade de trocar o almoxarifado após já ter sido feito o transporte. Quando isso ocorrer, deverá ser feita uma pergunta para o usuário se realmente ele deseja trocar os almoxarifados, caso sim, deverá ser trocado os almoxarifados de todos os produtos e composições da OP.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção.

## Como Faz?

1. 2. Neste caso de uso foi implementado o parâmetro Almoxarifado Padrão.

Será apresentada a tela:

![](images/NewItem1819.png)

Tela Ordem Produção.

## Onde Faz?

1. 3. Acessar o menu Produção > Ordem Produção > Registrar Ordem Produção.

## Como Faz?

1. 4. Quando o parâmetro acima estiver habilitado, ao incluir um documento de ordem de produção, o Almoxarifado Padrão será a apresentado no cabeçalho do documento.

Será apresentada a tela:

![](images/NewItem1823.png)

Tela Ordem Produção.

## Como Faz?

1. 5. Com o Almoxarifado Padrão preenchido ao clicar em ![](images/NewItem1824.png) no Item Produto, é possível Carregar Itens Pedido Venda e de Remessa. Este almoxarifado do produto será atribuído aos produtos e suas composições.

## Nota

Realizada implementação para considerar também o almoxarifado padrão do cabeçalho na inclusão de itens.

Caso algum produto ou composição não contenha este almoxarifado produto configurado, todo o processo de transporte é cancelado apresentando o erro em aba na tela de transporte.

Na inclusão de itens manualmente, caso ocorra o problema citado acima, uma consistência será apresentada na tela.

Caso o processo de transporte / inclusão manual ocorra corretamente, o almoxarifado padrão do cabeçalho ainda poderá ser alterado, assim refazendo o almoxarifado dos itens/composições.

## Nota

Caso o novo almoxarifado escolhido não estiver configurado para os produtos, uma mensagem será apresentada ao usuário. Também será cancelado o processo e o almoxarifado padrão retornará ao anterior no cabeçalho.
