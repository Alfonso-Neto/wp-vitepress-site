# Serviço Produtos O.S

![](lib/NewItem2637.png)

## Introdução

Implementado aba chamada Serviços do Produto no cadastro do produto. Também foram implementados os campos de item tabela e preço lista nos serviços da O.S para que sejam informados ao carregar automaticamente. Também implementado um parâmetro chamado Carregar Serviços do Produto no tipo de documento de Ordem de Serviço.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Ordens Serviço.

## Como Faz?

1. 2. Foi criado o parâmetro Carregar Serviços do Produto. Para que funcione o que foi feito nessa tarefa deve-se deixar marcado esse parâmetro.

Será apresentada a tela:

![](images/NewItem902.png)

Tela Ordem Serviço.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como Faz?

1. 4. Implementado aba no cadastro do produto chamada Serviços do Produto. Nessa nova aba devem ser informados quais os serviços vinculados ao produto. Deve-se informar o serviço e também qual a quantidade que ele utiliza na O.S, se ele vai pegar a quantidade informada no produto O.S ou se a quantidade será sempre 1.

Será apresentada a tela:

![](images/NewItem903.png)

Tela Família Produtos Ativo.

## Onde Faz?

1. 5. Acessar o menu Ordens Serviço > Registrar Ordens de Serviço.

## Como Faz?

1. 6. No documento de Ordem de Serviço, caso o parâmetro Carregar Serviços do Produto esteja marcado, ao informar o Produto O.S., o sistema irá buscar os serviços que estão vinculados com o produto e irá automaticamente incluí-los na aba Item Serviço. A quantidade informada nos serviços será a mesma que a quantidade informada para o Produto O.S., a menos que o serviço esteja configurado como Serviço Único, então nesse caso a quantidade será sempre 1. Ao alterar a quantidade do Produto O.S., o sistema irá alterar automaticamente a quantidade nos serviços que estão vinculados com o produto. Os preços dos serviços serão carregados, os que tiverem na mesma lista de preço do documento e no mesmo item tabela também. Ao excluir o Produto O.S., o sistema irá também excluir os serviços vinculados ao produto.

Será apresentada a tela:

![](images/NewItem904.png)

Tela Ordem Serviço.
